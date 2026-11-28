import { AtSign, SquarePlay } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { nav, site, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const social = [
    { icon: WhatsAppIcon, label: "WhatsApp", href: whatsappUrl() },
    { icon: AtSign, label: "Instagram", href: site.instagram },
    { icon: SquarePlay, label: "YouTube", href: site.youtube },
  ];
  return (
    <footer className="relative isolate overflow-hidden border-t border-line pb-28 pt-20">
      <Image src="/images/rodape.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      <div className="container-x grid gap-12 md:grid-cols-3">
        <div>
          <Image src="/images/logo.webp" alt="DJ Gonaato" width={900} height={330} className="h-16 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/70">{site.area}</p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="grid gap-3 text-sm font-semibold">
            {nav.map((item) => <li key={item.href}><Link href={item.href} className="hover:text-neon-soft">{item.label}</Link></li>)}
            <li><Link href="/politica-de-privacidade" className="hover:text-neon-soft">Política de privacidade</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <ul className="flex gap-3">
            {social.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-12 place-items-center rounded-full border border-white/25 hover:border-neon hover:text-neon-soft"><Icon size={19} /></a>
              </li>
            ))}
          </ul>
          <p className="mt-6"><a href={site.phoneHref} className="hover:text-neon-soft">{site.phone}</a></p>
          <p className="mt-2"><a href={`mailto:${site.email}`} className="hover:text-neon-soft">{site.email}</a></p>
          <p className="mt-2 text-mute">{site.location}</p>
        </div>
      </div>
      <p className="container-x mt-16 text-xs text-mute">Dj Gonaato – Copyright © {new Date().getFullYear()} Todos os direitos reservados</p>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Falar com o DJ Gonaato no WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/50 transition-transform hover:scale-105">
      <WhatsAppIcon size={30} />
    </a>
  );
}
