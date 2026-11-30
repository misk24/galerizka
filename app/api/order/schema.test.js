import assert from "node:assert/strict";
import test from "node:test";
import { getTodayWITA, orderSchema } from "./schema.js";

const validOrder = {
  name: "Ibu Rina",
  whatsapp: "0877-6337-3270",
  garmentType: "gamis",
  fabricSource: "bahan-sendiri",
  quantity: 2,
  neededDate: getTodayWITA(),
  lingkarDada: "96",
  lingkarPinggang: "78",
  lingkarPinggul: "102",
  lebarBahu: "38",
  panjangLengan: "55",
  panjangBaju: "135",
  lingkarLenganAtas: "32",
  notes: "Model rempel bawah",
  consent: true,
  website: "",
};

test("accepts a fully filled valid order payload", () => {
  const result = orderSchema.safeParse(validOrder);
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.whatsapp, "6287763373270");
    assert.equal(result.data.name, "Ibu Rina");
  }
});

test("accepts minimal order with optional measurements and notes omitted", () => {
  const minimal = {
    name: "  Rina Marlina  ",
    whatsapp: "+62 877 6337 3270",
    garmentType: "tunik",
    fabricSource: "bahan-galerizka",
    quantity: 1,
    neededDate: getTodayWITA(),
    consent: true,
  };

  const result = orderSchema.safeParse(minimal);
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.name, "Rina Marlina");
    assert.equal(result.data.whatsapp, "6287763373270");
    assert.equal(result.data.lingkarDada, "");
    assert.equal(result.data.notes, "");
    assert.equal(result.data.website, "");
  }
});

test("normalizes WhatsApp phone formats correctly", () => {
  const formats = [
    "087763373270",
    "0877-6337-3270",
    "6287763373270",
    "+6287763373270",
    "+62 877-6337-3270",
    "(0877) 6337.3270",
  ];

  for (const phone of formats) {
    const result = orderSchema.safeParse({ ...validOrder, whatsapp: phone });
    assert.equal(result.success, true, `Phone ${phone} should be valid`);
    if (result.success) {
      assert.equal(result.data.whatsapp, "6287763373270");
    }
  }
});

test("rejects invalid WhatsApp numbers", () => {
  const badPhones = [
    "",
    "12345",
    "081234567", // too short
    "0812345678901234", // too long
    "+12345678901", // not ID
    "0877abc3270",
  ];

  for (const phone of badPhones) {
    const result = orderSchema.safeParse({ ...validOrder, whatsapp: phone });
    assert.equal(result.success, false, `Phone ${phone} should be rejected`);
  }
});

test("rejects invalid garment types and fabric sources", () => {
  assert.equal(
    orderSchema.safeParse({ ...validOrder, garmentType: "jas-hujan" }).success,
    false
  );
  assert.equal(
    orderSchema.safeParse({ ...validOrder, fabricSource: "pasar" }).success,
    false
  );
});

test("validates quantity as whole number between 1 and 50", () => {
  assert.equal(orderSchema.safeParse({ ...validOrder, quantity: 1 }).success, true);
  assert.equal(orderSchema.safeParse({ ...validOrder, quantity: 50 }).success, true);

  const invalidQuantities = [0, 51, -1, 1.5, "2"];
  for (const q of invalidQuantities) {
    assert.equal(
      orderSchema.safeParse({ ...validOrder, quantity: q }).success,
      false,
      `Quantity ${q} should be rejected`
    );
  }
});

test("validates neededDate calendar reality and range in WITA", () => {
  // Calendar impossibility
  assert.equal(
    orderSchema.safeParse({ ...validOrder, neededDate: "2026-02-30" }).success,
    false
  );
  assert.equal(
    orderSchema.safeParse({ ...validOrder, neededDate: "invalid-date" }).success,
    false
  );

  // Past date
  assert.equal(
    orderSchema.safeParse({ ...validOrder, neededDate: "2020-01-01" }).success,
    false
  );

  // Far future > 365 days
  assert.equal(
    orderSchema.safeParse({ ...validOrder, neededDate: "2030-01-01" }).success,
    false
  );
});

test("validates measurements: allows empty, commas, dots, within 20-200 cm", () => {
  // Comma and dot decimals
  const validMeasurements = [
    { lingkarDada: "95" },
    { lingkarDada: "95.5" },
    { lingkarDada: "95,5" },
    { lingkarDada: "20" },
    { lingkarDada: "200" },
    { lingkarDada: "" },
  ];
  for (const m of validMeasurements) {
    assert.equal(
      orderSchema.safeParse({ ...validOrder, ...m }).success,
      true,
      `Measurement ${JSON.stringify(m)} should be valid`
    );
  }

  // Out of range or invalid formats
  const invalidMeasurements = [
    { lingkarDada: "19" },
    { lingkarDada: "201" },
    { lingkarDada: "95.55" }, // more than 1 decimal place
    { lingkarDada: "abc" },
  ];
  for (const m of invalidMeasurements) {
    assert.equal(
      orderSchema.safeParse({ ...validOrder, ...m }).success,
      false,
      `Measurement ${JSON.stringify(m)} should be rejected`
    );
  }
});

test("requires consent to be true", () => {
  assert.equal(
    orderSchema.safeParse({ ...validOrder, consent: false }).success,
    false
  );
  assert.equal(
    orderSchema.safeParse({ ...validOrder, consent: undefined }).success,
    false
  );
});

test("enforces strict schema by rejecting unknown properties", () => {
  assert.equal(
    orderSchema.safeParse({ ...validOrder, discountCode: "PROMO" }).success,
    false
  );
});

test("accepts honeypot website field", () => {
  assert.equal(
    orderSchema.safeParse({ ...validOrder, website: "https://spam.test" }).success,
    true
  );
});
