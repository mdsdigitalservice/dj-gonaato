import type { NextConfig } from "next";
import { blogEnabled } from "./src/lib/features";

// URLs antigas dos artigos no WordPress (na raiz do domínio) -> /blog/[slug]
const oldPosts = [
  "as-melhores-musicas-para-animar-uma-festa-como-escolher-o-repertorio-ideal",
  "dj-em-sorriso-mt-como-escolher-o-dj-ideal-para-transformar-sua-festa-em-um-evento-inesquecivel",
];

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  async redirects() {
    if (!blogEnabled) {
      // Temporários (307): o blog pode voltar.
      return ["/blog", "/blog/:path*", ...oldPosts.map((slug) => `/${slug}`)].map((source) => ({
        source,
        destination: "/",
        permanent: false,
      }));
    }
    return oldPosts.map((slug) => ({
      source: `/${slug}`,
      destination: `/blog/${slug}`,
      permanent: true,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
