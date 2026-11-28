import type { Metadata } from "next";
import { site } from "./site";

export const ogImage = { url: "/images/og-v2.jpg", width: 1200, height: 630, alt: "DJ Gonaato, DJ em Sorriso MT" };

export function openGraph(page: { url: string; title: string; description: string }): Metadata["openGraph"] {
  return { type: "website", locale: "pt_BR", siteName: site.name, images: [ogImage], ...page };
}
