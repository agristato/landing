import posthog from "posthog-js";

// Eventos sem dados pessoais: nunca nome, empresa, e-mail ou WhatsApp.
export type CtaLocation = "nav" | "hero" | "piloto" | "final" | "barra";

export function trackCta(location: CtaLocation, channel: "whatsapp" | "form") {
  posthog.capture("cta_clicked", { location, channel });
  if (channel === "whatsapp") posthog.capture("whatsapp_clicked", { location });
}

export function trackLead(areaFaixa: string | undefined, ref: string | undefined) {
  posthog.capture("pilot_form_submitted", { area_faixa: areaFaixa ?? "nao_informada", ref: ref ?? null });
}

export function setReferrer(ref: string | undefined) {
  if (ref) posthog.register({ ref });
}
