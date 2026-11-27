"use client";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";

/** O iframe do YouTube só é carregado depois do clique (melhor desempenho e privacidade). */
export function VideoPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-coal shadow-[0_30px_120px_-30px_#6b3cff99]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${site.youtubeVideoId}?autoplay=1&rel=0`}
          title="Vídeo do DJ Gonaato no YouTube"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Reproduzir vídeo do DJ Gonaato" className="group absolute inset-0">
          <Image src="/images/rodape.webp" alt="" fill sizes="(min-width: 1024px) 60rem, 100vw" className="object-cover opacity-70 transition-opacity group-hover:opacity-90" />
          <span className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-ember text-ink transition-transform group-hover:scale-110 md:size-24">
            <Play size={32} fill="currentColor" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
