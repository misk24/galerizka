import { Button } from "@/components/ui/Button";
import { orderUrl } from "@/constants/constant";
import Image from "next/image";

function Garment({ name, ...image }) {
  return (
    <figure className="w-3/5 shrink-0 snap-start sm:w-auto">
      <div className="relative aspect-3/5 overflow-hidden rounded-2xl bg-blush-soft">
        <Image
          {...image}
          fill
          sizes="(max-width: 639px) 60vw, (max-width: 1023px) 33vw, 230px"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-sm text-black-cherry">{name}</figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[5fr_7fr] lg:gap-12 lg:px-8">
        <div className="min-w-0">
          <h1 className="text-4xl text-balance sm:text-5xl xl:text-6xl">
            Jahit baju sesuai ukuran Anda di Lombok Timur
          </h1>
          <p className="mt-4 max-w-md">
            Pilih model dan bahan, lalu beri tahu kapan bajunya dibutuhkan. Ukuran bisa diisi di formulir atau ditanyakan dulu lewat WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button href={orderUrl} className="min-h-12">
              Pesan Sekarang
            </Button>
            <a
              href="#portfolio"
              className="inline-flex min-h-12 items-center font-medium text-mulberry-deep underline underline-offset-4 hover:text-black-cherry"
            >
              Lihat portfolio
            </a>
          </div>
        </div>

        {/* Below sm this is a swipeable strip, so it must be focusable for keyboard scrolling. */}
        <div
          role="region"
          aria-label="Contoh hasil jahitan"
          tabIndex={0}
          className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto p-1 sm:grid sm:grid-cols-3 sm:overflow-visible"
        >
          <Garment
            name="Batik Jumputan Kombinasi"
            src="/images/portfolio/jumputan_01.jpeg"
            alt="Busana jahitan Galeriz.ka, gamis dan batik buatan penjahit di Lombok Timur"
            priority
          />
          <Garment
            name="Tunik Batik"
            src="/images/portfolio/tunik_04.jpeg"
            alt="Tunik Batik, jahitan Galeriz.ka"
          />
          <Garment
            name="Batik Sasambo"
            src="/images/portfolio/sasambo_01.jpeg"
            alt="Batik Sasambo, jahitan Galeriz.ka"
          />
        </div>
      </div>
    </section>
  );
}
