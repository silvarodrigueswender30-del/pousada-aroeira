"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cookie, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

const COOKIE_KEY = "aroeira_cookie_consent_v1";
const BALLOON_DISMISSED_KEY = "aroeira_wa_balloon_closed";

export function SiteTrustWidgets() {
  const [cookieChoice, setCookieChoice] = useState<"accepted" | "essential" | null>("accepted");
  const [showBalloon, setShowBalloon] = useState(false);

  useEffect(() => {
    try {
      const savedCookie = window.localStorage.getItem(COOKIE_KEY);
      if (savedCookie !== "accepted" && savedCookie !== "essential") {
        setCookieChoice(null);
      }
      const dismissed = window.sessionStorage.getItem(BALLOON_DISMISSED_KEY);
      if (!dismissed) {
        const timer = window.setTimeout(() => setShowBalloon(true), 2200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setCookieChoice(null);
    }
  }, []);

  const handleCookie = (choice: "accepted" | "essential") => {
    setCookieChoice(choice);
    try {
      window.localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // ignore storage quota errors
    }
  };

  const dismissBalloon = () => {
    setShowBalloon(false);
    try {
      window.sessionStorage.setItem(BALLOON_DISMISSED_KEY, "1");
    } catch {
      // ignore
    }
  };

  const waUrl = buildWhatsAppUrl(
    "Olá! Estou planejando minha estadia em Ubatuba e gostaria de consultar datas e tirar dúvidas sobre a Pousada Recanto da Aroeira.",
    "floating-balloon"
  );

  return (
    <>
      {/* ============================================================
          BALÃO DE CONVERSÃO + BOTÃO FLUTUANTE WHATSAPP (Desktop)
          ============================================================ */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 pointer-events-none">
        {showBalloon && (
          <div
            role="region"
            aria-label="Atendimento rápido pelo WhatsApp"
            className="pointer-events-auto w-[330px] rounded-2xl bg-[#142019] border border-[#F5F1E8]/14 shadow-[0_20px_50px_rgba(7,12,9,0.42)] p-5 text-[#F5F1E8]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#C8A464]">
                Recanto da Aroeira · Perequê-Açu
              </span>
              <button
                type="button"
                aria-label="Fechar aviso do WhatsApp"
                onClick={dismissBalloon}
                className="w-6 h-6 -mt-1 -mr-1 rounded-full text-[#F5F1E8]/60 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="mt-2 font-display text-[22px] leading-[1.15] text-white">
              Planejando sua estadia?
            </p>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#F5F1E8]/80">
              Consulte datas e tire suas dúvidas diretamente pelo WhatsApp.
            </p>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full min-h-[44px] rounded-xl bg-[#D4AE6A] hover:bg-[#DFBE80] text-[#142019] px-4 py-2.5 text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Consultar disponibilidade</span>
              <ArrowRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="pointer-events-auto flex items-center gap-2">
          {!showBalloon && (
            <button
              type="button"
              onClick={() => setShowBalloon(true)}
              className="rounded-full bg-[#142019] border border-[#F5F1E8]/16 text-[#F5F1E8] px-4 py-2.5 text-xs font-medium shadow-lg hover:bg-[#1E2F25] transition-colors cursor-pointer"
            >
              Dúvidas? Fale no WhatsApp
            </button>
          )}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chamar a Pousada Recanto da Aroeira no WhatsApp"
            className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_12px_30px_rgba(0,0,0,0.28)] inline-flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-6 h-6 fill-current" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* ============================================================
          NOTIFICAÇÃO DE COOKIES (LGPD + Diretrizes Google)
          ============================================================ */}
      {cookieChoice === null && (
        <div
          role="dialog"
          aria-label="Aviso de Cookies e Privacidade"
          className="fixed bottom-20 md:bottom-6 left-4 right-4 md:right-auto md:max-w-[440px] z-40 rounded-2xl bg-white/96 backdrop-blur-md border border-[var(--color-border-strong)] shadow-[0_18px_45px_rgba(11,17,13,0.16)] p-4 sm:p-5 text-[var(--color-verde)]"
        >
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-verde)] inline-flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-[13px] font-semibold text-[var(--color-verde)]">
                Cookies e Privacidade
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-terra)]">
                Utilizamos cookies essenciais e de preferência para melhorar sua navegação, conforme a LGPD e as diretrizes do Google.{" "}
                <Link
                  href="/politica-de-privacidade"
                  className="underline font-medium text-[var(--color-verde)] hover:opacity-80"
                >
                  Política de Privacidade
                </Link>
                .
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCookie("accepted")}
                  className="min-h-[36px] px-4 rounded-full bg-[var(--color-verde)] hover:bg-[var(--color-verde-soft)] text-[var(--color-offwhite)] text-xs font-medium transition-colors cursor-pointer"
                >
                  Aceitar todos
                </button>
                <button
                  type="button"
                  onClick={() => handleCookie("essential")}
                  className="min-h-[36px] px-3.5 rounded-full border border-[var(--color-border-strong)] bg-white hover:bg-[var(--color-surface)] text-[var(--color-verde)] text-xs font-medium transition-colors cursor-pointer"
                >
                  Apenas essenciais
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
