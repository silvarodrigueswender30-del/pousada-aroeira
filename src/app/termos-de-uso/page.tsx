import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_DISPLAY } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Termos de Uso e Segurança | Pousada Recanto da Aroeira",
  description:
    "Termos de uso, segurança de navegação e regras de consulta e reserva direta na Pousada Recanto da Aroeira em Ubatuba - SP.",
  alternates: {
    canonical: "/termos-de-uso",
  },
};

export default function TermosUsoPage() {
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
            <span>Segurança & Transparência</span>
          </span>
          <h1 className="mt-3 font-display font-normal text-3xl sm:text-5xl leading-[1.08] text-[var(--color-verde)]">
            Termos de Uso e Segurança
          </h1>
          <p className="mt-3 text-sm text-[var(--color-terra)]">
            Última atualização: dezembro de 2026 · {SITE_CONFIG.brandName}
          </p>
        </div>

        <div className="mt-8 space-y-8 text-sm sm:text-[15px] leading-[1.75] text-[var(--color-terra)]">
          <section>
            <h2 className="font-display text-2xl text-[var(--color-verde)] mb-2">
              1. Canal oficial e segurança contra fraudes
            </h2>
            <p>
              Para sua segurança, todas as consultas de disponibilidade, orçamentos e confirmações de reserva direta da <strong>{SITE_CONFIG.brandName}</strong> são realizadas exclusivamente pelo nosso WhatsApp oficial <strong>{WHATSAPP_DISPLAY}</strong> e confirmadas no endereço {SITE_CONFIG.fullAddress}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-verde)] mb-2">
              2. Disponibilidade, tarifas e condições da estadia
            </h2>
            <p>
              As informações sobre suítes, apartamento para até 10 pessoas, estacionamento privativo e comodidades refletem a estrutura da pousada. Valores, disponibilidade de datas, horários de check-in/check-out e eventual política para pets são confirmados diretamente no atendimento pelo WhatsApp antes do fechamento da reserva.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-verde)] mb-2">
              3. Propriedade intelectual e uso do site
            </h2>
            <p>
              As fotografias, logomarca e textos deste site pertencem à {SITE_CONFIG.brandName} ou são utilizados com autorização, sendo vedada a reprodução comercial não autorizada.
            </p>
          </section>
        </div>

        <footer className="mt-14 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--color-terra)]">
          <Link href="/politica-de-privacidade" className="underline hover:text-[var(--color-verde)]">
            Ler Política de Privacidade e Cookies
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
