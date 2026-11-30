import assert from "node:assert/strict";
import test from "node:test";
import { readBodyWithinLimit } from "./body-limit.js";

test("readBodyWithinLimit returns empty string when req has no body", async () => {
  const req = new Request("https://example.test", { method: "POST" });
  const result = await readBodyWithinLimit(req, 100);
  assert.equal(result, "");
});

test("readBodyWithinLimit returns decoded text when within limit", async () => {
  const req = new Request("https://example.test", {
    method: "POST",
    body: JSON.stringify({ hello: "world" }),
  });
  const result = await readBodyWithinLimit(req, 100);
  assert.equal(result, JSON.stringify({ hello: "world" }));
});

test("readBodyWithinLimit returns null when body exceeds limit", async () => {
  const req = new Request("https://example.test", {
    method: "POST",
    body: "a".repeat(150),
  });
  const result = await readBodyWithinLimit(req, 100);
  assert.equal(result, null);
});
