"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const ORIGIN = "https://www.youtube-nocookie.com";
const id = site.heroVideoId;
// O YouTube exige "playlist" com o mesmo ID para repetir um único vídeo.
const SRC = `${ORIGIN}/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&disablekb=1&fs=0&iv_load_policy=3&playsinline=1&rel=0&enablejsapi=1`;

const send = (frame: HTMLIFrameElement | null, message: object) => frame?.contentWindow?.postMessage(JSON.stringify(message), ORIGIN);
const command = (frame: HTMLIFrameElement | null, func: "playVideo" | "pauseVideo" | "mute") =>
  send(frame, { event: "command", func, args: [] });

/**
 * Vídeo de fundo da capa, sempre sem som. Fica invisível até o YouTube avisar que está tocando:
 * se a reprodução for bloqueada (ou com "reduzir movimento"), aparecem as luzes de PartyLights.
 */
export function HeroVideo() {
  const wrapper = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const visible = useRef(true);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Carrega só depois da página, para não atrasar o texto e a foto.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const start = () => { timer = window.setTimeout(() => setLoad(true), 300); };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!load) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== ORIGIN || event.source !== frame.current?.contentWindow || typeof event.data !== "string") return;
      try {
        if (JSON.parse(event.data)?.info?.playerState !== 1) return;
        window.clearInterval(ping);
        setPlaying(true);
      } catch {
        // Mensagem que não é JSON: ignorar.
      }
    };
    // Pede ao player que informe o estado; repete até ele começar a tocar.
    const ping = window.setInterval(() => send(frame.current, { event: "listening", id: "hero" }), 500);
    const stop = window.setTimeout(() => window.clearInterval(ping), 15000);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(ping);
      window.clearTimeout(stop);
    };
  }, [load]);

  // Pausa quando a capa sai da tela, para poupar dados e bateria.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      command(frame.current, entry.isIntersecting ? "playVideo" : "pauseVideo");
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapper} aria-hidden className="pointer-events-none absolute inset-0 -z-30 overflow-hidden [container-type:size]">
      {load && (
        <iframe
          ref={frame}
          src={SRC}
          title="Vídeo de fundo"
          tabIndex={-1}
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => {
            send(frame.current, { event: "listening", id: "hero" });
            command(frame.current, "mute");
            command(frame.current, visible.current ? "playVideo" : "pauseVideo");
          }}
          // Dimensões 16:9 que sempre cobrem a capa inteira.
          className={`absolute left-1/2 top-1/2 h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)] max-w-none -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-1000 ${playing ? "opacity-70" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
