export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.28em] text-ember-soft">
      <span aria-hidden className="h-px w-10 bg-ember" />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="display mt-5 text-[clamp(2.25rem,6vw,4.75rem)]">{title}</h2>
    </div>
  );
}
