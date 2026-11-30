const validationFieldOrder = [
  "name",
  "whatsapp",
  "garmentType",
  "fabricSource",
  "quantity",
  "neededDate",
  "lingkarDada",
  "lingkarPinggang",
  "lingkarPinggul",
  "lebarBahu",
  "panjangLengan",
  "panjangBaju",
  "lingkarLenganAtas",
  "notes",
  "consent",
];

export function getOrderErrorMessage(response) {
  for (const field of validationFieldOrder) {
    const message = response?.issues?.[field]?.find(
      (issue) => typeof issue === "string" && issue.trim()
    );
    if (message) return message;
  }

  return response?.error || "Pesanan gagal dikirim. Silakan coba lagi nanti.";
}
