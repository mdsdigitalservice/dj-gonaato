"use client";
import { useEffect, useRef, type CSSProperties } from "react";

/* Posições fixas (sem Math.random) para o HTML do servidor e do navegador serem iguais. */
const beams = [
  { x: "6%", from: -38, to: -6, time: 9, delay: -1 },
  { x: "30%", from: 22, to: -20, time: 11, delay: -5 },
  { x: "56%", from: -24, to: 24, time: 8, delay: -3 },
  { x: "78%", from: 30, to: -14, time: 12, delay: -7 },
  { x: "96%", from: 8, to: 40, time: 10, delay: -2 },
];

const bokeh = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37 + 7) % 100,
  size: 4 + ((i * 7) % 5) * 3,
  time: 9 + ((i * 5) % 8),
  delay: -((i * 13) % 17),
}));

const bars = Array.from({ length: 48 }, (_, i) => ({
  height: 30 + ((i * 29) % 70),
  delay: -(((i * 11) % 19) / 10),
  time: [0.94, 1.41, 1.88][i % 3],
}));

/** Silhuetas de público: cabeças, ombros e algumas mãos para o alto. */
function Crowd({ offset }: { offset: number }) {
  return (
    <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" className="size-full" fill="currentColor" stroke="currentColor">
      {Array.from({ length: 19 }, (_, i) => {
        const n = i + offset;
        const x = i * 68 + ((n * 23) % 30) - 20;
        const y = 120 + ((n * 41) % 48);
        const side = n % 2 ? 1 : -1;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={19} stroke="none" />
            <path d={`M${x - 40} 230 C${x - 38} ${y + 22} ${x + 38} ${y + 22} ${x + 40} 230Z`} stroke="none" />
            {n % 3 === 0 && (
              <>
                <path d={`M${x + side * 24} ${y + 42} Q${x + side * 52} ${y + 6} ${x + side * 40} ${y - 52}`} fill="none" strokeWidth={11} strokeLinecap="round" />
                <circle cx={x + side * 40} cy={y - 58} r={8} stroke="none" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Fundo decorativo de festa: luzes de palco, brilhos, público e equalizador. */
export function PartyLights() {
  const ref = useRef<HTMLDivElement>(null);

  // Pausa as animações quando a capa sai da tela, para poupar bateria.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => el.toggleAttribute("data-paused", !entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="party pointer-events-none absolute inset-0 -z-30 overflow-hidden">
      <div className="party-glow party-glow-a" />
      <div className="party-glow party-glow-b" />
      {beams.map((b) => (
        <span key={b.x} className="party-beam" style={{ left: b.x, "--from": `${b.from}deg`, "--to": `${b.to}deg`, animationDuration: `${b.time}s`, animationDelay: `${b.delay}s` } as CSSProperties} />
      ))}
      {bokeh.map((d, i) => (
        <span key={i} className="party-dot" style={{ left: `${d.left}%`, width: d.size, height: d.size, animationDuration: `${d.time}s`, animationDelay: `${d.delay}s` }} />
      ))}
      <div className="absolute inset-x-0 bottom-0 flex h-[38%] items-end gap-[3px] opacity-80">
        {bars.map((b, i) => (
          <span key={i} className={`party-bar flex-1 ${i % 2 ? "max-sm:hidden" : ""}`} style={{ height: `${b.height}%`, animationDuration: `${b.time}s`, animationDelay: `${b.delay}s` }} />
        ))}
      </div>
      <div className="party-crowd absolute -inset-x-4 bottom-[-1%] h-[32%] text-[#5b36e0] opacity-80"><Crowd offset={1} /></div>
      <div className="party-crowd party-crowd-front absolute -inset-x-4 bottom-[-4%] h-[24%] text-[#1d1059]"><Crowd offset={8} /></div>
    </div>
  );
}
