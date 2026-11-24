import Image from "next/image";
import Link from "next/link";
import { PilotForm } from "@/components/PilotForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { offer } from "@/content/site";

// footer.closing: duas linhas. Linha 1, o fechamento com o formulário;
// linha 2, links e legal.
export function Fechamento() {
  return (
    <footer id="contato" className="section ground-deep site-footer has-furrow-flip" style={{ "--h": 1, "--padt": "96px" } as React.CSSProperties}>
      <div className="wrap grid gap-10">
        <div id="enviar" className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6" style={{ scrollMarginTop: "var(--nav)" }}>
          <div className="grid content-start gap-5 lg:col-span-5">
            <h2 className="t-h2">
              <span className="block">Mande um laudo.</span>
              <span className="block">A gente devolve a análise.</span>
            </h2>
            <p className="t-lead" style={{ color: "#d5e2d9" }}>
              O Diego vai te chamar no WhatsApp em até {offer.responseDays} dia útil para combinar o envio do
              laudo. {offer.free}
            </p>
            <div>
              <WhatsAppLink location="final" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <PilotForm />
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-12 md:gap-x-6" style={{ borderTop: "1px solid var(--line)", paddingTop: 24 }}>
          <div className="grid content-start gap-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <Image src="/logo-white.svg" alt="" width={32} height={32} className="h-8 w-8" />
              <span className="font-logo text-lg font-bold tracking-tight text-white" translate="no">Agristato</span>
            </div>
            <p className="t-small" style={{ color: "#a9c0b0", maxWidth: "36ch" }}>
              Recomendação de calagem e adubação por talhão, com fórmulas citadas e não caixas-pretas.
            </p>
            <p className="t-small" style={{ color: "#a9c0b0" }}>Da amostra ao talhão, em uma dose só.</p>
          </div>
          <div className="grid content-start gap-2 md:col-span-6 md:col-start-7">
            <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6">
              <a href="#como-funciona">Como funciona</a>
              <a href="#piloto">Piloto</a>
              <a href="#perguntas">Perguntas</a>
              <Link href="/privacy-policy">Política de Privacidade</Link>
            </nav>
            <p className="t-small" style={{ color: "#a9c0b0" }}>© 2026 Agristato. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
