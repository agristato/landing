// Conteúdo e termos que dependem de decisão do time. Tudo que a página afirma
// sobre pessoas e oferta vem daqui, em um lugar só.

/** Diego: a seção "Quem fez" e a faixa do hero só aparecem com `confirmed: true`.
 *  Preencha com o que o Diego aprovar (nome, anos, foto, citação). */
export const diego: {
  confirmed: boolean;
  name: string;
  years: string;
  photo: string; // arquivo em /public, 4:5
  quote: string;
} = {
  confirmed: false,
  name: "",
  years: "",
  photo: "",
  quote: "",
};

/** Termos do piloto. CONFIRMAR com os quatro sócios antes de publicar:
 *  vagas e prazo são sugestões do plano; a frase de preço é única e se repete
 *  igual no hero, no piloto e no FAQ. */
export const offer = {
  vagas: 3,
  prazoDiasUteis: 2,
  free: "A primeira análise é por nossa conta.",
  priceLine: "A primeira análise é por nossa conta. O valor do piloto se combina depois da devolutiva.",
  responseDays: 1,
  noShare: "Seus dados não são compartilhados.",
};

/** Conferência planilha × Agristato. Preencha com dados reais e autorizados
 *  (4 a 5 talhões). Enquanto for null, a seção mostra a trilha do cálculo. */
export const conferencia: null | {
  rows: { talhao: string; planilha: number; agristato: number }[];
} = null;

export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
export const waMessage = "Oi Diego, vi o Agristato e quero enviar um laudo";

export function waHref(location: string): string | null {
  if (!whatsappNumber) return null;
  const text = encodeURIComponent(waMessage);
  return `https://wa.me/${whatsappNumber}?text=${text}&utm_source=landing&utm_content=${location}`;
}

export const CTA_LABEL = "Enviar um laudo";
