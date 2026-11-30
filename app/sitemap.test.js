import assert from "node:assert/strict";
import test from "node:test";
import sitemap from "./sitemap.js";

test("sitemap returns empty array when NEXT_PUBLIC_SITE_URL is not set", () => {
  const previous = process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  try {
    const result = sitemap();
    assert.deepEqual(result, []);
  } finally {
    if (previous !== undefined) process.env.NEXT_PUBLIC_SITE_URL = previous;
  }
});

test("sitemap returns / and /pesan when NEXT_PUBLIC_SITE_URL is set", () => {
  const previous = process.env.NEXT_PUBLIC_SITE_URL;
  process.env.NEXT_PUBLIC_SITE_URL = "https://galerizka.vercel.app";
  try {
    const result = sitemap();
    assert.equal(result.length, 2);
    assert.equal(result[0].url, "https://galerizka.vercel.app/");
    assert.equal(result[0].priority, 1.0);
    assert.equal(result[1].url, "https://galerizka.vercel.app/pesan");
    assert.equal(result[1].priority, 0.9);
  } finally {
    if (previous !== undefined) process.env.NEXT_PUBLIC_SITE_URL = previous;
    else delete process.env.NEXT_PUBLIC_SITE_URL;
  }
});
