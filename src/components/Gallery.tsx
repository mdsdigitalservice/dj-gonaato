"use client";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { gallery } from "@/lib/site";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (d: number) => setIndex((i) => (i + d + gallery.length) % gallery.length);
  const current = gallery[index];
  const control = "grid size-12 place-items-center rounded-full border border-line bg-ink/70 hover:border-paper";

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="bg-coal py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="galeria-titulo" eyebrow="Galeria" title="Bastidores & Pista" />
        <div className="mt-12 grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[16rem] lg:grid-cols-4 lg:auto-rows-[19rem]">
          {gallery.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 0.06} className={photo.span}>
              <button
                type="button"
                onClick={() => { setIndex(i); dialog.current?.showModal(); }}
                aria-label={`Ampliar foto: ${photo.alt}`}
                className="group relative block size-full overflow-hidden rounded-xl"
              >
                <Image src={photo.src} alt={photo.alt} fill sizes={i === 0 ? "(min-width: 1024px) 40rem, 100vw" : "(min-width: 1024px) 20rem, 50vw"} className="object-cover object-[center_25%] transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-left text-xs font-bold uppercase tracking-widest">
                  {photo.caption} <Expand size={16} aria-hidden className="shrink-0" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Foto ampliada"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-auto w-[min(92vw,80svh)] bg-transparent p-0 text-paper backdrop:bg-ink/95"
      >
        <div className="relative aspect-square w-full">
          <Image key={current.src} src={current.src} alt={current.alt} fill sizes="92vw" className="rise rounded-xl object-contain" />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className={control}><ChevronLeft /></button>
          <p aria-live="polite" className="text-center text-sm font-semibold">{current.caption}</p>
          <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className={control}><ChevronRight /></button>
        </div>
        <button type="button" autoFocus onClick={() => dialog.current?.close()} className="mx-auto mt-4 flex items-center gap-2 text-sm font-bold text-mute hover:text-paper">
          <X size={16} aria-hidden /> Fechar
        </button>
      </dialog>
    </section>
  );
}
