import Image from "next/image";
import type { CSSProperties } from "react";
import { LaudoCta } from "@/components/LaudoCta";
import { MapScale, MapSummary, TalhaoDataCard } from "@/components/product/MapCards";
import { TALHOES } from "@/content/talhoes";
import { diego, offer } from "@/content/site";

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
            <div className="hero-stage hero__window" data-edge-free>
              <Image
                src="/mapa-fazenda-hd.webp"
                alt="Mapa interpolado da fazenda: oito talhões sobre imagem de satélite, coloridos de vermelho a verde"
                fill
                priority
                sizes="(min-width: 1024px) 1200px, 520px"
                quality={85}
                className="hero-stage__img"
              />
              <span className="map-pin" aria-hidden>
                <i />
                <b>{TALHOES[6].id}</b>
              </span>
              <MapSummary />
              <MapScale />
              <TalhaoDataCard t={TALHOES[6]} />
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
