import type { Metadata } from "next";
import { About } from "@/components/About";
import { BlogPreview } from "@/components/BlogPreview";
import { Contact } from "@/components/Contact";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Music } from "@/components/Music";
import { Testimonials } from "@/components/Testimonials";
import { blogEnabled } from "@/lib/features";
import { openGraph } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: openGraph({ url: "/", title: `${site.title} | ${site.name}`, description: site.description }),
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Gallery />
      <Events />
      <Music />
      <Testimonials />
      {blogEnabled && <BlogPreview />}
      <Contact />
    </>
  );
}
