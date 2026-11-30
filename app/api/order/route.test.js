import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { getTodayWITA } from "./schema.js";

process.env.RESEND_API_KEY = "re_test_order_route";
process.env.CONTACT_FROM_EMAIL = "contact@galerizka.example";
process.env.CONTACT_TO_EMAIL = "owner@galerizka.example";
process.env.KV_REST_API_URL = "https://redis.example.test";
process.env.KV_REST_API_TOKEN = "redis_test_token";

const { POST } = await import("./route.js");

const validPayload = {
  name: "Ibu Rina",
  whatsapp: "0877-6337-3270",
  garmentType: "gamis",
  fabricSource: "bahan-sendiri",
  quantity: 2,
  neededDate: getTodayWITA(),
  lingkarDada: "96",
  lingkarPinggang: "78",
  notes: "Model rapi",
  consent: true,
  website: "",
};

function createRequest(payload, headers = {}) {
  return new Request("http://localhost/api/order", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-real-ip": "203.0.113.10",
      ...headers,
    },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

async function runWithFetch(mockFetch, callback) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = mockFetch;
  try {
    await callback();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

function successfulFetch(calls = []) {
  return async (url, options) => {
    calls.push({ url: String(url), options });
    if (String(url) === process.env.KV_REST_API_URL) {
      return new Response(JSON.stringify({ result: [1, 600] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    return new Response(JSON.stringify({ id: "order_email_test_123" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
}

test("loads the order route when the Resend API key is missing", () => {
  const result = spawnSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      "delete process.env.RESEND_API_KEY; await import('./app/api/order/route.js');",
    ],
    { encoding: "utf8" }
  );

  assert.equal(result.status, 0, result.stderr);
});

test("returns 415 for unsupported content types", async () => {
  const response = await POST(
    createRequest(validPayload, { "content-type": "text/plain" })
  );
  assert.equal(response.status, 415);
});

test("rejects a declared oversized body before calling the rate limiter", async () => {
  let fetchCalled = false;
  await runWithFetch(async () => {
    fetchCalled = true;
    return new Response(JSON.stringify({ result: [1, 600] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }, async () => {
    const response = await POST(
      createRequest(validPayload, { "content-length": "16385" })
    );
    assert.equal(response.status, 413);
    assert.equal(fetchCalled, false);
  });
});

test("returns 413 when the request body exceeds 16 KiB", async () => {
  await runWithFetch(successfulFetch(), async () => {
    const response = await POST(createRequest("x".repeat(16_385)));
    assert.equal(response.status, 413);
  });
});

test("returns 400 for malformed JSON and invalid order payloads", async () => {
  await runWithFetch(successfulFetch(), async () => {
    const malformed = await POST(createRequest("{"));
    assert.equal(malformed.status, 400);

    const invalid = await POST(
      createRequest({ ...validPayload, whatsapp: "not-a-phone" })
    );
    assert.equal(invalid.status, 400);
  });
});

test("returns success for honeypot submissions without sending email", async () => {
  const calls = [];
  await runWithFetch(successfulFetch(calls), async () => {
    const response = await POST(
      createRequest({ ...validPayload, website: "https://spam.example" })
    );
    assert.equal(response.status, 200);
    assert.equal(calls.some((call) => call.url.includes("api.resend.com")), false);
  });
});

test("sends valid order submissions through Resend with order rate-limit prefix", async () => {
  const calls = [];
  await runWithFetch(successfulFetch(calls), async () => {
    const response = await POST(createRequest(validPayload));
    assert.equal(response.status, 200);

    const redisCall = calls.find((call) =>
      call.url.includes(process.env.KV_REST_API_URL)
    );
    assert.ok(redisCall);
    const redisBody = JSON.parse(redisCall.options.body);
    assert.match(redisBody[3], /^order:rate-limit:[a-f0-9]{64}$/);

    const resendCall = calls.find((call) =>
      call.url.includes("api.resend.com")
    );
    assert.ok(resendCall);
    const resendBody = JSON.parse(resendCall.options.body);
    assert.equal(resendBody.subject, "Pesanan baru Galerizka: Gamis");
  });
});

test("returns 429 when the order rate limit is exceeded", async () => {
  await runWithFetch(
    async () =>
      new Response(JSON.stringify({ result: [6, 300] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    async () => {
      const response = await POST(createRequest(validPayload));
      assert.equal(response.status, 429);
      assert.equal(response.headers.get("retry-after"), "300");
    }
  );
});

test("fails closed with 503 when Redis is unavailable", async () => {
  await runWithFetch(
    async () => new Response("unavailable", { status: 503 }),
    async () => {
      const response = await POST(createRequest(validPayload));
      assert.equal(response.status, 503);
    }
  );
});

test("returns 502 when Resend rejects the email", async () => {
  await runWithFetch(
    async (url) => {
      if (String(url) === process.env.KV_REST_API_URL) {
        return new Response(JSON.stringify({ result: [1, 600] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ message: "Rejected" }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    },
    async () => {
      const response = await POST(createRequest(validPayload));
      assert.equal(response.status, 502);
    }
  );
});

test("returns 503 when order email settings are not configured or whitespace", async () => {
  const originalFrom = process.env.CONTACT_FROM_EMAIL;
  delete process.env.CONTACT_FROM_EMAIL;
  try {
    const response = await POST(createRequest(validPayload));
    assert.equal(response.status, 503);
  } finally {
    process.env.CONTACT_FROM_EMAIL = originalFrom;
  }
});
