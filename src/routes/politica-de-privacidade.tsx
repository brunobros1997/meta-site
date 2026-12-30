import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "@/components/layout/page-layout";
import { siteConfig } from "@/config/site";
import { reopenConsent } from "@/lib/tracking";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () =>
    pageHead({
      title: "Política de privacidade | Meta Porta Pallet",
      description:
        "Quais dados o site da Meta Porta Pallet usa, para quê, e como mudar a sua escolha sobre cookies.",
      path: "/politica-de-privacidade/",
    }),
  component: PrivacyPage,
});

/** Descreve o que o site faz de fato. Ao incluir outra medição ou formulário, atualize aqui. */
function PrivacyPage() {
  const { name, cnpj, email } = siteConfig;
  return (
    <PageLayout>
      <article>
        <header className="cab">
          <div className="wrap">
            <h1>Política de privacidade</h1>
            <p className="lead">Quais dados este site usa, para quê, e o que você pode pedir.</p>
            <time dateTime="2026-12-29">Atualizada em 29 de dezembro de 2026</time>
          </div>
        </header>
        <div className="wrap corpo">
          <div className="texto politica">
            <div>
              <h2>Quem cuida dos seus dados</h2>
              <p>
                {name}
                {cnpj && `, CNPJ ${cnpj}`}. Para qualquer assunto sobre privacidade, escreva para{" "}
                <a href={`mailto:${email}`}>{email}</a>.
              </p>

              <h2>Quando você chama no WhatsApp</h2>
              <p>
                O site não tem cadastro nem formulário. Os botões abrem o WhatsApp com uma mensagem
                pronta, que você pode mudar antes de enviar. Ela leva o produto da página e as
                respostas que você marcou. Se você chegou por um anúncio, leva também o nome da
                campanha.
              </p>
              <p>
                Depois do envio, recebemos seu número, o nome do seu perfil e o que você escrever.
                Usamos isso para responder, preparar o orçamento e atender o seu pedido. O WhatsApp
                também trata esses dados, conforme a política dele.
              </p>

              <h2>Cookies e medição de anúncios</h2>
              <p>
                Usamos o Google Ads para saber quais anúncios geram contato. A ferramenta do Google
                é carregada em toda visita, mas começa sem permissão para gravar cookies.
              </p>
              <ul>
                <li>
                  <b>Se você aceitar</b>, o Google grava cookies no seu navegador para ligar o
                  clique no anúncio ao clique no WhatsApp. Esses dados também podem ser usados para
                  personalizar anúncios.
                </li>
                <li>
                  <b>Se você recusar ou não responder</b>, esses cookies não são gravados. O Google
                  ainda recebe avisos sem cookies, como a página aberta, o tipo de navegador e o
                  endereço IP da conexão.
                </li>
              </ul>
              <p>
                Veja{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites?hl=pt-BR"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  como o Google usa essas informações
                </a>
                .
              </p>
              <p>
                O site guarda no seu navegador a sua resposta ao aviso de cookies e, até você fechar
                a aba, o nome da campanha que trouxe você.
              </p>
              <button type="button" className="btn dk" onClick={reopenConsent}>
                Mudar minha escolha de cookies
              </button>

              <h2>Hospedagem</h2>
              <p>
                O site fica na Hostinger, que pode registrar dados técnicos de acesso, como endereço
                IP, data e página visitada, para manter o serviço seguro.
              </p>

              <h2>Por quanto tempo guardamos</h2>
              <p>
                As conversas ficam guardadas enquanto forem necessárias para o atendimento, o
                orçamento e a obra, e pelo prazo que a lei exigir. Alguns desses dados podem ser
                tratados fora do Brasil, porque o Google, o WhatsApp e a Hostinger têm servidores em
                outros países.
              </p>

              <h2>O que você pode pedir</h2>
              <p>
                Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para saber quais dados
                temos, corrigir, apagar ou retirar uma autorização. Basta escrever para o e-mail
                acima. Você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).
              </p>
            </div>
          </div>
        </div>
      </article>
    </PageLayout>
  );
}
