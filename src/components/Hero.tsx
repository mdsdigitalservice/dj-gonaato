import { ArrowDown, ArrowUpRight, MapPin, Play } from "lucide-react";
import Image from "next/image";
import { site, whatsappUrl } from "@/lib/site";

export function Hero() {
  return (
    <section id="topo" className="relative isolate flex min-h-svh flex-col overflow-hidden">
      {/* Luzes de palco */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(60%_55%_at_78%_35%,#6b3cff59,transparent_70%),radial-gradient(45%_45%_at_95%_85%,#ff5b3659,transparent_70%),radial-gradient(40%_40%_at_0%_100%,#6b3cff26,transparent_70%)]" />
      <div className="rise absolute inset-x-0 top-16 -z-10 h-[min(100vw,58svh)] [mask-image:linear-gradient(to_bottom,black_65%,transparent)] lg:[mask-image:none] lg:inset-y-0 lg:left-auto lg:right-0 lg:top-20 lg:h-auto lg:w-[48%] xl:w-[54%]">
        <Image
          src="/images/hero.webp"
          alt="DJ Gonaato com fones de ouvido"
          fill
          priority
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-contain object-top lg:object-bottom"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink from-30% via-ink/60 via-55% to-transparent lg:bg-gradient-to-r lg:from-ink lg:from-25% lg:via-ink/50 lg:via-50%" />

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-28 lg:justify-center lg:pb-24">
        <p className="rise flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-ember-soft">
          <MapPin size={15} aria-hidden /> {site.area}
        </p>
        <h1 className="display rise mt-5 max-w-3xl lg:max-w-[33rem] xl:max-w-[44rem] text-[clamp(2.5rem,7vw,5.75rem)] lg:text-[clamp(3.25rem,5.4vw,5.5rem)] [animation-delay:80ms]">
          DJ em Sorriso MT <span className="text-paper/60">para Festas, Casamentos e Eventos</span>
        </h1>
        <p className="rise mt-6 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg [animation-delay:160ms]">{site.description}</p>
        <div className="rise mt-8 flex flex-col gap-3 sm:flex-row [animation-delay:240ms]">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Solicite seu orçamento <ArrowUpRight size={18} aria-hidden />
          </a>
          <a href="#musicas" className="btn btn-ghost">
            <Play size={16} aria-hidden /> Ouça minhas músicas
          </a>
        </div>
      </div>
      <div className="container-x hidden pb-8 lg:block">
        <a href="#sobre" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-mute hover:text-paper">
          <ArrowDown size={14} aria-hidden /> Conheça o DJ
        </a>
      </div>
    </section>
  );
}
