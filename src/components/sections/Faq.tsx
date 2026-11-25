import { offer } from "@/content/site";

const FAQ = [
  {
    q: "Quem assina a recomendação?",
    a: "O agrônomo responsável da sua empresa. O Agristato faz o cálculo e mostra cada passo para ele revisar e aprovar.",
  },
  {
    q: "Onde ficam os dados da fazenda?",
    a: "Em banco de dados com acesso restrito ao time. Ninguém fora do time vê seus laudos, e você pode pedir a exclusão a qualquer momento.",
  },
  {
    q: "Funciona com o meu laboratório?",
    a: "Lê CSV e XLSX. Se o seu laboratório manda outro formato, a gente converte no piloto.",
  },
  {
    q: "Quais culturas?",
    a: "27 culturas cadastradas, entre elas soja, milho, algodão, café, cana e trigo, inclusive em rotação de safra e safrinha.",
  },
  {
    q: "Serve para a minha região?",
    a: "A metodologia é a do Boletim IAC 100, publicado para o estado de São Paulo. Se a sua região usa outra referência, fale com a gente.",
  },
  {
    q: "De onde vêm os preços dos fertilizantes?",
    a: "Da CONAB. O Agristato busca os preços de insumos de cada estado e os atualiza automaticamente. Se você tem uma cotação melhor, informe o seu preço.",
  },
  {
    q: "Quanto custa?",
    a: offer.priceLine,
  },
];

export function Faq() {
  return (
    <section id="perguntas" className="section" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="grid content-start gap-5 lg:col-span-5">
          <h2 className="t-h2">Perguntas frequentes</h2>
          <p className="t-lead hide-sm">Não encontrou a sua dúvida? Escreva para a gente e respondemos junto com a análise.</p>
          <div>
            <a href="#enviar" className="btn btn--secondary">
              Falar com a gente
            </a>
          </div>
        </div>
        <div className="faq lg:col-span-6 lg:col-start-7">
          {FAQ.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>{f.q}</summary>
              <p className="t-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
