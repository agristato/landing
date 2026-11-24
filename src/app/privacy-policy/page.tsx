import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Agristato",
  robots: { index: true, follow: true },
};

const H2 = "text-xl font-medium text-ink mb-3";
const LIST = "list-disc space-y-1 pl-6";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen w-full bg-parchment text-ink">
      <header className="mx-auto max-w-4xl px-6 py-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
          <Image src="/logo.svg" alt="" width={40} height={40} className="h-8 w-8 md:h-10 md:w-10" />
          <span className="font-logo text-xl font-bold tracking-tight text-forest-700 md:text-2xl" translate="no">
            Agristato
          </span>
        </Link>
      </header>

      <main id="conteudo" className="px-6 pb-16">
        <div className="mx-auto max-w-4xl rounded-2xl border border-line bg-white p-6 md:p-10 lg:p-12">
          <p className="text-[13px] font-medium text-muted">Legal</p>
          <h1 className="mt-2 mb-6 text-3xl md:text-4xl">Política de Privacidade</h1>

          <div className="space-y-6 text-ink-2">
            <p className="num text-sm text-muted">Última atualização: 24/11/2026</p>

            <section>
              <h2 className={H2}>1. Informações gerais</h2>
              <p>
                A Agristato (&quot;nós&quot;) respeita a sua privacidade e protege seus dados
                pessoais de acordo com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).
                Esta política descreve o que coletamos neste site, para que usamos e quais são os
                seus direitos.
              </p>
            </section>

            <section>
              <h2 className={H2}>2. Dados coletados</h2>
              <ul className={LIST}>
                <li>
                  <strong>Dados de contato:</strong> nome, empresa, WhatsApp e, se você informar,
                  cargo e faixa de área planejada por safra, enviados pelo formulário de piloto.
                </li>
                <li>
                  <strong>Laudos e arquivos de talhões:</strong> se você nos enviar um laudo de
                  análise de solo ou um mapa de talhões (por WhatsApp ou e-mail), tratamos o
                  conteúdo apenas para gerar a análise que você pediu. Você pode enviá-lo sem o
                  seu nome ou o da fazenda.
                </li>
                <li>
                  <strong>Inscrições anteriores:</strong> e-mail e respostas do questionário de
                  quem entrou na lista de espera antes desta versão do site.
                </li>
                <li>
                  <strong>Dados de uso e técnicos:</strong> páginas visitadas, cliques nos botões
                  de contato, tipo de navegador e endereço IP, coletados por ferramenta de análise
                  (PostHog). Os campos do formulário são mascarados nas gravações de sessão.
                </li>
                <li>
                  <strong>Origem do link:</strong> o parâmetro <span className="num">ref</span> da
                  URL, quando existir, para sabermos qual indicação trouxe você.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={H2}>3. Finalidade do tratamento</h2>
              <ul className={LIST}>
                <li>Entrar em contato pelo WhatsApp para combinar o envio e a devolução do laudo</li>
                <li>Gerar e devolver a análise de calagem e adubação que você pediu</li>
                <li>Acompanhar o piloto e melhorar o produto</li>
                <li>Entender se o site cumpre o que promete, sem identificar você nos relatórios</li>
                <li>Cumprir obrigações legais e garantir a segurança do site</li>
              </ul>
            </section>

            <section>
              <h2 className={H2}>4. Base legal</h2>
              <p>
                Consentimento (Art. 7º, I da LGPD), que você dá ao enviar o formulário ou o laudo;
                execução de procedimentos preliminares a um contrato, a pedido do titular (Art. 7º,
                V); e legítimo interesse para medir e melhorar o site (Art. 7º, IX).
              </p>
            </section>

            <section>
              <h2 className={H2}>5. Compartilhamento</h2>
              <p className="mb-2">Não vendemos, alugamos ou comercializamos seus dados. Compartilhamos apenas:</p>
              <ul className={LIST}>
                <li>Com prestadores essenciais (hospedagem, banco de dados, análise de uso e envio de e-mail de aviso)</li>
                <li>Para cumprir obrigação legal</li>
                <li>Com o seu consentimento expresso</li>
              </ul>
            </section>

            <section>
              <h2 className={H2}>6. Segurança</h2>
              <p>
                O banco de dados aceita leitura e escrita apenas pelo servidor do site, com acesso
                restrito ao time. Laudos recebidos são usados somente por quem trabalha na sua
                análise.
              </p>
            </section>

            <section>
              <h2 className={H2}>7. Retenção</h2>
              <p>
                Mantemos os dados pelo tempo necessário às finalidades acima e aos prazos legais.
                Você pode pedir a exclusão a qualquer momento pelos contatos abaixo.
              </p>
            </section>

            <section>
              <h2 className={H2}>8. Seus direitos</h2>
              <ul className={LIST}>
                <li>Confirmação da existência de tratamento e acesso aos dados</li>
                <li>Correção de dados incompletos, inexatos ou desatualizados</li>
                <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
                <li>Portabilidade dos dados</li>
                <li>Eliminação dos dados tratados com consentimento e revogação do consentimento</li>
              </ul>
            </section>

            <section>
              <h2 className={H2}>9. Cookies e ferramentas de análise</h2>
              <p>
                Usamos cookies e tecnologias similares para medir o uso do site. Você pode
                gerenciá-los nas configurações do navegador.
              </p>
            </section>

            <section>
              <h2 className={H2}>10. Alterações</h2>
              <p>
                Esta política pode ser atualizada. A data da última atualização fica no topo desta
                página.
              </p>
            </section>

            <section>
              <h2 className={H2}>11. Contato</h2>
              <ul className="space-y-1">
                <li>
                  <strong>E-mail:</strong> privacidade@agristato.com
                </li>
                <li>
                  <strong>Encarregado de Dados (DPO):</strong> dpo@agristato.com
                </li>
              </ul>
            </section>

            <section>
              <h2 className={H2}>12. Autoridade Nacional de Proteção de Dados (ANPD)</h2>
              <p>
                Se não resolvermos sua questão, você pode procurar a ANPD:{" "}
                <a href="https://www.gov.br/anpd" className="text-forest-700 underline">
                  gov.br/anpd
                </a>
              </p>
            </section>
          </div>

          <Link href="/" className="link-arrow mt-8">
            <span aria-hidden>←</span> Voltar ao início
          </Link>
        </div>
      </main>
    </div>
  );
}
