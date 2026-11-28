"use client";
import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const id = site.youtubeVideoId;

/**
 * Começa sozinho e sem som quando o player aparece na tela. O iframe só é carregado nesse momento.
 * Para quem prefere menos movimento, o vídeo só começa depois do clique.
 */
export function VideoPlayer() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"poster" | "auto" | "click">("poster");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setMode((current) => (current === "poster" ? "auto" : current));
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // O YouTube exige "playlist" com o mesmo ID para repetir um único vídeo.
  const params = mode === "auto" ? `autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0` : "autoplay=1&playsinline=1&rel=0";

  return (
    <div ref={ref} className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-coal shadow-[0_30px_120px_-30px_#6b3cff99]">
      {mode !== "poster" ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title="Vídeo do DJ Gonaato no YouTube"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setMode("click")} aria-label="Reproduzir vídeo do DJ Gonaato" className="group absolute inset-0">
          <Image src="/images/rodape.webp" alt="" fill sizes="(min-width: 1024px) 60rem, 100vw" className="object-cover opacity-70 transition-opacity group-hover:opacity-90" />
          <span className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-neon text-ink transition-transform group-hover:scale-110 md:size-24">
            <Play size={32} fill="currentColor" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
