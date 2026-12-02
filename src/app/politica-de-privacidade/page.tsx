import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_DISPLAY } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de Privacidade e Cookies | Pousada Recanto da Aroeira",
  description:
    "Saiba como a Pousada Recanto da Aroeira trata dados, cookies e segurança digital em conformidade com a LGPD e as diretrizes do Google.",
  alternates: {
    canonical: "/politica-de-privacidade",
  },
};

export default function PoliticaPrivacidadePage() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-[var(--color-verde)] py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--color-oliva-text)] hover:text-[var(--color-verde)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar para a página inicial</span>
        </Link>

        <div className="mt-8 pb-8 border-b border-[var(--color-border)]">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-oliva-text)]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Transparência & LGPD</span>
          </span>
          <h1 className="mt-3 font-display font-normal text-3xl sm:text-5xl leading-[1.08] text-[var(--color-verde)]">
            Política de Privacidade e Cookies
          </h1>
          <p className="mt-3 text-sm text-[var(--color-terra)]">
            Última atualização: dezembro de 2026 · {SITE_CONFIG.brandName}
          </p>
        </div>

        <div className="mt-8 space-y-8 text-sm sm:text-[15px] leading-[1.75] text-[var(--color-terra)]">
          <section>
            <h2 className="font-display text-2xl text-[var(--color-verde)] mb-2">
              1. Coleta e uso de informações
            </h2>
            <p>
              A <strong>{SITE_CONFIG.brandName}</strong>, localizada na {SITE_CONFIG.fullAddress}, respeita a privacidade de seus visitantes e atua em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018). Este site é informativo e direciona o atendimento de reservas diretamente para o WhatsApp oficial {WHATSAPP_DISPLAY}.
            </p>
            <p className="mt-2">
              Não coletamos dados bancários, senhas ou informações sensíveis em formulários ocultos. As datas e o número de hóspedes selecionados nos seletores do site permanecem apenas no seu navegador para compor a mensagem de consulta enviada por você no WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-verde)] mb-2">
              2. Uso de Cookies
            </h2>
            <p>
              Utilizamos cookies essenciais e armazenamento local para lembrar sua preferência no aviso de cookies e garantir a exibição correta das seções, mapas e galerias de fotos. Você pode optar por aceitar todos os cookies ou manter apenas os essenciais, bem como gerenciar cookies diretamente nas configurações do seu navegador.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-verde)] mb-2">
              3. Serviços de terceiros (Google Maps e WhatsApp)
            </h2>
            <p>
              Para exibir o mapa interativo da localização e facilitar o contato direto, utilizamos recursos incorporados do Google Maps e links oficiais para o WhatsApp. Esses serviços seguem suas respectivas políticas de privacidade e segurança.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-verde)] mb-2">
              4. Segurança e contato do controlador
            </h2>
            <p>
              O site opera sob conexão criptografada HTTPS. Para dúvidas sobre privacidade, atualização ou exclusão de informações fornecidas durante o atendimento de hospedagem, entre em contato pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>

        <footer className="mt-14 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--color-terra)]">
          <Link href="/termos-de-uso" className="underline hover:text-[var(--color-verde)]">
            Ler Termos de Uso e Segurança
          </Link>
          <a
            href="https://www.offdata.digital/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--color-verde)]"
          >
            Desenvolvido por Off Data Engenharia Web
          </a>
        </footer>
      </div>
    </main>
  );
}
