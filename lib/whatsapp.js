export const WHATSAPP_NUMBER = "6287763373270";

const GARMENT_LABELS = {
  gamis: "Gamis",
  tunik: "Tunik",
  kemeja: "Kemeja",
  "batik-couple": "Batik Couple",
  permak: "Permak",
  lainnya: "Lainnya",
};

const FABRIC_LABELS = {
  "bahan-sendiri": "Bahan sendiri",
  "bahan-galerizka": "Bahan dari Galerizka",
  "belum-tahu": "Konsultasi bahan",
};

const MEASUREMENT_KEYS = [
  ["lingkarDada", "LD"],
  ["lingkarPinggang", "LP"],
  ["lingkarPinggul", "LPinggul"],
  ["lebarBahu", "Bahu"],
  ["panjangLengan", "Lengan"],
  ["panjangBaju", "Panjang"],
  ["lingkarLenganAtas", "Lengan Atas"],
];

const MAX_MESSAGE_LENGTH = 700;
const MAX_NOTES_LENGTH = 200;

export function buildWhatsAppUrl(message = "") {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildOrderMessage(order = {}) {
  const name = order.name ? String(order.name).trim() : "-";
  const garment = GARMENT_LABELS[order.garmentType] || order.garmentType || "-";
  const fabric = FABRIC_LABELS[order.fabricSource] || order.fabricSource || "-";
  const quantity = order.quantity ? `${order.quantity} pcs` : "-";
  const date = order.neededDate ? String(order.neededDate).trim() : "-";

  const filledMeasurements = [];
  for (const [key, label] of MEASUREMENT_KEYS) {
    const val = order[key];
    if (val !== undefined && val !== null && String(val).trim() !== "") {
      filledMeasurements.push(`${label} ${String(val).trim()}cm`);
    }
  }
  const measurementText = filledMeasurements.length > 0 ? filledMeasurements.join(", ") : "-";

  let rawNotes = order.notes ? String(order.notes).trim() : "";
  if (rawNotes.length > MAX_NOTES_LENGTH) {
    rawNotes = `${rawNotes.slice(0, MAX_NOTES_LENGTH - 3)}...`;
  }

  const closing = "Detail lengkap sudah saya kirim lewat form.";

  const formatWithNotes = (notesText) => {
    const lines = [
      "Halo Galerizka, saya ingin memesan busana:",
      `- Nama: ${name}`,
      `- Pakaian: ${garment}`,
      `- Bahan: ${fabric}`,
      `- Jumlah: ${quantity}`,
      `- Tanggal butuh: ${date}`,
      `- Ukuran: ${measurementText}`,
    ];
    if (notesText) {
      lines.push(`- Catatan: ${notesText}`);
    }
    lines.push("", closing);
    return lines.join("\n");
  };

  let message = formatWithNotes(rawNotes);

  // If still above max limit, trim notes until within budget
  if (message.length > MAX_MESSAGE_LENGTH && rawNotes) {
    const overflow = message.length - MAX_MESSAGE_LENGTH;
    const allowedNotesLen = Math.max(0, rawNotes.length - overflow - 3);
    const trimmedNotes = allowedNotesLen > 0 ? `${rawNotes.slice(0, allowedNotesLen)}...` : "";
    message = formatWithNotes(trimmedNotes);
  }

  return message;
}
