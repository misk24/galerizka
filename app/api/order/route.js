import { Resend } from "resend";
import { readBodyWithinLimit } from "../body-limit.js";
import { checkRateLimit } from "../contact/security.js";
import { buildOrderEmail } from "./email.js";
import { orderSchema } from "./schema.js";

export const runtime = "nodejs";

export async function POST(req) {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
  if (!resendApiKey || !contactFromEmail || !contactToEmail) {
    console.error("Order email environment is not fully configured.");
    return Response.json(
      { error: "Layanan pesanan sedang tidak tersedia." },
      { status: 503 }
    );
  }

  // Initialize lazily so missing credentials do not crash route module loading/builds.
  const resend = new Resend(resendApiKey);

  const contentType = req.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return Response.json({ error: "Content-Type tidak didukung." }, { status: 415 });
  }

  const contentLength = req.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength) && Number(contentLength) > 16_384) {
    return Response.json({ error: "Ukuran pesan terlalu besar." }, { status: 413 });
  }

  try {
    let rateLimit;
    try {
      rateLimit = await checkRateLimit(req, { prefix: "order" });
    } catch (error) {
      console.error("Order rate limiter failed:", error?.message || "UnknownError");
      return Response.json(
        { error: "Layanan pesanan sedang tidak tersedia. Silakan coba lagi nanti." },
        { status: 503 }
      );
    }

    if (!rateLimit.allowed) {
      return Response.json(
        { error: "Terlalu banyak percobaan. Coba lagi beberapa menit." },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimit.retryAfter) },
        }
      );
    }

    const rawBody = await readBodyWithinLimit(req, 16_384);
    if (rawBody === null) {
      return Response.json({ error: "Ukuran pesan terlalu besar." }, { status: 413 });
    }
    const body = JSON.parse(rawBody);
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: "Data tidak valid.", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const orderData = parsed.data;
    if (orderData.website) {
      return Response.json({ ok: true });
    }

    const { subject, html } = buildOrderEmail(orderData);

    const { error } = await resend.emails.send({
      from: contactFromEmail,
      to: contactToEmail,
      subject,
      html,
    });

    if (error) {
      console.error("Resend failed to send order email:", error.name);
      return Response.json(
        { error: "Pesanan gagal dikirim. Silakan coba lagi nanti." },
        { status: 502 }
      );
    }
    return Response.json({ ok: true });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ error: "Format permintaan tidak valid." }, { status: 400 });
    }
    console.error("Order endpoint failed:", error?.name || "UnknownError");
    return Response.json({ error: "Internal server error." }, { status: 500 });
  }
}
