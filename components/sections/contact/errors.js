const validationFieldOrder = ["name", "email", "subject", "message"];

export function getContactErrorMessage(response) {
  for (const field of validationFieldOrder) {
    const message = response?.issues?.[field]?.find(
      (issue) => typeof issue === "string" && issue.trim()
    );
    if (message) return message;
  }

  return response?.error || "Pesan gagal dikirim. Silakan coba lagi nanti.";
}
