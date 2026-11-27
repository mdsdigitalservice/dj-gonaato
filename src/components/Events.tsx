"use client";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { eventTypes, whatsappUrl } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Events() {
  const [active, setActive] = useState(0);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = eventTypes.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`aba-${eventTypes[next].id}`)?.focus();
  };

  return (
    <section id="eventos" aria-labelledby="eventos-titulo" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading id="eventos-titulo" eyebrow="Tipos de Festas e Eventos" title="Cada evento merece uma trilha sonora única." />
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div role="tablist" aria-label="Tipos de evento" onKeyDown={onKey} className="grid grid-cols-2 gap-2 self-start lg:col-span-5 lg:grid-cols-1 lg:gap-0">
            {eventTypes.map((event, i) => (
              <button
                key={event.id}
                id={`aba-${event.id}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={`painel-${event.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`rounded-xl border p-4 text-left transition-colors lg:flex lg:items-baseline lg:gap-6 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-7 ${
                  active === i ? "border-ember text-paper" : "border-line text-paper/45 hover:text-paper"
                }`}
              >
                <span className={`block text-xs font-extrabold tracking-widest ${active === i ? "text-ember-soft" : ""}`}>0{i + 1} /</span>
                <span className="display mt-1 block text-lg lg:text-4xl">{event.short}</span>
              </button>
            ))}
          </div>
          <div className="lg:col-span-7">
            {eventTypes.map((event, i) => (
              <div key={event.id} id={`painel-${event.id}`} role="tabpanel" aria-labelledby={`aba-${event.id}`} hidden={active !== i}>
                <article className="rise relative flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-2xl bg-coal md:min-h-[36rem]">
                  {/* As fotos originais são recortes circulares: a escala preenche o quadro. */}
                  <div className="absolute inset-x-0 top-0 aspect-square overflow-hidden">
                    <Image src={event.image} alt={event.alt} fill sizes="(min-width: 1024px) 75rem, 150vw" className="scale-[1.45] object-cover" />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-coal from-20% via-coal/60 via-45% to-transparent" />
                  <div className="relative p-6 md:p-10">
                    <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-ember-soft">0{i + 1} / {event.short}</p>
                    <h3 className="display mt-3 text-3xl md:text-5xl">{event.title}</h3>
                    <p className="mt-4 max-w-lg leading-relaxed text-paper/85 md:text-lg">{event.description}</p>
                    <a href={whatsappUrl(`Olá, Dj Gonaato! Preciso de um orçamento para: ${event.formValue}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
                      Solicite seu orçamento <ArrowUpRight size={18} aria-hidden />
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
