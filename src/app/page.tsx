import { ActionBar } from "@/components/ActionBar";
import { MomentsLoader } from "@/components/MomentsLoader";
import { Nav } from "@/components/Nav";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Confianca } from "@/components/sections/Confianca";
import { Dor } from "@/components/sections/Dor";
import { Faq } from "@/components/sections/Faq";
import { Fechamento } from "@/components/sections/Fechamento";
import { Hero } from "@/components/sections/Hero";
import { Piloto } from "@/components/sections/Piloto";
import { QuemFez } from "@/components/sections/QuemFez";
import { Resultados } from "@/components/sections/Resultados";

/*
 * Deal da skill design-taste-frontend (kind: software), 24/11/2026:
 *   hero    collage  (janela do produto cortada pela moldura, um cartão de resultado)
 *   momentos letters-assemble (Dor, statement) + pinned-chapters (Como funciona)
 *   ritmo   uma faixa escura (Resultados), fechamento em forest-deep
 * Telas a 1440x900: hero 1, dor 1, quem fez 1, como funciona 2, resultados 1,
 * confiança 1, piloto 1, perguntas 1, fechamento 1.
 */
export default function Home() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Dor />
        <QuemFez />
        <ComoFunciona />
        <Resultados />
        <Confianca />
        <Piloto />
        <Faq />
      </main>
      <Fechamento />
      <ActionBar />
      <MomentsLoader />
    </>
  );
}
