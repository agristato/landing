"use client";

import { waHref } from "@/content/site";
import { trackCta, type CtaLocation } from "@/lib/analytics";

// Botão secundário "Falar com o Diego no WhatsApp". Sem número configurado
// (NEXT_PUBLIC_WHATSAPP_NUMBER), não renderiza.
export function WhatsAppLink({ location }: { location: CtaLocation }) {
  const href = waHref(location);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="btn btn--secondary"
      onClick={() => trackCta(location, "whatsapp")}
    >
      Falar com o Diego no WhatsApp
    </a>
  );
}
