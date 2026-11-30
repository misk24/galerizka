import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const files = [
  "./constant.js",
  "../components/layout/header/Navbar.js",
  "../components/layout/header/MobileMenu.js",
  "../components/sections/hero/Hero.js",
  "../components/sections/cta/Cta.js",
  "../components/layout/footer/Footer.js",
].map((path) => readFileSync(new URL(path, import.meta.url), "utf8"));

test("no wa.link remains in the codebase", () => {
  const occurrences = files.join("\n").match(/https:\/\/wa\.link/g) ?? [];
  assert.equal(occurrences.length, 0, "Expected zero wa.link occurrences");
});

test("orderUrl points to internal /pesan page", () => {
  assert.match(files[0], /export const orderUrl\s*=\s*["']\/pesan["']/);
});

test("WhatsApp contact link uses buildWhatsAppUrl from lib/whatsapp", () => {
  assert.match(
    files[0],
    /import\s*\{\s*buildWhatsAppUrl\s*\}\s*from\s*["']\.\.\/lib\/whatsapp(\.js)?["']/
  );
  assert.match(files[0], /href:\s*generalWhatsAppUrl/);
});
