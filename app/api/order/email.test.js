import assert from "node:assert/strict";
import test from "node:test";
import { buildOrderEmail } from "./email.js";

test("escapes HTML in customer input and generates valid WhatsApp reply link", () => {
  const evilOrder = {
    name: `<script>alert("xss")</script>`,
    whatsapp: "6287763373270",
    garmentType: "gamis",
    fabricSource: "bahan-sendiri",
    quantity: 2,
    neededDate: "2026-12-10",
    lingkarDada: "96",
    notes: `Baris 1\n<img src=x onerror=alert(1)>`,
    consent: true,
  };

  const { subject, html } = buildOrderEmail(evilOrder);

  assert.equal(subject, "Pesanan baru Galerizka: Gamis");
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;alert\(&quot;xss&quot;\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<img src=x/);
  assert.match(html, /Baris 1<br\/>&lt;img src=x/);
  assert.match(html, /https:\/\/wa\.me\/6287763373270/);
});

test("renders dash for omitted measurements and notes", () => {
  const minimalOrder = {
    name: "Rina",
    whatsapp: "6287763373270",
    garmentType: "tunik",
    fabricSource: "bahan-galerizka",
    quantity: 1,
    neededDate: "2026-12-15",
    consent: true,
  };

  const { subject, html } = buildOrderEmail(minimalOrder);

  assert.equal(subject, "Pesanan baru Galerizka: Tunik");
  assert.match(html, /<td style="[^"]*">Lingkar Dada<\/td><td style="[^"]*">-<\/td>/);
  assert.match(html, />-<\/p>/); // Notes block has dash
});
