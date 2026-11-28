import { blogEnabled } from "./features";

const WHATSAPP_NUMBER = "5566992117403";

export function whatsappUrl(text = "Olá, Dj Gonaato! Preciso de um orçamento para um Evento!") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Usa o domínio de produção do projeto na Vercel (inclui o domínio próprio quando for conectado). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "DJ Gonaato",
  title: "DJ em Sorriso MT para Festas, Casamentos e Eventos",
  description:
    "Transforme seu evento em uma experiência inesquecível com uma seleção musical personalizada, equipamentos de alta qualidade e muita energia do início ao fim.",
  area: "Atendendo Sorriso, Sinop, Lucas e Todo o MT",
  cities: ["Sorriso", "Sinop", "Lucas do Rio Verde"],
  location: "Sorriso - MT",
  phone: "(66) 9 9211-7403",
  phoneHref: "tel:+5566992117403",
  email: "gonaato@gmail.com",
  instagram: "https://www.instagram.com/djgonaatooficial/",
  youtube: "https://www.youtube.com/@DjGonaatooficial",
  youtubeVideoId: "72y3KW4qsrA",
  /** Fundo visual da capa (canal MoodLoop Visuals), sem som. */
  heroVideoId: "diQqOVLWi2c",
};

export const nav = [
  { href: "/#sobre", label: "Sobre mim" },
  { href: "/#galeria", label: "Galeria" },
  { href: "/#eventos", label: "Tipos de festas" },
  { href: "/#musicas", label: "Músicas" },
  ...(blogEnabled ? [{ href: "/blog", label: "Blog" }] : []),
  { href: "/#contato", label: "Contato" },
];

export const eventTypes = [
  {
    id: "casamentos",
    title: "Casamentos",
    short: "Casamentos",
    formValue: "Casamento",
    description:
      "Uma seleção musical elegante para tornar um dos dias mais importantes da sua vida ainda mais especial.",
    image: "/images/evento-casamentos.webp",
    alt: "Noivos se beijando, a noiva com um buquê de flores brancas",
  },
  {
    id: "aniversarios",
    title: "Aniversários",
    short: "Aniversários",
    formValue: "Aniversário",
    description: "Do infantil ao adulto, criamos um repertório personalizado para cada comemoração.",
    image: "/images/evento-aniversarios.webp",
    alt: "Convidados dançando em uma festa",
  },
  {
    id: "corporativo",
    title: "Eventos Corporativos",
    short: "Corporativo",
    formValue: "Evento Corporativo",
    description: "Música ambiente, confraternizações empresariais e eventos de networking.",
    image: "/images/evento-corporativo.webp",
    alt: "Público reunido em um evento corporativo",
  },
  {
    id: "particulares",
    title: "Festas Particulares",
    short: "Festas Particulares",
    formValue: "Festa Particular",
    description: "Chácaras, clubes, condomínios, bares e eventos exclusivos.",
    image: "/images/evento-particulares.webp",
    alt: "DJ tocando para uma pista cheia",
  },
];

export const gallery = [
  { src: "/images/pista-iluminada.webp", alt: "DJ Gonaato comandando a pista iluminada", caption: "No comando da pista", span: "col-span-2 row-span-2" },
  { src: "/images/festa-tropical.webp", alt: "DJ Gonaato tocando em uma festa tropical à noite", caption: "Festa tropical", span: "" },
  { src: "/images/casamento-recepcao.webp", alt: "DJ Gonaato em uma recepção de casamento iluminada", caption: "Recepção de casamento", span: "" },
  { src: "/images/bastidores-1.webp", alt: "DJ Gonaato posando com a controladora", caption: "Bastidores", span: "" },
  { src: "/images/bastidores-2.webp", alt: "Retrato do DJ Gonaato em estúdio", caption: "Retrato", span: "" },
];

/** Avaliações do Google exibidas no site original (widget Trustindex), texto sem alterações. */
export const reviews = [
  {
    author: "Margarete Signori",
    text: "Contratei o Dj Gonaato para meu aniversário de 40 anos e realmente ele seguiu as recomendações de usar músicas que eu gostava . Misturando músicas dos anos 80,90,2000 e músicas novas também. Adorei 👏🏻👏🏻👏🏻",
  },
  {
    author: "Nedison",
    text: "Se você procura um DJ em Sorriso-MT, pode contratar o DJ Gonaato sem medo. Muito comprometido, organizado e com uma ótima seleção musical. Desde os clássicos dos anos 80, 90 e 2000 até músicas atuais, deixando o evento muito animado.",
  },
  {
    author: "Top Negócio Online - Ganhar Dinheiro Online",
    text: "Muito profissional, pontual e soube ler a pista como poucos. O repertório agradou todas as idades e manteve a animação do início ao fim. Recomendo!",
  },
];
