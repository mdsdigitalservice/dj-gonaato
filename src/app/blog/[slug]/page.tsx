import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { Prose } from "@/components/Prose";
import { formatDate, getPost, posts, readingMinutes } from "@/content/posts";
import { site, siteUrl, whatsappUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article", locale: "pt_BR", siteName: site.name, url,
      title: post.title, description: post.description, publishedTime: post.date,
      images: [{ url: post.image, width: 1280, height: 720, alt: post.imageAlt }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <article className="container-x pb-20 pt-32 md:pt-40">
        <div className="mx-auto max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-mute hover:text-paper"><ArrowLeft size={16} aria-hidden /> Voltar ao blog</Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-widest text-ember-soft">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post.body)} min de leitura
          </p>
          <h1 className="display mt-4 text-[clamp(1.9rem,5vw,3.5rem)] !leading-[1.05]">{post.title}</h1>
          <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl">
            <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 960px) 56rem, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-2xl">
          <Prose source={post.body} />
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10">Solicite seu orçamento</a>
        </div>
      </article>
      {others.length > 0 && (
        <section aria-labelledby="mais" className="container-x border-t border-line py-20">
          <h2 id="mais" className="display text-3xl">Continue lendo</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{others.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </section>
      )}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: `${siteUrl}${post.image}`,
        datePublished: post.date,
        inLanguage: "pt-BR",
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        author: { "@type": "Organization", name: site.name, url: siteUrl },
        publisher: { "@id": `${siteUrl}/#negocio` },
      }} />
    </>
  );
}
