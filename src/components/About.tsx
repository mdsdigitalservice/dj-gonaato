import Image from "next/image";
import { whatsappUrl } from "@/lib/site";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";

const styles = ["Open Format", "Flashback", "Sucessos atuais", "Deep House", "Nacionais e internacionais"];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="py-24 md:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <SectionHeading id="sobre-titulo" eyebrow="Sobre mim" title="Conheça o DJ Gonaato" />
          <p className="mt-10 text-2xl font-semibold leading-snug text-paper md:text-3xl">
            A música sempre foi mais do que uma paixão: ela é a forma de criar momentos que ficam para sempre na memória.
          </p>
          <div className="mt-8 max-w-xl space-y-5 leading-relaxed text-mute md:text-lg">
            <p>Sou DJ Open Format e atuo em Sorriso-MT e região, levando profissionalismo, qualidade e um repertório personalizado para cada evento.</p>
            <p>Meu objetivo é entender o perfil dos convidados e criar a trilha sonora perfeita para que cada festa tenha identidade própria.</p>
            <p>Do Flashback aos maiores sucessos da atualidade, cada apresentação é preparada para manter a pista animada e proporcionar uma experiência inesquecível.</p>
          </div>
          <ul aria-label="Estilos" className="mt-8 flex flex-wrap gap-2">
            {styles.map((s) => (
              <li key={s} className="rounded-full border border-line px-4 py-2 text-xs font-bold uppercase tracking-wider text-paper/80">{s}</li>
            ))}
          </ul>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10">Solicite seu orçamento</a>
        </Reveal>

        <div className="relative lg:col-span-6">
          <Reveal className="relative ml-auto aspect-[4/5] w-[85%] overflow-hidden rounded-2xl">
            <Image src="/images/pista-iluminada.webp" alt="DJ Gonaato comandando a pista iluminada" fill sizes="(min-width: 1024px) 40vw, 85vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.15} className="relative -mt-28 aspect-square w-[55%] overflow-hidden rounded-2xl border-8 border-ink">
            <Image src="/images/casamento-recepcao.webp" alt="DJ Gonaato em uma recepção de casamento iluminada" fill sizes="(min-width: 1024px) 26vw, 55vw" className="object-cover" />
          </Reveal>
          <p aria-hidden className="display absolute bottom-0 right-0 w-[40%] text-right text-2xl text-paper/25 md:text-4xl">Flashback aos hits atuais</p>
        </div>
      </div>
    </section>
  );
}
