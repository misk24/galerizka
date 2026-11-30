import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import OrderForm from "@/components/sections/order/OrderForm";
import { getTodayWITA } from "@/app/api/order/schema";

export const metadata = {
  title: "Pesan Jahitan Busana Custom",
  description:
    "Formulir pemesanan jahit busana custom (gamis, tunik, kemeja, batik) sesuai ukuran Anda di Galeriz.ka Lombok Timur.",
  openGraph: {
    title: "Pesan Jahitan Busana Custom | Galeriz.ka",
    description:
      "Kirim detail pakaian, bahan, dan ukuran Anda dalam satu formulir mudah tanpa bolak-balik chat.",
  },
};

export default function PesanPage() {
  const todayDate = getTodayWITA();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-100 rounded-full bg-white px-4 py-3 font-medium text-mulberry-deep shadow-lg focus:not-sr-only focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose focus-visible:ring-offset-2"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content" className="min-h-screen py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-warm-neutral/20">
        <div className="max-w-4xl mx-auto mb-10 text-center space-y-3">
          <span className="inline-block text-dusty-rose text-xs md:text-sm font-bold tracking-wider uppercase">
            Formulir Pemesanan
          </span>
          <h1 className="font-heading text-3xl md:text-5xl font-semibold text-mulberry-deep">
            Pesan Busana Sesuai Ukuran Anda
          </h1>
          <p className="text-sm md:text-base text-gray-700 max-w-xl mx-auto leading-relaxed">
            Isi formulir di bawah ini dengan lengkap. Setelah terkirim, Anda dapat langsung melanjutkan ringkasan ke chat WhatsApp untuk konfirmasi cepat.
          </p>
        </div>

        <OrderForm todayDate={todayDate} />
      </main>
      <Footer />
    </>
  );
}
