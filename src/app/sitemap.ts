import type { MetadataRoute } from "next";
import { nav } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({
    url: new URL(n.href, SITE_URL).href,
    changeFrequency: n.href === "/calendar" || n.href === "/the-reason-retreats" ? "weekly" : "monthly",
    priority: n.href === "/" ? 1 : 0.7,
  }));
}
