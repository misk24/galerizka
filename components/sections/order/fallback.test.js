import assert from "node:assert/strict";
import test from "node:test";
import { buildOrderMessage, buildWhatsAppUrl } from "../../../lib/whatsapp.js";

test("creates valid WhatsApp fallback URL when form submission fails", () => {
  const failedPayload = {
    name: "Bu Rina",
    whatsapp: "087763373270",
    garmentType: "gamis",
    fabricSource: "bahan-sendiri",
    quantity: 2,
    neededDate: "2026-12-10",
    lingkarDada: "96",
    notes: "Tolong jahit rapi",
  };

  const message = buildOrderMessage(failedPayload);
  const fallbackUrl = buildWhatsAppUrl(message);

  assert.match(fallbackUrl, /^https:\/\/wa\.me\/6287763373270\?text=/);
  assert.match(fallbackUrl, /Bu%20Rina/);
  assert.match(fallbackUrl, /Gamis/);
  assert.match(fallbackUrl, /LD%2096cm/);
  assert.match(fallbackUrl, /Tolong%20jahit%20rapi/);
});
