"use client";
import Link from "next/link";
import type { FormEvent } from "react";
import { eventTypes, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

const field = "mt-2 block w-full min-w-0 rounded-xl border border-white/15 bg-ink px-4 py-3.5 text-base text-paper placeholder:text-paper/35 focus:border-neon focus:outline-none focus-visible:outline-2";
const label = "text-xs font-extrabold uppercase tracking-widest text-mute";

export function QuoteForm() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const date = get("data") ? get("data").split("-").reverse().join("/") : "A definir";
    const lines = [
      "Olá, Dj Gonaato! Preciso de um orçamento para um Evento!",
      "",
      `*Nome:* ${get("nome")}`,
      `*WhatsApp:* ${get("whatsapp")}`,
      `*Tipo de evento:* ${get("tipo")}`,
      `*Cidade:* ${get("cidade")}`,
      `*Data prevista:* ${date}`,
    ];
    if (get("mensagem")) lines.push(`*Mensagem:* ${get("mensagem")}`);
    const url = whatsappUrl(lines.join("\n"));
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.assign(url);
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-2xl border border-line bg-coal p-5 sm:grid-cols-2 sm:p-8">
      <label className={label}>Nome
        <input name="nome" required autoComplete="name" placeholder="Seu nome" className={field} />
      </label>
      <label className={label}>WhatsApp
        <input name="whatsapp" type="tel" required autoComplete="tel" inputMode="tel" pattern="[0-9()+\-\s]{10,20}" title="Informe o número com DDD" placeholder="(66) 90000-0000" className={field} />
      </label>
      <label className={label}>Tipo de evento
        <select name="tipo" required defaultValue="" className={field}>
          <option value="" disabled>Selecione</option>
          {eventTypes.map((t) => <option key={t.id}>{t.formValue}</option>)}
          <option>Outro</option>
        </select>
      </label>
      <label className={label}>Cidade
        <input name="cidade" required autoComplete="address-level2" list="cidades" placeholder="Ex.: Sorriso" className={field} />
        <datalist id="cidades"><option value="Sorriso" /><option value="Sinop" /><option value="Lucas do Rio Verde" /></datalist>
      </label>
      <label className={`${label} sm:col-span-2`}>Data prevista <span className="font-semibold normal-case tracking-normal">(opcional)</span>
        <input name="data" type="date" className={`${field} appearance-none`} />
      </label>
      <label className={`${label} sm:col-span-2`}>Mensagem <span className="font-semibold normal-case tracking-normal">(opcional)</span>
        <textarea name="mensagem" rows={4} maxLength={800} placeholder="Conte um pouco sobre o evento" className={field} />
      </label>
      <button type="submit" className="btn btn-primary sm:col-span-2"><WhatsAppIcon size={19} /> Enviar pelo WhatsApp</button>
      <p className="text-xs leading-relaxed text-mute sm:col-span-2">
        Ao enviar, o WhatsApp abre com a mensagem pronta. Os dados não são armazenados neste site. Veja a <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-paper">Política de privacidade</Link>.
      </p>
    </form>
  );
}
