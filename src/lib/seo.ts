import type { Metadata } from "next";

/**
 * The live domain: NEXT_PUBLIC_SITE_URL if set, else the Vercel project's production domain
 * (thearkbali-design.vercel.app today, the custom domain once one is attached), else thearkbali.com.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "https://thearkbali.com");
export const SITE_NAME = "The Ark Ubud Bali";

/** The picture shown when a page is shared on WhatsApp, Facebook, etc. */
export const shareImage = { url: "/og.jpg", width: 1200, height: 630, alt: "The open-air yoga shala at The Ark, Ubud" };

/** Title, description, canonical URL and share-card tags for one page */
export const pageMeta = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    url: path,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [shareImage.url] },
});
