import Link from "next/link";
import { posts } from "@/content/posts";
import { Reveal } from "./motion";
import { PostCard } from "./PostCard";
import { SectionHeading } from "./SectionHeading";

export function BlogPreview() {
  return (
    <section id="blog" aria-labelledby="blog-titulo" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="blog-titulo" eyebrow="Nosso Blog" title="Dicas, música e eventos" />
          <Link href="/blog" className="btn btn-ghost">Acessar o Blog</Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.1}><PostCard post={post} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
