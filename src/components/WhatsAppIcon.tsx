import { siWhatsapp } from "simple-icons";

/** Logotipo do WhatsApp distribuído pelo Simple Icons (fonte indicada: recursos de marca da Meta). */
export function WhatsAppIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
      <path d={siWhatsapp.path} />
    </svg>
  );
}
