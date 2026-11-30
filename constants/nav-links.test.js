import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const content = readFileSync(
  new URL("./constant.js", import.meta.url),
  "utf8"
);

test("all navigation menu links use absolute root hash paths", () => {
  const expectedHrefs = [
    "/#home",
    "/#about",
    "/#services",
    "/#portfolio",
    "/#contact",
  ];

  for (const href of expectedHrefs) {
    assert.match(
      content,
      new RegExp(`href:\\s*["']${href}["']`),
      `Expected ${href} in menus`
    );
  }
  // Ensure no bare #hash exists in menus definition
  assert.doesNotMatch(
    content,
    /href:\s*["']#[a-z]+["']/
  );
});
