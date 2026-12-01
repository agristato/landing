import Image from "next/image";
import { diego } from "@/content/site";

// Só renderiza com o Diego confirmado (nome, anos, foto e citação aprovados).
export function QuemFez() {
  if (!diego.confirmed) return null;
  return (
    <section id="quem-fez" className="section ground-surface" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-12">
          <h2 className="t-h2">Quem fez o Agristato</h2>
        </div>
        <div className="lg:col-span-5">
          <Image
            src={diego.photo}
            alt={`${diego.name}, engenheiro agrônomo`}
            width={486}
            height={607}
            className="aspect-[4/5] w-full rounded-[var(--r-lg)] object-cover"
          />
        </div>
        <figure className="m-0 grid content-start gap-6 lg:col-span-6 lg:col-start-7">
          <blockquote className="m-0">
            <p className="t-h3" style={{ fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: 1.3, fontWeight: 400 }}>
              “{diego.quote}”
            </p>
          </blockquote>
          <figcaption className="t-body">
            <strong style={{ color: "var(--ink)" }}>{diego.name}</strong>, engenheiro agrônomo, mestre em análise
            de dados
          </figcaption>
          <p className="t-body">
            Quatro sócios: um agrônomo, dois desenvolvedores e um designer. Você fala direto com
            quem constrói.
          </p>
        </figure>
      </div>
    </section>
  );
}
