import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Galeriz.ka | Jasa Jahit Busana & Permak di Korleko, Lombok Timur",
    template: "%s | Galeriz.ka",
  },
  description:
    "Jasa jahit busana custom (gamis, tunik, kemeja, batik) dan permak baju di Korleko, Lombok Timur. Jahit sesuai ukuran dengan konsultasi desain ramah.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Galeriz.ka",
    title: "Galeriz.ka | Jasa Jahit Busana & Permak di Korleko, Lombok Timur",
    description:
      "Jasa jahit busana custom (gamis, tunik, kemeja, batik) dan permak baju di Korleko, Lombok Timur. Jahit sesuai ukuran dengan konsultasi desain ramah.",
  },
  twitter: {
    card: "summary",
    title: "Galeriz.ka | Jasa Jahit Busana & Permak di Korleko, Lombok Timur",
    description:
      "Jasa jahit busana custom (gamis, tunik, kemeja, batik) dan permak baju di Korleko, Lombok Timur. Jahit sesuai ukuran dengan konsultasi desain ramah.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${cormorant.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
