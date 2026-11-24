import Image from "next/image";
import type { CSSProperties } from "react";
import { LaudoCta } from "@/components/LaudoCta";
import { ResultStrip } from "@/components/product/Product";
import { TALHOES, AREA_TOTAL } from "@/content/talhoes";
import { diego, offer } from "@/content/site";
import { formatNumber } from "@/lib/format";

export function Hero() {
  return (
    <section id="topo" className="section has-furrow" style={{ "--h": 1, "--padb": "40px" } as CSSProperties}>
            <div className="wrap">
        <div className="hero-text grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div data-enter className="grid content-start gap-6 lg:col-span-5">
          <p className="eyebrow w-fit">Para consultorias e empresas que planejam a safra</p>
          <h1 className="t-h1-hero">Calagem e adubação por talhão, pelo Boletim IAC&nbsp;100</h1>
          <p className="t-lead">
            Importe o laudo e o mapa da fazenda e receba a dose de calcário e de adubo de cada
            talhão, com cada termo da fórmula à vista.
          </p>
          <div className="flex flex-wrap gap-3">
            <LaudoCta location="hero" id="hero-cta" />
            <a href="#como-funciona" className="btn btn--secondary">
              Ver como funciona
            </a>
          </div>
          <p className="t-small">
            {offer.free} {offer.noShare}
          </p>
          {diego.confirmed && (
            <div className="flex items-center gap-3" style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>
              <Image src={diego.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
              <p className="t-small" style={{ color: "var(--ink-2)" }}>
                Criado por {diego.name}, engenheiro agrônomo, que fez esse cálculo à mão por {diego.years}.
              </p>
            </div>
          )}
        </div>

        <div data-enter-art className="lg:col-span-6 lg:col-start-7">
          <div className="hero-art">
            <div className="hero-window hero__window frame-app" data-edge-free>
              <div className="frame-app__bar">
                <span>Mapa da fazenda · safra 26/27</span>
                <span className="num">
                  {TALHOES.length} talhões · {formatNumber(AREA_TOTAL, 1)} ha
                </span>
              </div>
              <div className="hero-window-body">
                <Image
                  src="/app-mapa-talhoes.webp"
                  alt="Mapa da fazenda no Agristato: oito talhões sobre imagem de satélite, coloridos pelo teor de cálcio do laudo"
                  width={1444}
                  height={1235}
                  sizes="(min-width: 1024px) 600px, 92vw"
                  priority
                  className="block h-auto w-full"
                />
              </div>
              <ResultStrip t={TALHOES[6]} />
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
