import type { Metadata, Viewport } from "next";
import { Marcellus } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_URL, shareImage } from "@/lib/seo";
import "./globals.css";

/* The one typeface on the site — the flared serif of The Ark wordmark. */
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-ark" });

const description =
  "A full-service retreat venue in Penestanan, Ubud. Eight crystal-themed rooms, an open-air yoga shala, pool, sauna and a Balinese team who take care of everything.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "The Ark - Bali Retreat Center", template: `%s | ${SITE_NAME}` },
  description,
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    title: "The Ark - Bali Retreat Center",
    description,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title: "The Ark - Bali Retreat Center", description, images: [shareImage.url] },
};

/* Colours the phone's browser bar to match the forest header */
export const viewport: Viewport = { themeColor: "#092b18" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={marcellus.variable}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
