import assert from "node:assert/strict";
import test from "node:test";
import robots from "./robots.js";

test("robots disallows /api/ and omits sitemap when site URL is missing", () => {
  const previous = process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  try {
    const result = robots();
    assert.equal(result.rules.userAgent, "*");
    assert.equal(result.rules.allow, "/");
    assert.equal(result.rules.disallow, "/api/");
    assert.equal(result.sitemap, undefined);
  } finally {
    if (previous !== undefined) process.env.NEXT_PUBLIC_SITE_URL = previous;
  }
});

test("robots includes sitemap URL when NEXT_PUBLIC_SITE_URL is configured", () => {
  const previous = process.env.NEXT_PUBLIC_SITE_URL;
  process.env.NEXT_PUBLIC_SITE_URL = "https://galerizka.vercel.app/";
  try {
    const result = robots();
    assert.equal(result.sitemap, "https://galerizka.vercel.app/sitemap.xml");
  } finally {
    if (previous !== undefined) process.env.NEXT_PUBLIC_SITE_URL = previous;
    else delete process.env.NEXT_PUBLIC_SITE_URL;
  }
});
