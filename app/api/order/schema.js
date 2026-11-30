import { z } from "zod";

export const GARMENT_TYPES = [
  "gamis",
  "tunik",
  "kemeja",
  "batik-couple",
  "permak",
  "lainnya",
];

export const FABRIC_SOURCES = [
  "bahan-sendiri",
  "bahan-galerizka",
  "belum-tahu",
];

export function getTodayWITA(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function getMaxDateWITA(now = new Date()) {
  const future = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(future);
}

export function isValidCalendarDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [year, month, day] = str.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

const measurement = z
  .string()
  .trim()
  .max(6, "Ukuran maksimal 6 karakter")
  .refine((val) => {
    if (val === "") return true;
    if (!/^\d{1,3}([.,]\d)?$/.test(val)) return false;
    const n = Number(val.replace(",", "."));
    return n >= 20 && n <= 200;
  }, "Isi angka antara 20 dan 200 (cm)")
  .optional()
  .default("");

const whatsapp = z
  .string({ required_error: "Nomor WhatsApp wajib diisi" })
  .trim()
  .transform((v) => v.replace(/[\s.\-()]/g, ""))
  .refine(
    (v) => /^(\+62|62|0)8\d{8,11}$/.test(v),
    "Nomor WhatsApp tidak valid (contoh: 0877...)"
  )
  .transform((v) => v.replace(/^(\+62|62|0)/, "62"));

const neededDate = z
  .string({ required_error: "Tanggal butuh wajib diisi" })
  .trim()
  .refine(isValidCalendarDate, "Tanggal tidak valid (format YYYY-MM-DD)")
  .refine((val) => {
    const today = getTodayWITA();
    const maxDate = getMaxDateWITA();
    return val >= today && val <= maxDate;
  }, "Tanggal butuh harus antara hari ini dan 1 tahun ke depan");

export const orderSchema = z
  .object({
    name: z
      .string({ required_error: "Nama wajib diisi" })
      .trim()
      .min(1, "Nama wajib diisi")
      .max(100, "Nama maksimal 100 karakter"),
    whatsapp,
    garmentType: z.enum(GARMENT_TYPES, {
      errorMap: () => ({ message: "Pilih jenis pakaian yang valid" }),
    }),
    fabricSource: z.enum(FABRIC_SOURCES, {
      errorMap: () => ({ message: "Pilih sumber bahan yang valid" }),
    }),
    quantity: z
      .number({
        required_error: "Jumlah wajib diisi",
        invalid_type_error: "Jumlah harus berupa angka",
      })
      .int("Jumlah harus berupa angka bulat")
      .min(1, "Jumlah minimal 1")
      .max(50, "Jumlah maksimal 50"),
    neededDate,
    lingkarDada: measurement,
    lingkarPinggang: measurement,
    lingkarPinggul: measurement,
    lebarBahu: measurement,
    panjangLengan: measurement,
    panjangBaju: measurement,
    lingkarLenganAtas: measurement,
    notes: z
      .string()
      .trim()
      .max(2000, "Catatan maksimal 2000 karakter")
      .optional()
      .default(""),
    consent: z.literal(true, {
      errorMap: () => ({
        message: "Persetujuan pemrosesan data wajib dicentang",
      }),
    }),
    website: z
      .string()
      .max(500, "Kolom honeypot terlalu panjang")
      .optional()
      .default(""),
  })
  .strict();
