import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";
import { VideoPlayer } from "./VideoPlayer";

export function Music() {
  return (
    <section id="musicas" aria-labelledby="musicas-titulo" className="relative overflow-hidden border-y border-line bg-coal py-24 md:py-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_0%,#00d1ff1f,transparent_70%)]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading id="musicas-titulo" eyebrow="YouTube" title="Ouça minhas músicas" />
          <p className="mt-8 text-xl font-semibold">Quer conhecer meu estilo antes de contratar?</p>
          <p className="mt-4 leading-relaxed text-mute">No canal oficial do YouTube você encontra sets exclusivos, Flashback, Deep House, músicas nacionais e internacionais, além de novas mixagens publicadas regularmente.</p>
          <p className="mt-4 leading-relaxed text-mute">Aproveite para se inscrever e acompanhar todas as novidades.</p>
          <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8">
            Inscrever-se no YouTube <ArrowUpRight size={18} aria-hidden />
          </a>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <VideoPlayer />
        </Reveal>
      </div>
    </section>
  );
}
