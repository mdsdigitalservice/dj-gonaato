import { AtSign, Mail, MapPin, Phone, SquarePlay } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";
import { QuoteForm } from "./QuoteForm";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

const contacts = [
  { icon: Phone, label: "Telefone", value: site.phone, href: site.phoneHref },
  { icon: WhatsAppIcon, label: "WhatsApp", value: "Conversar agora", href: whatsappUrl() },
  { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { icon: AtSign, label: "Instagram", value: "@djgonaatooficial", href: site.instagram },
  { icon: SquarePlay, label: "YouTube", value: "@DjGonaatooficial", href: site.youtube },
  { icon: MapPin, label: "Localização", value: site.location },
];

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative overflow-hidden border-t border-line py-24 md:py-36">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_50%_at_0%_20%,#6b3cff2e,transparent_70%)]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="contato-titulo" eyebrow="Orçamento" title="Vamos conversar?" />
          <p className="mt-6 text-lg leading-relaxed text-mute">Está organizando um evento? Entre em contato e solicite um orçamento sem compromisso.</p>
          <ul className="mt-10">
            {contacts.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <Icon size={20} aria-hidden className={`shrink-0 ${Icon === WhatsAppIcon ? "text-[#25d366]" : "text-neon-soft"}`} />
                  <span><span className="block text-xs font-bold uppercase tracking-widest text-mute">{label}</span><span className="block break-all font-bold">{value}</span></span>
                </>
              );
              return (
                <li key={label} className="border-t border-line">
                  {href ? (
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 py-4 transition-colors hover:text-neon-soft">{content}</a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="lg:col-span-7"><QuoteForm /></div>
      </div>
    </section>
  );
}
