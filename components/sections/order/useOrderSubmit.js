"use client";

import { useState } from "react";
import { getOrderErrorMessage } from "./errors";

export function useOrderSubmit() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [failedOrder, setFailedOrder] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setFeedback({ type: "", message: "" });
    setFailedOrder(null);
    setLoading(true);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    const consentChecked = form.get("consent") === "on" || form.get("consent") === "true";
    if (!consentChecked) {
      setFeedback({
        type: "error",
        message: "Persetujuan pemrosesan data wajib dicentang.",
      });
      setLoading(false);
      return;
    }

    const payload = {
      name: form.get("name")?.toString().trim() || "",
      whatsapp: form.get("whatsapp")?.toString().trim() || "",
      garmentType: form.get("garmentType")?.toString() || "",
      fabricSource: form.get("fabricSource")?.toString() || "",
      quantity: Number(form.get("quantity")) || 1,
      neededDate: form.get("neededDate")?.toString() || "",
      lingkarDada: form.get("lingkarDada")?.toString().trim() || "",
      lingkarPinggang: form.get("lingkarPinggang")?.toString().trim() || "",
      lingkarPinggul: form.get("lingkarPinggul")?.toString().trim() || "",
      lebarBahu: form.get("lebarBahu")?.toString().trim() || "",
      panjangLengan: form.get("panjangLengan")?.toString().trim() || "",
      panjangBaju: form.get("panjangBaju")?.toString().trim() || "",
      lingkarLenganAtas: form.get("lingkarLenganAtas")?.toString().trim() || "",
      notes: form.get("notes")?.toString().trim() || "",
      consent: true,
      website: form.get("website")?.toString() || "",
    };

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setFailedOrder(payload);
        if (response.status === 503) {
          throw new Error(
            "Layanan formulir pesanan belum tersedia saat ini. Silakan kirim langsung via WhatsApp."
          );
        }
        if (response.status === 429) {
          throw new Error(
            "Terlalu banyak percobaan. Tunggu beberapa menit atau kirim langsung via WhatsApp."
          );
        }
        throw new Error(getOrderErrorMessage(result));
      }

      if (result.ok !== true) {
        setFailedOrder(payload);
        throw new Error("Status pengiriman tidak dapat dipastikan. Silakan coba lagi atau kirim via WhatsApp.");
      }

      setSubmittedOrder(payload);
      setFailedOrder(null);
      setFeedback({
        type: "success",
        message: "Pesanan berhasil dikirim ke Galerizka!",
      });
    } catch (error) {
      setFailedOrder(payload);
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan jaringan. Silakan kirim langsung via WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setSubmittedOrder(null);
    setFailedOrder(null);
    setFeedback({ type: "", message: "" });
  }

  return { loading, feedback, submittedOrder, failedOrder, handleSubmit, resetForm };
}
