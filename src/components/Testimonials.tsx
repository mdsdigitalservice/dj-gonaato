"use client";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useRef } from "react";
import { reviews } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const atStart = el.scrollLeft <= 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0 });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth });
    else el.scrollBy({ left: dir * (card.offsetWidth + 16) });
  };
  const control = "grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-paper";

  return (
    <section id="depoimentos" aria-labelledby="depoimentos-titulo" className="py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="depoimentos-titulo" eyebrow="Avaliações no Google" title="Quem contratou, conta." />
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Avaliação anterior" className={control}><ChevronLeft /></button>
            <button type="button" onClick={() => move(1)} aria-label="Próxima avaliação" className={control}><ChevronRight /></button>
          </div>
        </div>
        <ul ref={track} tabIndex={0} aria-label="Avaliações de clientes" className="carousel mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto motion-safe:scroll-smooth">
          {reviews.map((review) => (
            <li key={review.author} className="w-full shrink-0 snap-start md:w-[calc(50%-0.5rem)]">
              <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-line bg-coal p-7 md:p-10">
                <div>
                  <div role="img" aria-label="5 de 5 estrelas" className="flex gap-1 text-[#ffc247]">
                    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden />)}
                  </div>
                  <blockquote className="mt-6 text-lg font-medium leading-relaxed md:text-xl">“{review.text}”</blockquote>
                </div>
                <figcaption>
                  <span className="block font-extrabold">{review.author}</span>
                  <span className="text-sm text-mute">Publicado no Google</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
