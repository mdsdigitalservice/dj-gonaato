import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer, WhatsAppFloat } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/motion";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
});
const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#07070a", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.title} | ${site.name}`, template: `%s | ${site.name}` },
  description: `DJ Gonaato, DJ Open Format em Sorriso MT para casamentos, aniversários, eventos corporativos e festas particulares. Atendimento em Sinop, Lucas do Rio Verde e todo o MT.`,
  keywords: ["DJ em Sorriso MT", "DJ para casamento", "DJ para festas", "DJ para aniversário", "DJ para eventos corporativos", "DJ em Sinop", "DJ em Lucas do Rio Verde", "DJ em Mato Grosso", "DJ Open Format", "DJ Gonaato"],
  icons: { icon: "/images/icone.webp", apple: "/images/apple-icon.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "EntertainmentBusiness"],
      "@id": `${siteUrl}/#negocio`,
      name: site.name,
      description: site.description,
      url: siteUrl,
      image: `${siteUrl}/images/og-v2.jpg`,
      logo: `${siteUrl}/images/icone.webp`,
      telephone: "+5566992117403",
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Sorriso", addressRegion: "MT", addressCountry: "BR" },
      areaServed: [
        ...site.cities.map((name) => ({ "@type": "City", name })),
        { "@type": "State", name: "Mato Grosso" },
      ],
      sameAs: [site.instagram, site.youtube],
      makesOffer: ["DJ para casamentos", "DJ para aniversários", "DJ para eventos corporativos", "DJ para festas particulares"].map(
        (name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }),
      ),
    },
    {
      "@type": "MusicGroup",
      "@id": `${siteUrl}/#artista`,
      name: site.name,
      url: siteUrl,
      image: `${siteUrl}/images/og-v2.jpg`,
      genre: ["Open Format", "Flashback", "Deep House"],
      sameAs: [site.instagram, site.youtube],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${manrope.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
        <a href="#conteudo" className="sr-only z-[60] rounded-full bg-neon px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Ir para o conteúdo</a>
        <MotionProvider>
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </MotionProvider>
        <JsonLd data={jsonLd} />
      </body>
    </html>
  );
}
