"use client";

import { CTA_LABEL, waHref } from "@/content/site";
import { trackCta, type CtaLocation } from "@/lib/analytics";

// Mesmo rótulo nos dois caminhos. No celular abre o WhatsApp com a mensagem
// pronta; de 768 px para cima leva ao formulário. A troca é só CSS (sem
// detecção de aparelho), então os dois links existem no HTML.
export function LaudoCta({
  location,
  variant = "primary",
  id,
  className = "",
}: {
  location: CtaLocation;
  variant?: "primary" | "secondary";
  id?: string;
  className?: string;
}) {
  const wa = waHref(location);
  const cls = `btn btn--${variant} ${className}`;
  return (
    <>
      <a
        id={id ? `${id}-m` : undefined}
        href={wa ?? "#enviar"}
        className={`${cls} show-mobile`}
        onClick={() => trackCta(location, wa ? "whatsapp" : "form")}
        {...(wa ? { target: "_blank", rel: "noopener" } : {})}
      >
        {CTA_LABEL}
      </a>
      <a
        id={id}
        href="#enviar"
        className={`${cls} show-desktop`}
        onClick={() => trackCta(location, "form")}
      >
        {CTA_LABEL}
      </a>
    </>
  );
}
