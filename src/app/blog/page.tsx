import type { Metadata } from "next";
import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import { posts } from "@/content/posts";
import { openGraph } from "@/lib/seo";

const title = "Blog: Dicas, música e eventos";
const description = "Artigos do DJ Gonaato sobre repertório, festas, casamentos e como escolher um DJ em Sorriso MT.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: openGraph({ url: "/blog", title, description }),
};

export default function BlogPage() {
  return (
    <div className="container-x pb-24 pt-36 md:pb-32 md:pt-44">
      <SectionHeading eyebrow="Nosso Blog" title="Dicas, música e eventos" />
      <h1 className="sr-only">Blog do DJ Gonaato</h1>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {posts.map((post) => <PostCard key={post.slug} post={post} heading="h2" />)}
      </div>
    </div>
  );
}
