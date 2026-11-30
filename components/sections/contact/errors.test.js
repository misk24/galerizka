import assert from "node:assert/strict";
import test from "node:test";
import { getContactErrorMessage } from "./errors.js";

test("shows the first contact field validation issue instead of a generic error", () => {
  assert.equal(
    getContactErrorMessage({
      error: "Data tidak valid.",
      issues: {
        message: ["Pesan wajib diisi"],
        email: ["Email tidak valid"],
      },
    }),
    "Email tidak valid"
  );
});

test("preserves server errors when there are no field issues", () => {
  assert.equal(
    getContactErrorMessage({ error: "Layanan kontak sedang tidak tersedia." }),
    "Layanan kontak sedang tidak tersedia."
  );
});

test("falls back safely when the server response has no error details", () => {
  assert.equal(
    getContactErrorMessage({}),
    "Pesan gagal dikirim. Silakan coba lagi nanti."
  );
});
