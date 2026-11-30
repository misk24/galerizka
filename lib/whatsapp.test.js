import assert from "node:assert/strict";
import test from "node:test";
import {
  WHATSAPP_NUMBER,
  buildOrderMessage,
  buildWhatsAppUrl,
} from "./whatsapp.js";

test("WHATSAPP_NUMBER is international digits without plus or leading zero", () => {
  assert.equal(WHATSAPP_NUMBER, "6287763373270");
  assert.match(WHATSAPP_NUMBER, /^628\d{8,11}$/);
});

test("buildWhatsAppUrl returns base URL when message is empty", () => {
  assert.equal(buildWhatsAppUrl(), "https://wa.me/6287763373270");
  assert.equal(buildWhatsAppUrl(""), "https://wa.me/6287763373270");
});

test("buildWhatsAppUrl encodes message special characters properly", () => {
  const url = buildWhatsAppUrl("Halo & terima kasih! #1 \nBaris baru");
  assert.equal(
    url,
    "https://wa.me/6287763373270?text=Halo%20%26%20terima%20kasih!%20%231%20%0ABaris%20baru"
  );
});

test("buildOrderMessage constructs structured summary with required fields only", () => {
  const message = buildOrderMessage({
    name: "Rina Marlina",
    garmentType: "gamis",
    fabricSource: "bahan-sendiri",
    quantity: 2,
    neededDate: "2026-12-10",
  });

  assert.match(message, /Halo Galerizka, saya ingin memesan busana:/);
  assert.match(message, /- Nama: Rina Marlina/);
  assert.match(message, /- Pakaian: Gamis/);
  assert.match(message, /- Bahan: Bahan sendiri/);
  assert.match(message, /- Jumlah: 2 pcs/);
  assert.match(message, /- Tanggal butuh: 2026-12-10/);
  assert.match(message, /- Ukuran: -/);
  assert.match(message, /Detail lengkap sudah saya kirim lewat form\./);
});

test("buildOrderMessage formats present measurements and omits empty ones", () => {
  const message = buildOrderMessage({
    name: "Rina Marlina",
    garmentType: "tunik",
    fabricSource: "bahan-galerizka",
    quantity: 1,
    neededDate: "2026-12-15",
    lingkarDada: "96",
    lingkarPinggang: "78",
    panjangBaju: "90",
  });

  assert.match(message, /- Ukuran: LD 96cm, LP 78cm, Panjang 90cm/);
  assert.doesNotMatch(message, /LPinggul/);
  assert.doesNotMatch(message, /Bahu/);
});

test("buildOrderMessage caps notes and respects maximum character budget", () => {
  const longNotes = "A".repeat(300);
  const message = buildOrderMessage({
    name: "Rina Marlina",
    garmentType: "batik-couple",
    fabricSource: "bahan-sendiri",
    quantity: 4,
    neededDate: "2026-12-20",
    lingkarDada: "100",
    notes: longNotes,
  });

  assert.ok(message.length <= 700, `Message length ${message.length} should be <= 700`);
  assert.match(message, /- Catatan: A{150,}\.\.\./);
});
