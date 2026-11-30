import { escapeHtml } from "../contact/security.js";

const GARMENT_LABELS = {
  gamis: "Gamis",
  tunik: "Tunik",
  kemeja: "Kemeja",
  "batik-couple": "Batik Couple",
  permak: "Permak",
  lainnya: "Lainnya",
};

const FABRIC_LABELS = {
  "bahan-sendiri": "Bahan sendiri",
  "bahan-galerizka": "Bahan dari Galerizka",
  "belum-tahu": "Konsultasi bahan",
};

const MEASUREMENT_FIELDS = [
  ["lingkarDada", "Lingkar Dada"],
  ["lingkarPinggang", "Lingkar Pinggang"],
  ["lingkarPinggul", "Lingkar Pinggul"],
  ["lebarBahu", "Lebar Bahu"],
  ["panjangLengan", "Panjang Lengan"],
  ["panjangBaju", "Panjang Baju"],
  ["lingkarLenganAtas", "Lingkar Lengan Atas"],
];

export function buildOrderEmail(order) {
  const garmentLabel = GARMENT_LABELS[order.garmentType] || "Pesanan";
  const fabricLabel = FABRIC_LABELS[order.fabricSource] || "Tidak ditentukan";

  const subject = `Pesanan baru Galerizka: ${garmentLabel}`;

  const safeName = escapeHtml(order.name || "");
  const safeWhatsApp = escapeHtml(order.whatsapp || "");
  const safeQuantity = escapeHtml(String(order.quantity || 1));
  const safeDate = escapeHtml(order.neededDate || "");
  const safeNotes = order.notes
    ? escapeHtml(order.notes).replace(/\r?\n/g, "<br/>")
    : "-";

  const measurementRows = MEASUREMENT_FIELDS.map(([key, label]) => {
    const rawVal = order[key];
    const displayVal =
      rawVal !== undefined && rawVal !== null && String(rawVal).trim() !== ""
        ? `${escapeHtml(String(rawVal).trim())} cm`
        : "-";
    return `<tr><td style="padding:6px 12px;border-bottom:1px solid #edf2f7;color:#4a5568;">${label}</td><td style="padding:6px 12px;border-bottom:1px solid #edf2f7;font-weight:600;color:#1a202c;">${displayVal}</td></tr>`;
  }).join("");

  const waReplyUrl = `https://wa.me/${encodeURIComponent(order.whatsapp || "")}`;

  const html = `<!doctype html>
<html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,Helvetica,sans-serif;color:#111;">
<table role="presentation" width="100%" style="border-collapse:collapse;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="600" style="max-width:600px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 6px -1px rgba(0,0,0,0.1);">
<tr><td style="background:linear-gradient(90deg,#c57c8a,#732c3f);padding:24px 28px;color:#fff;">
<h1 style="margin:0;font-size:20px;">Galerizka — Pesanan Baru: ${escapeHtml(garmentLabel)}</h1>
<p style="margin:6px 0 0;font-size:13px;opacity:0.9;">Detail pesanan baru yang dikirim melalui formulir website.</p>
</td></tr>
<tr><td style="padding:24px 28px;">
<h2 style="margin:0 0 12px;font-size:16px;color:#732c3f;border-bottom:2px solid #f7e8ec;padding-bottom:6px;">Data Pemesan</h2>
<p style="margin:4px 0;"><strong>Nama:</strong> ${safeName}</p>
<p style="margin:4px 0;"><strong>Nomor WhatsApp:</strong> ${safeWhatsApp}</p>
<p style="margin:4px 0;"><strong>Jenis Pakaian:</strong> ${escapeHtml(garmentLabel)}</p>
<p style="margin:4px 0;"><strong>Bahan:</strong> ${escapeHtml(fabricLabel)}</p>
<p style="margin:4px 0;"><strong>Jumlah:</strong> ${safeQuantity} pcs</p>
<p style="margin:4px 0;"><strong>Tanggal Butuh:</strong> ${safeDate}</p>

<h2 style="margin:20px 0 12px;font-size:16px;color:#732c3f;border-bottom:2px solid #f7e8ec;padding-bottom:6px;">Ukuran Tubuh</h2>
<table role="presentation" width="100%" style="border-collapse:collapse;margin-bottom:16px;font-size:14px;">
${measurementRows}
</table>

<h2 style="margin:20px 0 8px;font-size:16px;color:#732c3f;border-bottom:2px solid #f7e8ec;padding-bottom:6px;">Catatan Tambahan</h2>
<p style="margin:4px 0;line-height:1.5;background:#fcf8f9;padding:12px;border-radius:6px;border-left:3px solid #c57c8a;">${safeNotes}</p>

<p style="padding-top:20px;text-align:center;">
<a href="${waReplyUrl}" style="display:inline-block;padding:14px 28px;background:#25d366;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;font-size:15px;">Balas lewat WhatsApp</a>
</p>
</td></tr>
<tr><td style="background:#f7f9fb;padding:16px 28px;color:#718096;font-size:12px;text-align:center;">
Pesanan ini dikirim otomatis melalui formulir pesanan Galerizka. Data ukuran tidak disimpan di database.
</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, html };
}
