import type { ReactNode } from "react";

const inline = (text: string): ReactNode[] =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-paper">{part}</strong> : part));

/** Renderiza o subconjunto de Markdown usado nos conteúdos migrados, sem HTML bruto. */
export function Prose({ source }: { source: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    const items = list;
    list = [];
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="my-5 list-disc space-y-2 pl-6 marker:text-ember">
        {items.map((item, i) => <li key={i}>{inline(item)}</li>)}
      </ul>,
    );
  };
  for (const line of source.trim().split("\n")) {
    if (line.startsWith("- ")) { list.push(line.slice(2)); continue; }
    flush();
    blocks.push(
      line.startsWith("## ")
        ? <h2 key={blocks.length} className="display mb-5 mt-14 text-2xl !leading-tight text-paper md:text-3xl">{line.slice(3)}</h2>
        : <p key={blocks.length} className="my-4">{inline(line)}</p>,
    );
  }
  flush();
  return <div className="text-[1.0625rem] leading-[1.8] text-paper/75 md:text-lg">{blocks}</div>;
}
