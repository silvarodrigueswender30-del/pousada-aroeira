"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Menu,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Users,
  Wifi,
  X,
} from "lucide-react";
import {
  ACOMODACOES_DETALHES,
  AcomodacaoDetalhe,
  FAQ_GERAL_DETALHE,
} from "@/data/acomodacoes-detalhes";
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_DISPLAY } from "@/lib/site-config";

function formatDateBr(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export function AcomodacaoDetalheClient({ item }: { item: AcomodacaoDetalhe }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Estado do agendamento estilo Booking
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [hospedes, setHospedes] = useState(item.defaultHospedes);
  const [observacao, setObservacao] = useState("");

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? 0 : (i + 1) % item.fotos.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + item.fotos.length) % item.fotos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, item.fotos.length]);

  const diarias = (() => {
    if (!checkIn || !checkOut) return null;
    const d1 = new Date(`${checkIn}T12:00:00`);
    const d2 = new Date(`${checkOut}T12:00:00`);
    const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : null;
  })();

  const bookingWaMessage = (() => {
    const parts = [
      `Olá! Gostaria de consultar disponibilidade para *${item.titulo}* na Pousada Recanto da Aroeira.`,
      `• Hóspedes: ${hospedes} ${hospedes === 1 ? "pessoa" : "pessoas"}`,
    ];
    if (checkIn) parts.push(`• Check-in: ${formatDateBr(checkIn)}`);
    if (checkOut) parts.push(`• Check-out: ${formatDateBr(checkOut)}`);
    if (diarias) parts.push(`• Duração: ${diarias} ${diarias === 1 ? "diária" : "diárias"}`);
    if (observacao.trim()) parts.push(`• Observação: ${observacao.trim()}`);
    return parts.join("\n");
  })();

  const outrasOpcoes = ACOMODACOES_DETALHES.filter((a) => a.slug !== item.slug);
  const secondaryPhotos = item.fotos.slice(1, 5);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-verde)] selection:bg-[var(--color-verde)] selection:text-[var(--color-offwhite)]">
      {/* ============================================================
          HEADER EM PÍLULA FLUTUANTE (Mesmo design da home)
          ============================================================ */}
      <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-[980px] mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-3 rounded-full bg-white/95 backdrop-blur-md border border-[var(--color-border)] shadow-[var(--shadow-nav)] px-3 sm:px-4 py-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full hover:opacity-85 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)]"
              aria-label="Voltar para a página inicial da Pousada Recanto da Aroeira"
            >
              <img
                src="/brand/isologo-aroeira-verde.svg"
                alt=""
                className="w-7 h-7 object-contain"
              />
              <span className="font-display text-sm sm:text-[15px] text-[var(--color-verde)] whitespace-nowrap lg:hidden">
                Recanto da Aroeira
              </span>
            </Link>

            <nav aria-label="Navegação da acomodação" className="hidden lg:flex items-center gap-1">
              <Link
                href="/"
                className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--color-verde)] hover:bg-[var(--color-surface)] transition-colors"
              >
                Início
              </Link>
              <a
                href="#galeria-fotos"
                className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--color-verde)] hover:bg-[var(--color-surface)] transition-colors"
              >
                Fotos
              </a>
              <a
                href="#beneficios"
                className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--color-verde)] hover:bg-[var(--color-surface)] transition-colors"
              >
                Benefícios
              </a>
              <a
                href="#faq"
                className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--color-verde)] hover:bg-[var(--color-surface)] transition-colors"
              >
                Dúvidas
              </a>
              <a
                href="#localizacao"
                className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--color-verde)] hover:bg-[var(--color-surface)] transition-colors"
              >
                Localização
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={buildWhatsAppUrl(bookingWaMessage, `detalhe-header-${item.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex group items-center gap-3 min-h-[40px] pl-4 pr-1.5 py-1 rounded-full border border-[var(--color-border-strong)] bg-white text-[12px] font-medium text-[var(--color-verde)] hover:border-[var(--color-verde)] transition-colors"
              >
                <span>Reservar no WhatsApp</span>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <button
                type="button"
                aria-label={mobileMenu ? "Fechar menu" : "Abrir menu"}
                aria-expanded={mobileMenu}
                onClick={() => setMobileMenu((v) => !v)}
                className="lg:hidden w-10 h-10 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] inline-flex items-center justify-center text-[var(--color-verde)]"
              >
                {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mobileMenu && (
            <div className="lg:hidden mt-2 rounded-2xl bg-white/95 backdrop-blur-md border border-[var(--color-border)] shadow-lg p-4 flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-verde)] hover:bg-[var(--color-surface)]"
              >
                Início
              </Link>
              <a
                href="#galeria-fotos"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-verde)] hover:bg-[var(--color-surface)]"
              >
                Galeria de fotos
              </a>
              <a
                href="#agendamento"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-verde)] hover:bg-[var(--color-surface)]"
              >
                Agendar datas
              </a>
              <a
                href="#beneficios"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-verde)] hover:bg-[var(--color-surface)]"
              >
                Benefícios da pousada
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-verde)] hover:bg-[var(--color-surface)]"
              >
                Dúvidas Frequentes
              </a>
              <a
                href="#localizacao"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-verde)] hover:bg-[var(--color-surface)]"
              >
                Localização
              </a>
            </div>
          )}
        </div>
      </header>

      <main className="pt-28 sm:pt-32">
        {/* ============================================================
            CABECALHO EDITORIAL + GALERIA ESTILO BOOKING
            ============================================================ */}
        <section id="galeria-fotos" className="pb-12 sm:pb-16">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <Link
                  href="/#acomodacoes"
                  className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] hover:text-[var(--color-verde)] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Voltar para acomodações</span>
                </Link>

                <div className="inline-flex items-center gap-2 text-xs text-[var(--color-terra)]">
                  <Star className="w-3.5 h-3.5 fill-[#C59B43] text-[#C59B43]" aria-hidden="true" />
                  <span className="font-medium text-[var(--color-verde)]">5,0 no Google Maps</span>
                  <span>· Perequê-Açu, Ubatuba</span>
                </div>
              </div>

              <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] mb-2">
                {item.categoriaLabel}
              </span>
              <h1 className="font-display font-normal text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-verde)]">
                {item.titulo}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[var(--color-terra)] max-w-[60ch]">
                {item.subtitulo}
              </p>

              {/* Grade de fotos estilo Booking */}
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(0)}
                  aria-label={`Ampliar foto principal: ${item.fotos[0].alt}`}
                  className="group relative lg:col-span-7 aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#1B241D] text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-2"
                >
                  <img
                    src={item.fotos[0].src}
                    alt={item.fotos[0].alt}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                      item.fotos[0].pos ?? "object-center"
                    }`}
                  />
                </button>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
                  {secondaryPhotos.map((foto, idx) => {
                    const realIdx = idx + 1;
                    const isLast = idx === secondaryPhotos.length - 1;
                    return (
                      <button
                        key={foto.src}
                        type="button"
                        onClick={() => setLightboxIdx(realIdx)}
                        aria-label={`Ampliar foto ${realIdx + 1}: ${foto.alt}`}
                        className="group relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[120px] w-full rounded-2xl overflow-hidden bg-[#1B241D] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-2"
                      >
                        <img
                          src={foto.src}
                          alt={foto.alt}
                          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                            foto.pos ?? "object-center"
                          }`}
                        />
                        {isLast && (
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B110D]/75 backdrop-blur-md border border-[#FAF9F5]/20 px-3 py-1.5 text-[11px] font-medium text-[#FAF9F5]">
                            <Images className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Ver {item.fotos.length} fotos</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            CONTEUDO ESTILO BOOKING: DETALHES + BENEFICIOS | AGENDAMENTO STICKY
            ============================================================ */}
        <section className="py-10 sm:py-16 border-t border-[var(--color-border)]">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Coluna esquerda: Descrição, Comodidades e Benefícios */}
              <div className="lg:col-span-7 space-y-12">
                <div>
                  <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] mb-3">
                    Sobre este espaço
                  </span>
                  <h2 className="font-display font-normal text-2xl sm:text-3xl leading-[1.15] text-[var(--color-verde)]">
                    {item.destaqueResumo}
                  </h2>
                  <p className="mt-4 text-sm sm:text-[15px] leading-[1.72] text-[var(--color-terra)]">
                    {item.descricao}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-2 text-xs sm:text-[13px] font-medium text-[var(--color-verde)]">
                    <Users className="w-4 h-4 text-[var(--color-oliva-text)]" aria-hidden="true" />
                    <span>{item.capacidadeTexto}</span>
                  </div>
                </div>

                {/* O que está incluso */}
                <div className="pt-8 border-t border-[var(--color-border)]">
                  <h3 className="font-display font-normal text-2xl text-[var(--color-verde)] mb-5">
                    O que está incluído
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {item.comodidades.map((com) => (
                      <li
                        key={com}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-terra)]"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-verde)] inline-flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[2.2]" aria-hidden="true" />
                        </span>
                        <span>{com}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefícios da Pousada */}
                <div id="beneficios" className="pt-8 border-t border-[var(--color-border)]">
                  <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] mb-2">
                    Por que reservar direto
                  </span>
                  <h3 className="font-display font-normal text-2xl sm:text-[28px] text-[var(--color-verde)] mb-6">
                    Benefícios da Pousada Recanto da Aroeira
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {item.beneficiosPousada.map((ben, idx) => {
                      const icons = [Car, MapPin, ShieldCheck, Wifi];
                      const Icon = icons[idx % icons.length];
                      return (
                        <div
                          key={ben.titulo}
                          className="rounded-2xl bg-[var(--color-surface)]/65 border border-[var(--color-border)] p-5"
                        >
                          <Icon className="w-5 h-5 text-[var(--color-verde)] stroke-[1.6]" aria-hidden="true" />
                          <h4 className="mt-3 text-[15px] font-medium text-[var(--color-verde)]">
                            {ben.titulo}
                          </h4>
                          <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--color-terra)]">
                            {ben.detalhe}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Outras categorias da pousada */}
                <div className="pt-8 border-t border-[var(--color-border)]">
                  <h3 className="font-display font-normal text-2xl text-[var(--color-verde)] mb-5">
                    Conheça também na pousada
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {outrasOpcoes.map((outro) => (
                      <Link
                        key={outro.slug}
                        href={`/acomodacoes/${outro.slug}`}
                        className="group rounded-2xl overflow-hidden border border-[var(--color-border)] bg-white hover:border-[var(--color-verde)] transition-colors"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#1B241D]">
                          <img
                            src={outro.fotos[0].src}
                            alt={outro.fotos[0].alt}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3.5">
                          <p className="text-sm font-medium text-[var(--color-verde)] group-hover:underline">
                            {outro.titulo}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[var(--color-terra)] line-clamp-1">
                            {outro.capacidadeTexto}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Coluna direita: Widget Sticky de Agendamento Direto (estilo Booking) */}
              <aside id="agendamento" className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="rounded-2xl bg-white border border-[var(--color-border-strong)] shadow-[var(--shadow-card)] p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--color-oliva-text)]">
                        Agendamento Direto
                      </span>
                      <h3 className="mt-1 font-display font-normal text-2xl text-[var(--color-verde)]">
                        {item.titulo}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] px-2.5 py-1 text-xs font-medium text-[var(--color-verde)] shrink-0">
                      <Star className="w-3 h-3 fill-[#C59B43] text-[#C59B43]" aria-hidden="true" />
                      5,0
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-terra)] mb-1.5">
                          Check-in
                        </span>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full min-h-[44px] rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3 text-sm text-[var(--color-verde)] focus:outline-none focus:border-[var(--color-verde)]"
                          />
                        </div>
                      </label>

                      <label className="block">
                        <span className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-terra)] mb-1.5">
                          Check-out
                        </span>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkOut}
                            min={checkIn || undefined}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full min-h-[44px] rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3 text-sm text-[var(--color-verde)] focus:outline-none focus:border-[var(--color-verde)]"
                          />
                        </div>
                      </label>
                    </div>

                    {/* Seletor de hóspedes */}
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-terra)] mb-1.5">
                        Hóspedes
                      </span>
                      <div className="flex items-center justify-between rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 py-2">
                        <span className="text-sm font-medium text-[var(--color-verde)]">
                          {hospedes} {hospedes === 1 ? "hóspede" : "hóspedes"}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="Diminuir número de hóspedes"
                            onClick={() => setHospedes((h) => Math.max(1, h - 1))}
                            className="w-8 h-8 rounded-full border border-[var(--color-border)] bg-white text-[var(--color-verde)] inline-flex items-center justify-center hover:bg-[var(--color-surface)]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Aumentar número de hóspedes"
                            onClick={() => setHospedes((h) => Math.min(item.maxHospedes, h + 1))}
                            className="w-8 h-8 rounded-full border border-[var(--color-border)] bg-white text-[var(--color-verde)] inline-flex items-center justify-center hover:bg-[var(--color-surface)]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Observação rápida */}
                    <label className="block">
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-terra)] mb-1.5">
                        Observação (opcional)
                      </span>
                      <input
                        type="text"
                        value={observacao}
                        onChange={(e) => setObservacao(e.target.value)}
                        placeholder="Ex.: viagem em família, horário de chegada..."
                        className="w-full min-h-[44px] rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 text-sm text-[var(--color-verde)] placeholder:text-[var(--color-terra)]/60 focus:outline-none focus:border-[var(--color-verde)]"
                      />
                    </label>

                    {/* Resumo dinâmico */}
                    <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-3 text-xs text-[var(--color-terra)] flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[var(--color-verde)] shrink-0" aria-hidden="true" />
                        <span>
                          {diarias
                            ? `${diarias} ${diarias === 1 ? "diária" : "diárias"} · ${hospedes} ${
                                hospedes === 1 ? "hóspede" : "hóspedes"
                              }`
                            : `Consulta para ${hospedes} ${hospedes === 1 ? "hóspede" : "hóspedes"}`}
                        </span>
                      </span>
                      <span className="font-medium text-[var(--color-verde)]">Sem taxas</span>
                    </div>

                    <a
                      href={buildWhatsAppUrl(bookingWaMessage, `detalhe-booking-${item.slug}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full inline-flex items-center justify-between gap-3 min-h-[52px] pl-5 pr-2 py-1.5 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] text-sm font-medium transition-colors hover:bg-[var(--color-verde-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-3"
                    >
                      <span>Consultar disponibilidade no WhatsApp</span>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full bg-[var(--color-areia)] text-[var(--color-verde)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                      </span>
                    </a>

                    <p className="text-[11px] text-center text-[var(--color-terra)]">
                      Atendimento direto com os anfitriões · WhatsApp {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ============================================================
            DUVIDAS FREQUENTES (Mesmo design da home)
            ============================================================ */}
        <section id="faq" className="py-16 sm:py-24 bg-[var(--color-bg)] border-t border-[var(--color-border)]">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
                <div className="lg:col-span-7">
                  <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] mb-3">
                    Dúvidas Frequentes
                  </span>
                  <h2 className="font-display font-normal text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-verde)]">
                    Alguma dúvida?
                    <br />
                    Estamos aqui para <span className="italic font-normal">ajudar.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5 lg:pb-1">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--color-terra)] max-w-[40ch] lg:ml-auto">
                    Respostas rápidas sobre reserva direta, acomodações, estacionamento e localização no Perequê-Açu.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-6 divide-y divide-[var(--color-border)] border-b border-[var(--color-border)]">
                  {FAQ_GERAL_DETALHE.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.pergunta} className="accordion-item" data-open={isOpen ? "true" : "false"}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[60px] py-5 flex items-center justify-between gap-4 text-left"
                        >
                          <span
                            className={`text-sm sm:text-[15px] leading-snug ${
                              isOpen ? "font-semibold text-[var(--color-verde)]" : "text-[var(--color-terra)]"
                            }`}
                          >
                            {faq.pergunta}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 text-[var(--color-verde)] transition-transform duration-300 ${
                              isOpen ? "rotate-180" : "rotate-0 opacity-70"
                            }`}
                          />
                        </button>
                        <div className="accordion-body">
                          <div className="accordion-inner">
                            <p className="pb-5 pr-6 text-sm leading-[1.68] text-[var(--color-terra)]">
                              {faq.resposta}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-[5/4.4] w-full rounded-2xl overflow-hidden bg-[#1B241D]">
                  <img
                    src="/images/estadia/pousada-noite.webp"
                    alt="Pousada Recanto da Aroeira iluminada à noite no Perequê-Açu, Ubatuba - SP"
                    loading="lazy"
                    className="w-full h-full object-cover object-[52%_42%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            LOCALIZACAO + MAPA REAL (Mesmo design da home)
            ============================================================ */}
        <section id="localizacao" className="py-16 sm:py-24 bg-[var(--color-bg)] border-t border-[var(--color-border)]">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] mb-3">
                  Localização
                </span>
                <h2 className="font-display font-normal text-[clamp(2.1rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-verde)]">
                  No coração do <span className="italic font-normal">Perequê-Açu.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] text-[var(--color-terra)] leading-relaxed max-w-[42ch]">
                  Acesso prático a pé à Praia do Perequê-Açu, mercado e lojas do bairro, mantendo a tranquilidade de uma rua residencial em Ubatuba.
                </p>
                <div className="mt-7 pt-6 border-t border-[var(--color-border)] space-y-2">
                  <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[var(--color-verde)] font-medium leading-snug">
                    <MapPin className="w-4 h-4 shrink-0 mt-1 text-[var(--color-verde)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.fullAddress}</span>
                  </div>
                  <p className="text-xs text-[var(--color-terra)] pl-6">
                    Plus Code Google Maps: {SITE_CONFIG.plusCode} · Estacionamento privativo no local
                  </p>
                </div>
                <div className="mt-7">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between gap-3 min-h-[44px] pl-4 pr-1.5 py-1 rounded-full border border-[var(--color-border-strong)] bg-white text-[13px] font-medium text-[var(--color-verde)] transition-colors hover:border-[var(--color-verde)]"
                  >
                    <span>Ver rota no Google Maps</span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] h-[360px] sm:h-[440px]">
                <iframe
                  title="Mapa da Pousada Recanto da Aroeira no Perequê-Açu, Ubatuba - SP"
                  src="https://maps.google.com/maps?q=HWPR%2BC3+Ubatuba,+SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          RODAPE CINEMATOGRAFICO (Mesmo design da home)
          ============================================================ */}
      <footer id="rodape" className="relative w-full overflow-hidden bg-[#070E0A] text-[var(--color-offwhite)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/estadia/pousada-noite.webp"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-[50%_40%] opacity-50 scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070E0A]/92 via-[#070E0A]/52 to-[#070E0A]/96" />
        </div>

        <div className="relative z-10 aroeira-shell px-5 sm:px-8 md:px-14 pt-20 sm:pt-28 pb-8 sm:pb-10">
          <div className="text-center max-w-[780px] mx-auto">
            <h2
              className="font-display font-normal text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.06] tracking-[-0.025em] text-white"
              style={{ textWrap: "balance" }}
            >
              Descubra um descanso
              <br />
              que dá vontade de <span className="italic">ficar</span>
            </h2>
            <p className="mt-5 text-sm sm:text-[15px] leading-[1.68] text-[#F5F1E8]/75 max-w-[54ch] mx-auto">
              Sua próxima estadia no Perequê-Açu, em Ubatuba, com acolhimento familiar, limpeza elogiada nota 5,0 no Google e reserva direta sem intermediários.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={buildWhatsAppUrl(bookingWaMessage, `detalhe-footer-${item.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3.5 min-h-[48px] pl-6 pr-1.5 py-1 rounded-full border border-[var(--color-areia)]/75 bg-[var(--color-areia)] text-[var(--color-verde)] text-sm font-medium transition-colors hover:bg-[var(--color-areia-light)]"
              >
                <span>Planejar sua estadia</span>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                </span>
              </a>
            </div>
          </div>

          <div className="mt-16 sm:mt-24 flex flex-col md:flex-row md:items-end justify-between gap-8 text-xs sm:text-[13px] leading-relaxed text-[#F5F1E8]/80">
            <address className="not-italic space-y-0.5">
              <p className="font-medium text-white">Pousada Recanto da Aroeira</p>
              <p>Rua Praia do Puruba, 342</p>
              <p>Perequê-Açu · Ubatuba - SP, 11695-328</p>
              <p>
                WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl("Olá! Gostaria de falar com a Pousada Recanto da Aroeira.", "detalhe-footer-phone")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[var(--color-areia)] transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
            </address>

            <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#F5F1E8]/80">
              <Link href="/" className="hover:text-white transition-colors">
                Início
              </Link>
              <Link href="/#acomodacoes" className="hover:text-white transition-colors">
                Acomodações
              </Link>
              <a href="#faq" className="hover:text-white transition-colors">
                Dúvidas
              </a>
              <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Google Maps
              </a>
            </nav>
          </div>

          <div className="mt-8 sm:mt-10 overflow-hidden select-none" aria-hidden="true">
            <p className="font-sans font-semibold tracking-[-0.045em] leading-[0.84] text-white text-center text-[clamp(4.6rem,20vw,19.5rem)] -mx-2">
              Aroeira
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#F5F1E8]/55">
            <span>© {new Date().getFullYear()} Pousada Recanto da Aroeira</span>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <span>Nota 5,0 ★ no Google Maps · Perequê-Açu, Ubatuba - SP</span>
              <Link href="/politica-de-privacidade" className="hover:text-[var(--color-areia)] transition-colors">
                Privacidade
              </Link>
              <Link href="/termos-de-uso" className="hover:text-[var(--color-areia)] transition-colors">
                Termos
              </Link>
              <a
                href="https://www.offdata.digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-areia)] transition-colors"
              >
                Desenvolvido por Off Data Engenharia Web
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ============================================================
          LIGHTBOX INTERATIVO DA GALERIA DE FOTOS
          ============================================================ */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria de fotos de ${item.titulo}`}
          className="fixed inset-0 z-50 bg-[#070C09]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fechar galeria"
              onClick={() => setLightboxIdx(null)}
              className="self-end w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black">
              <img
                src={item.fotos[lightboxIdx].src}
                alt={item.fotos[lightboxIdx].alt}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                aria-label="Foto anterior"
                onClick={() =>
                  setLightboxIdx((i) => (i === null ? 0 : (i - 1 + item.fotos.length) % item.fotos.length))
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white inline-flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Próxima foto"
                onClick={() => setLightboxIdx((i) => (i === null ? 0 : (i + 1) % item.fotos.length))}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white inline-flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#F5F1E8]/85 text-center">
              {lightboxIdx + 1} / {item.fotos.length} — {item.fotos[lightboxIdx].alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
