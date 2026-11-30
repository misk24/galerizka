"use client";

import { Button } from "@/components/ui/Button";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import { FABRIC_OPTIONS, GARMENT_OPTIONS, MEASUREMENT_FIELDS } from "./constant";
import { useOrderSubmit } from "./useOrderSubmit";

export default function OrderForm({ todayDate = "" }) {
  const { loading, feedback, submittedOrder, failedOrder, handleSubmit, resetForm } = useOrderSubmit();

  const generalWhatsAppUrl = buildWhatsAppUrl();
  const summaryWhatsAppUrl = submittedOrder
    ? buildWhatsAppUrl(buildOrderMessage(submittedOrder))
    : generalWhatsAppUrl;
  const fallbackWhatsAppUrl = failedOrder
    ? buildWhatsAppUrl(buildOrderMessage(failedOrder))
    : null;

  return (
    <div className="bg-white border border-blush-soft p-6 md:p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 max-w-2xl mx-auto">
      {submittedOrder ? (
        <div className="text-center py-6 space-y-6" role="status" aria-live="polite">
          <div className="flex justify-center text-green-600">
            <FaCheckCircle size={56} className="text-dusty-rose" />
          </div>
          <div className="space-y-2">
            <h3 className="font-heading text-2xl md:text-3xl font-semibold text-mulberry-deep">
              Pesanan Berhasil Terkirim!
            </h3>
            <p className="text-sm md:text-base text-gray-700 max-w-md mx-auto leading-relaxed">
              Detail pesanan Anda telah kami terima melalui email. Kirim ringkasan ke WhatsApp agar kami dapat langsung mengonfirmasi dan memulai proses jahit.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={summaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-dusty-rose text-white font-medium rounded-full hover:bg-mulberry-deep transition-all duration-200 shadow-sm"
            >
              <FaWhatsapp className="mr-2 text-xl" />
              Kirim Ringkasan ke WhatsApp
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center justify-center px-6 py-3.5 border border-blush-soft text-mulberry-deep font-medium rounded-full hover:bg-blush-soft/40 transition-all duration-200"
            >
              Pesan Busana Lain
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" aria-busy={loading}>
          {/* Honeypot field */}
          <div className="absolute left-[-10000px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="website">Jangan isi kolom ini</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <fieldset className="space-y-4">
            <legend className="font-heading text-lg font-semibold text-mulberry-deep border-b border-blush-soft pb-2 w-full">
              1. Identitas Pemesan
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="block text-sm font-medium text-gray-800">
                  Nama Lengkap <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Nama Anda"
                  className="w-full px-4 py-3 text-sm border border-blush-soft rounded-lg focus:ring-1 focus:ring-mulberry-deep transition-all min-h-12"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-800">
                  Nomor WhatsApp <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="misal: 087763373270"
                  className="w-full px-4 py-3 text-sm border border-blush-soft rounded-lg focus:ring-1 focus:ring-mulberry-deep transition-all min-h-12"
                />
                <span className="block text-xs text-gray-500">
                  Nomor aktif untuk konfirmasi harga & ukuran.
                </span>
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="font-heading text-lg font-semibold text-mulberry-deep border-b border-blush-soft pb-2 w-full">
              2. Rincian Pakaian
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="garmentType" className="block text-sm font-medium text-gray-800">
                  Jenis Pakaian <span className="text-red-600">*</span>
                </label>
                <select
                  id="garmentType"
                  name="garmentType"
                  required
                  defaultValue="gamis"
                  className="w-full px-4 py-3 text-sm border border-blush-soft rounded-lg focus:ring-1 focus:ring-mulberry-deep transition-all min-h-12 bg-white"
                >
                  {GARMENT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="fabricSource" className="block text-sm font-medium text-gray-800">
                  Pilihan Bahan <span className="text-red-600">*</span>
                </label>
                <select
                  id="fabricSource"
                  name="fabricSource"
                  required
                  defaultValue="bahan-sendiri"
                  className="w-full px-4 py-3 text-sm border border-blush-soft rounded-lg focus:ring-1 focus:ring-mulberry-deep transition-all min-h-12 bg-white"
                >
                  {FABRIC_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="quantity" className="block text-sm font-medium text-gray-800">
                  Jumlah Pakaian (pcs) <span className="text-red-600">*</span>
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  required
                  min={1}
                  max={50}
                  defaultValue={1}
                  inputMode="numeric"
                  className="w-full px-4 py-3 text-sm border border-blush-soft rounded-lg focus:ring-1 focus:ring-mulberry-deep transition-all min-h-12"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="neededDate" className="block text-sm font-medium text-gray-800">
                  Tanggal Dibutuhkan <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  id="neededDate"
                  name="neededDate"
                  required
                  min={todayDate}
                  className="w-full px-4 py-3 text-sm border border-blush-soft rounded-lg focus:ring-1 focus:ring-mulberry-deep transition-all min-h-12"
                />
                <span className="block text-xs text-gray-500">
                  Waktu estimasi pakaian ingin selesai dipakai.
                </span>
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="font-heading text-lg font-semibold text-mulberry-deep border-b border-blush-soft pb-2 w-full flex items-center justify-between">
              <span>3. Ukuran Badan (Opsional, cm)</span>
              <span className="text-xs font-normal text-dusty-rose">Bisa dikosongkan</span>
            </legend>
            <p className="text-xs text-gray-600 leading-relaxed">
              Jika Anda sudah memiliki catatan ukuran, isi di bawah ini (satuan centimeter). Anda juga bisa berkonsultasi langsung jika belum tahu ukuran Anda.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {MEASUREMENT_FIELDS.map((field) => (
                <div key={field.id} className="space-y-1 bg-warm-neutral/20 p-2.5 rounded-lg border border-blush-soft/60">
                  <label htmlFor={field.id} className="block text-xs font-semibold text-gray-800">
                    {field.label}
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      id={field.id}
                      name={field.id}
                      inputMode="decimal"
                      maxLength={6}
                      placeholder={field.placeholder}
                      className="w-full pr-8 pl-3 py-2 text-sm border border-blush-soft rounded focus:ring-1 focus:ring-mulberry-deep transition-all bg-white"
                    />
                    <span className="absolute right-2.5 text-xs text-gray-400 font-medium">cm</span>
                  </div>
                  <span className="block text-[11px] text-gray-500 leading-tight">
                    {field.helper}
                  </span>
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="font-heading text-lg font-semibold text-mulberry-deep border-b border-blush-soft pb-2 w-full">
              4. Catatan Tambahan
            </legend>
            <div className="space-y-1.5">
              <label htmlFor="notes" className="block text-sm font-medium text-gray-800">
                Model / Detail Jahitan / Pesanan Seragam
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                maxLength={2000}
                placeholder="Contoh: Model kerah shanghai, lengan kancing wudhu friendly. Untuk seragam, tuliskan nama dan ukuran masing-masing di sini..."
                className="w-full px-4 py-3 text-sm border border-blush-soft rounded-lg focus:ring-1 focus:ring-mulberry-deep transition-all resize-y min-h-24"
              />
            </div>
          </fieldset>

          {/* Consent Checkbox */}
          <div className="space-y-2 pt-2">
            <div className="flex items-start">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="mt-1 h-4 w-4 rounded border-blush-soft text-dusty-rose focus:ring-dusty-rose"
              />
              <label htmlFor="consent" className="ml-2.5 block text-xs md:text-sm text-gray-700 leading-normal">
                Saya setuju data saya dipakai untuk mengerjakan pesanan ini. <span className="text-red-600">*</span>
              </label>
            </div>
          </div>

          {/* Feedback announcement */}
          {feedback.message && (
            <div className="space-y-3">
              <p
                className={`text-sm p-3 rounded-lg ${
                  feedback.type === "error"
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : "bg-green-50 text-green-700 border border-green-200"
                }`}
                role={feedback.type === "error" ? "alert" : "status"}
                aria-live={feedback.type === "error" ? "assertive" : "polite"}
              >
                {feedback.message}
              </p>

              {feedback.type === "error" && fallbackWhatsAppUrl && (
                <div className="p-4 bg-blush-soft/50 rounded-lg border border-dusty-rose/40 text-center space-y-2">
                  <p className="text-xs md:text-sm text-mulberry-deep font-medium">
                    Formulir email belum berhasil terkirim. Anda dapat langsung mengirimkan detail pesanan ini ke WhatsApp:
                  </p>
                  <a
                    href={fallbackWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-dusty-rose text-white text-xs md:text-sm font-medium rounded-full hover:bg-mulberry-deep transition-all shadow-sm"
                  >
                    <FaWhatsapp className="mr-1.5 text-base" />
                    Kirim lewat WhatsApp Saja
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="space-y-3 pt-2">
            <Button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 duration-200 transform hover:-translate-y-0.5"
            >
              {loading ? "Mengirim Pesanan..." : "Kirim Pesanan"}
            </Button>

            <div className="text-center">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs md:text-sm text-dusty-rose hover:text-mulberry-deep font-medium transition-colors"
              >
                <FaWhatsapp className="mr-1.5 text-base" />
                Tanya dulu lewat WhatsApp
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
