import assert from "node:assert/strict";
import test from "node:test";
import { getOrderErrorMessage } from "./errors.js";

test("returns first field validation issue in order of priority", () => {
  const response = {
    error: "Data tidak valid.",
    issues: {
      whatsapp: ["Nomor WhatsApp tidak valid (contoh: 0877...)"],
      quantity: ["Jumlah minimal 1"],
    },
  };
  assert.equal(
    getOrderErrorMessage(response),
    "Nomor WhatsApp tidak valid (contoh: 0877...)"
  );
});

test("falls back to response error message when issues are empty", () => {
  const response = {
    error: "Layanan pesanan sedang tidak tersedia.",
  };
  assert.equal(
    getOrderErrorMessage(response),
    "Layanan pesanan sedang tidak tersedia."
  );
});

test("falls back to generic error message when response is empty", () => {
  assert.equal(
    getOrderErrorMessage({}),
    "Pesanan gagal dikirim. Silakan coba lagi nanti."
  );
});
