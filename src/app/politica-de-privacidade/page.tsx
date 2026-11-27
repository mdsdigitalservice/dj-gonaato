import type { Metadata } from "next";
import { Prose } from "@/components/Prose";
import { privacy } from "@/content/privacy";
import { openGraph } from "@/lib/seo";

const title = "Política de Privacidade";
const description = "Como o DJ Gonaato coleta, utiliza, armazena e protege as informações dos usuários do site.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: openGraph({ url: "/politica-de-privacidade", title, description }),
};

export default function PrivacyPage() {
  return (
    <div className="container-x pb-24 pt-36 md:pt-44">
      <div className="mx-auto max-w-2xl">
        <h1 className="display text-[clamp(2.25rem,6vw,4rem)]">{title}</h1>
        <div className="mt-8"><Prose source={privacy} /></div>
      </div>
    </div>
  );
}
