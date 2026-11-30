export function getLocalBusinessJsonLd(siteUrl = process.env.NEXT_PUBLIC_SITE_URL) {
  const baseUrl = siteUrl ? siteUrl.replace(/\/+$/, "") : "https://galerizka.vercel.app";

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Galeriz.ka",
    url: `${baseUrl}/`,
    image: `${baseUrl}/images/hero/hero.png`,
    telephone: "+6287763373270",
    description:
      "Jasa jahit busana custom (gamis, tunik, kemeja, batik) dan permak baju di Korleko, Lombok Timur.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Korleko",
      addressRegion: "Nusa Tenggara Barat",
      addressCountry: "ID",
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Korleko",
      },
      {
        "@type": "AdministrativeArea",
        name: "Selong",
      },
      {
        "@type": "AdministrativeArea",
        name: "Lombok Timur",
      },
    ],
    sameAs: [
      "https://www.tiktok.com/@galeriz.fashion",
      "https://www.instagram.com/galeriz.fashion/",
    ],
  };
}
