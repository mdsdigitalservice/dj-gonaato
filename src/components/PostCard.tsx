import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/content/posts";

export function PostCard({ post, heading: Heading = "h3" }: { post: Post; heading?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-coal transition-colors hover:border-ember/60">
      <div className="relative aspect-video overflow-hidden">
        <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 768px) 40rem, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-ember-soft">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <Heading className="display mt-3 text-xl !leading-tight md:text-2xl">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
        </Heading>
        <p className="mt-4 line-clamp-3 leading-relaxed text-mute">{post.description}</p>
        <span aria-hidden className="mt-auto flex items-center gap-2 pt-6 text-sm font-extrabold">Ler artigo <ArrowUpRight size={16} /></span>
      </div>
    </article>
  );
}
