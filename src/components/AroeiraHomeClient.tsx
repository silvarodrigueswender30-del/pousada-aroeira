"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Calendar,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Home,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Users,
  Wifi,
  X,
} from "lucide-react";
import {
  ACOMODACOES,
  COMODIDADES_MATRIZ,
  DEPOIMENTOS_REAIS,
} from "@/data/acomodacoes";
import { MEDIA_SLOTS } from "@/data/media";
import {
  buildWhatsAppUrl,
  SITE_CONFIG,
  WHATSAPP_DISPLAY,
} from "@/lib/site-config";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { WhatsAppButton } from "./WhatsAppButton";
import { ReviewModeToggle } from "./ReviewModeToggle";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Pousada familiar no Perequê-Açu em Ubatuba, com limpeza nota 5,0 no Google, estacionamento privativo e acesso fácil à praia, mercado e lojas.".split(
    " "
  );

const MARQUEE_LUGARES = [
  "Praia do Perequê-Açu",
  "Praia de Itamambuca",
  "Praia do Félix",
  "Praia do Prumirim",
  "Centro de Ubatuba",
  "Projeto Tamar",
  "Orla do Itaguá",
  "Passeios de Barco",
];

const AVALIACOES_REAIS = [
  {
    id: "nubia-santos",
    destaque: "Acolhimento familiar e ambiente super limpo!",
    texto:
      "“O Pedro e a esposa são maravilhosos, atenciosos. Lugar super limpo e acolhedor, próximo de mercado, lojas e praia.”",
    autor: "Nubia Santos",
    iniciais: "NS",
    nota: "5,0 de 5 · Google Maps",
  },
  {
    id: "silmara-monteiro",
    destaque: "Organização, educação e cuidado em cada detalhe.",
    texto:
      "Avaliação 5 estrelas no Google Maps destacando o dono educado e organizado, a limpeza elogiada dos espaços e a facilidade de estar perto de mercado, lojas e da Praia do Perequê-Açu.",
    autor: "Silmara Monteiro",
    iniciais: "SM",
    nota: "5,0 de 5 · Google Maps",
  },
  {
    id: "google-maps-5",
    destaque: "Nota máxima 5,0 em todas as avaliações no Google.",
    texto:
      "100% das avaliações públicas da Pousada Recanto da Aroeira no Google Maps são 5 estrelas — reforçando o atendimento familiar, a limpeza impecável e a localização prática em Ubatuba.",
    autor: "Google Maps Verificado",
    iniciais: "5★",
    nota: "5,0 de 5 · Perequê-Açu, Ubatuba",
  },
];

const FAQ_ITENS = [
  {
    pergunta: "Como funciona a reserva direta na Pousada Recanto da Aroeira?",
    resposta:
      "Você fala direto com a equipe da pousada pelo WhatsApp (12) 99159-7060, informa as datas desejadas e o número de hóspedes e recebe o orçamento na hora — sem taxas de plataformas intermediárias.",
  },
  {
    pergunta: "Quais tipos de acomodação a pousada oferece?",
    resposta:
      "Temos opções para diferentes perfis de viagem em Ubatuba: Suíte Casal (para 2 pessoas), Suíte para até 4 pessoas e Apartamento espaçoso para grupos ou famílias de até 10 hóspedes.",
  },
  {
    pergunta: "A pousada possui estacionamento privativo e Wi-Fi gratuito?",
    resposta:
      "Sim. Oferecemos estacionamento privativo no próprio endereço e Wi-Fi gratuito, além de TV, frigobar, ventilador e pátio externo organizado para descansar depois da praia.",
  },
  {
    pergunta: "Onde a pousada fica localizada em Ubatuba?",
    resposta:
      "Estamos na Rua Praia do Puruba, 342, no bairro Perequê-Açu, em Ubatuba - SP (CEP 11695-328) — em rua tranquila perto da Praia do Perequê-Açu, mercado e lojas do bairro.",
  },
  {
    pergunta: "Como funcionam os horários de check-in, check-out e pets?",
    resposta:
      "Os horários de chegada e saída, a política para pets e detalhes específicos de cada unidade são combinados diretamente no WhatsApp antes da confirmação da sua reserva.",
  },
  {
    pergunta: "Como posso tirar outras dúvidas ou falar com o atendimento?",
    resposta:
      "É só chamar pelo WhatsApp (12) 99159-7060 ou clicar em qualquer botão de reserva do site. O atendimento é familiar, próximo e direto com quem cuida da pousada.",
  },
];

const ATRATIVOS_REGIAO = [
  {
    id: "pereque-acu",
    titulo: "Praia do Perequê-Açu",
    descricao:
      "Mar calmo, faixa extensa de areia e quiosques à beira-mar no próprio bairro da pousada — ideal para caminhar cedo, ir com crianças e curtir o fim de tarde sem tirar o carro.",
    images: [
      {
        src: "/images/atrativos/pereque-acu.webp",
        pos: "object-[55%_55%]",
        alt: "Águas claras e coqueiros na Praia do Perequê-Açu em Ubatuba",
        label: "Perequê-Açu",
      },
    ],
  },
  {
    id: "litoral-norte",
    titulo: "Praias do Litoral Norte",
    descricao:
      "Saída prática pela rodovia rumo às praias mais preservadas de Ubatuba, como Vermelha do Norte, Itamambuca, Félix, Prumirim e Puruba.",
    images: [
      {
        src: "/images/atrativos/itamambuca.webp",
        pos: "object-[50%_50%]",
        alt: "Encontro do rio com o mar na Praia de Itamambuca, Litoral Norte de Ubatuba",
        label: "Itamambuca",
      },
      {
        src: "/images/atrativos/praia-do-felix.webp",
        pos: "object-[52%_52%]",
        alt: "Areia clara e mar esverdeado na Praia do Félix em Ubatuba",
        label: "Praia do Félix",
      },
      {
        src: "/images/atrativos/vermelha-do-norte.webp",
        pos: "object-[55%_50%]",
        alt: "Ondas ao entardecer na Praia Vermelha do Norte em Ubatuba",
        label: "Vermelha do Norte",
      },
    ],
  },
  {
    id: "centro-passeios",
    titulo: "Centro & Passeios",
    descricao:
      "Acesso rápido ao centro de Ubatuba, ao Projeto Tamar, ao Aquário de Ubatuba, aos restaurantes da orla do Itaguá e aos passeios de barco pela costa.",
    images: [
      {
        src: "/images/atrativos/aquario.webp",
        pos: "object-[50%_50%]",
        alt: "Fachada do Aquário de Ubatuba no bairro Itaguá",
        label: "Aquário de Ubatuba",
      },
      {
        src: "/images/atrativos/restaurantes.webp",
        pos: "object-[55%_48%]",
        alt: "Restaurantes e gastronomia de Ubatuba ao entardecer",
        label: "Restaurantes",
      },
    ],
  },
];

const ESTADIA_SHOWCASE = [
  {
    id: "reserva-direta",
    tituloItalico: "Reserva",
    tituloNormal: "Direta",
    subtitulo: "Atendimento familiar · Sem intermediários",
    descricaoSeo:
      "Reserve sua pousada no Perequê-Açu, em Ubatuba, falando direto com os anfitriões pelo WhatsApp — com orçamento transparente e resposta ágil desde o primeiro contato.",
    image: "/images/estadia/pousada.webp",
    imagePos: "object-[52%_48%]",
    imageAlt: "Fachada e área gourmet iluminadas ao entardecer na Pousada Recanto da Aroeira no Perequê-Açu, Ubatuba - SP",
    ctaLabel: "Consultar datas",
    waSource: "estadia-reserva-direta",
    waMessage:
      "Olá! Gostaria de consultar disponibilidade e valores diretamente com a Pousada Recanto da Aroeira em Ubatuba.",
    destaques: [
      {
        icon: "message" as const,
        texto: "Orçamento direto no WhatsApp: informe datas e hóspedes sem taxas de plataformas.",
      },
      {
        icon: "shield" as const,
        texto: "Nota máxima 5,0 no Google Maps com elogios reais à limpeza e ao acolhimento familiar.",
      },
      {
        icon: "users" as const,
        texto: "Suíte casal, suíte para até 4 pessoas e apartamento para até 10 hóspedes em Ubatuba.",
      },
    ],
  },
  {
    id: "estrutura-conforto",
    tituloItalico: "Estrutura",
    tituloNormal: "& Conforto",
    subtitulo: "Comodidades reais inclusas na estadia",
    descricaoSeo:
      "Hospedagem simples, limpa e bem cuidada no bairro Perequê-Açu, com estacionamento privativo no local e pátio externo para descansar depois da praia.",
    image: "/images/hero/hero-1600.webp",
    imagePos: "object-[60%_48%]",
    imageAlt: "Área externa e pátio organizado da Pousada Recanto da Aroeira em Ubatuba",
    ctaLabel: "Tirar dúvidas",
    waSource: "estadia-estrutura",
    waMessage:
      "Olá! Gostaria de saber detalhes sobre a estrutura e comodidades das acomodações da Pousada Recanto da Aroeira.",
    destaques: [
      {
        icon: "wifi" as const,
        texto: "Wi-Fi gratuito, TV na parede, frigobar e ventilador nas acomodações da pousada.",
      },
      {
        icon: "car" as const,
        texto: "Estacionamento privativo no próprio endereço para praticidade e tranquilidade.",
      },
      {
        icon: "sparkles" as const,
        texto: "Limpeza e organização elogiadas por hóspedes em todas as avaliações do Google.",
      },
    ],
  },
  {
    id: "chegada-localizacao",
    tituloItalico: "Chegada",
    tituloNormal: "& Localização",
    subtitulo: "Rua Praia do Puruba, 342 · Perequê-Açu",
    descricaoSeo:
      "Localizada em rua tranquila do Perequê-Açu, em Ubatuba - SP, com fácil acesso a pé à praia, mercado, padaria e lojas do bairro.",
    image: "/images/hero/hero-mobile-1080.webp",
    imagePos: "object-[46%_55%]",
    imageAlt: "Entrada e vegetação tropical da Pousada Recanto da Aroeira no Perequê-Açu, Ubatuba",
    ctaLabel: "Como chegar",
    waSource: "estadia-localizacao",
    waMessage:
      "Olá! Gostaria de combinar horários de chegada e confirmar detalhes da localização da Pousada Recanto da Aroeira.",
    destaques: [
      {
        icon: "map" as const,
        texto: "Rua Praia do Puruba, 342 — Bairro Perequê-Açu, Ubatuba - SP (CEP 11695-328).",
      },
      {
        icon: "store" as const,
        texto: "Proximidade de mercado, lojas do bairro e da Praia do Perequê-Açu no dia a dia.",
      },
      {
        icon: "clock" as const,
        texto: "Horários de check-in, check-out e políticas sob consulta combinados direto no WhatsApp.",
      },
    ],
  },
];

const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#acomodacoes", label: "Acomodações" },
  { href: "#estadia", label: "Estadia" },
  { href: "#atrativos", label: "Atrativos" },
  { href: "#galeria", label: "Avaliações" },
  { href: "#localizacao", label: "Localização" },
];

export function AroeiraHomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const heroMenuBtnRef = useRef<HTMLButtonElement>(null);
  const fullscreenMenuRef = useRef<HTMLDivElement>(null);

  const [showPreloader, setShowPreloader] = useState(true);
  const [heroVideoSrc, setHeroVideoSrc] = useState<string | null>(null);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const [navState, setNavState] = useState<"hero" | "default">("hero");
  const [activeNavHref, setActiveNavHref] = useState("#inicio");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [fullscreenMenu, setFullscreenMenu] = useState(false);
  const [openStep, setOpenStep] = useState(0);
  const [activeAtrativo, setActiveAtrativo] = useState(0);
  const [atrativoPhotoTick, setAtrativoPhotoTick] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Quick WhatsApp selector state (S6)
  const [waCat, setWaCat] = useState(ACOMODACOES[0].nome);
  const [waDates, setWaDates] = useState("");

  // Barra de agendamento glassmorphism (Paridade VIDEO-SESSAO.mp4, acima de A Pousada)
  const [barTab, setBarTab] = useState<"todas" | "suites" | "apartamento">("todas");
  const [barAcom, setBarAcom] = useState(ACOMODACOES[0].nome);
  const [barPeriodo, setBarPeriodo] = useState("Fim de semana");
  const [barHospedes, setBarHospedes] = useState(2);
  const [barDiarias, setBarDiarias] = useState(2);

  // Scroll-spy para mover a pílula verde escura na navbar conforme a seção visível
  useEffect(() => {
    let rafId = 0;
    const updateActiveSection = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.35;
      let current = "#inicio";
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = link.href;
        }
      }
      setActiveNavHref(current);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveSection);
    };
    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Troca automática suave das avaliações (pausa ao passar o mouse ou focar, respeita reduced-motion)
  useEffect(() => {
    if (testimonialPaused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideDir("next");
      setSlideIdx((i) => (i + 1) % AVALIACOES_REAIS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [testimonialPaused, slideIdx]);

  // Troca automática suave das fotos nos cards de atrativos com múltiplas imagens
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setAtrativoPhotoTick((prev) => prev + 1);
    }, 4200);
    return () => window.clearInterval(interval);
  }, []);

  // Preloader autoral em 3 estágios (2.9s suave desde o frame 0 — desktop e mobile)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setShowPreloader(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setShowPreloader(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  // IntersectionObserver na Hero para alternar data-nav="hero" | "default" e pausar vídeo fora de vista
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setNavState(entry.isIntersecting ? "hero" : "default");
        const vid = heroVideoRef.current;
        if (vid) {
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        }
      },
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // Seleciona apenas o vídeo correspondente ao viewport (desktop 4s cut vs mobile 3s cut) para não baixar os dois
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (prefersReduced || saveData) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    const pickSource = () => {
      const nextSrc = mq.matches
        ? "/videos/hero/hero-desktop-1080.mp4"
        : "/videos/hero/hero-mobile-1080.mp4";
      setHeroVideoSrc((prev) => {
        if (prev !== nextSrc) setHeroVideoReady(false);
        return nextSrc;
      });
    };
    pickSource();
    mq.addEventListener("change", pickSource);
    return () => mq.removeEventListener("change", pickSource);
  }, []);

  // Menu em tela cheia: travar scroll do body, ESC e focus trap completo
  useEffect(() => {
    if (!fullscreenMenu) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const menuEl = fullscreenMenuRef.current;
    const getFocusable = () =>
      menuEl
        ? Array.from(
            menuEl.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];

    const first = getFocusable()[0];
    if (first) first.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setFullscreenMenu(false);
        return;
      }
      if (e.key === "Tab") {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      heroMenuBtnRef.current?.focus();
    };
  }, [fullscreenMenu]);

  // GSAP + ScrollTrigger + Lenis (desktop only, respects prefers-reduced-motion)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isDesktop = window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;

        // ANIM-04: Subtle Hero Parallax (desktop only — sem scale para preservar nitidez 1:1 do vídeo 1080p)
        if (isDesktop) {
          gsap.to(".hero-parallax-bg", {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: "#inicio",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // ANIM-06b: Barra de agendamento solta no fundo branco (Paridade VIDEO-SESSAO.mp4 — Desktop e Mobile)
        gsap.from(".booking-bar-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".booking-bar-section", start: "top 88%", once: true },
        });

        // ANIM-07: Word-by-word scroll-linked statement reveal (Paridade Our Story / SESSÃO-04.mp4)
        gsap.fromTo(
          ".statement-word",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: ".statement-text-block",
              start: "top 86%",
              end: "top 28%",
              scrub: 0.5,
            },
          }
        );

        // ANIM-09: Paridade VIDEO-SESSAO.mp4 — entrada dos 4 cards + parallax interno + cortina branca na base
        gsap.from(".bento-card", {
          y: 34,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".bento-grid", start: "top 88%", once: true },
        });

        gsap.utils.toArray<HTMLElement>(".bento-parallax-img").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".bento-card") || "#acomodacoes",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        });

        gsap.fromTo(
          ".bento-white-curtain",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#acomodacoes",
              start: "center center",
              end: "bottom 75%",
              scrub: 0.5,
            },
          }
        );

        // ANIM-10: Paridade Forest Chalet (SESSAO-03.mp4) — reveal da foto + stagger dos ícones e botão (Desktop e Mobile)
        gsap.from(".estadia-reveal", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: "#estadia", start: "top 84%", once: true },
        });

        gsap.fromTo(
          ".estadia-photo-parallax",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "#estadia",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          }
        );

        // ANIM-10b: Paridade SESSAO-03.mp4 — entrada do cabeçalho + 3 painéis + parallax suave (Desktop e Mobile)
        gsap.from(".atrativos-header-item", {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: "#atrativos", start: "top 86%", once: true },
        });

        gsap.from(".atrativo-panel", {
          y: 34,
          opacity: 0,
          duration: 0.7,
          stagger: 0.11,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".atrativos-strip", start: "top 88%", once: true },
        });

        gsap.utils.toArray<HTMLElement>(".atrativo-parallax-wrap").forEach((wrap) => {
          gsap.fromTo(
            wrap,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: wrap.closest(".atrativo-panel") || "#atrativos",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.55,
              },
            }
          );
        });

        // ANIM-11: Paridade Testimonial (SESSÃO-04.mp4) — entrada suave (Desktop e Mobile)
        gsap.from(".testimonial-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: "#galeria", start: "top 86%", once: true },
        });

        // ANIM-11b: Paridade FAQ (SESSÃO-04.mp4) — entrada escalonada + parallax suave na foto (Desktop e Mobile)
        gsap.from(".faq-reveal", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: "#faq", start: "top 85%", once: true },
        });

        gsap.fromTo(
          ".faq-photo-parallax",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "#faq",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          }
        );

        // ANIM-12: Paridade Book your escape (SESSAO-03.mp4) — entrada suave do cartão escuro e editorial (Desktop e Mobile)
        gsap.from(".reserva-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: "#reserva", start: "top 85%", once: true },
        });

        // ANIM-13: Paridade Footer StayGo (SESSÃO-04.mp4) — entrada do CTA + subida cinematográfica do wordmark Aroeira
        gsap.from(".footer-reveal", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: "#rodape", start: "top 85%", once: true },
        });

        gsap.from(".footer-wordmark", {
          yPercent: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: "#rodape", start: "top 75%", once: true },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const customWaMsg = `Olá! Gostaria de consultar disponibilidade na ${SITE_CONFIG.brandName} para ${waCat}${
    waDates ? `, datas: ${waDates}` : ""
  }.`;

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[var(--color-bg)] text-[var(--color-terra)] pb-20 md:pb-4">
      <ReviewModeToggle />

      {/* ============================================================
          S0 — PRELOADER AUTORAL "ABERTURA EM FOLHAS DA AROEIRA" (2.9s suave e elegante)
          ============================================================ */}
      {showPreloader && (
        <div
          aria-hidden="true"
          className="aroeira-preloader-wrap fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none"
        >
          {/* Duas folhas simétricas em verde floresta profundo que se abrem para os lados */}
          <div className="aroeira-preloader-left absolute inset-y-0 left-0 w-[50.5%] bg-[#101A14]" />
          <div className="aroeira-preloader-right absolute inset-y-0 right-0 w-[50.5%] bg-[#101A14]" />

          {/* Núcleo central: Logo branca + filete areia crescendo do centro + legenda em máscara */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <picture className="aroeira-preloader-brand block">
              <source
                type="image/webp"
                srcSet="/brand/logo-branca-hero-1x.webp 1x, /brand/logo-branca-hero-2x.webp 2x"
              />
              <img
                src="/brand/logo-branca-hero-1x.png"
                alt=""
                width={206}
                height={88}
                className="h-[64px] sm:h-[78px] w-auto"
              />
            </picture>

            <div className="aroeira-preloader-line mt-6 w-28 sm:w-36 h-px bg-[var(--color-areia)]/80" />

            <div className="mt-4 overflow-hidden">
              <p className="aroeira-preloader-caption font-sans font-medium uppercase text-[11px] sm:text-xs tracking-[0.28em] text-[var(--color-areia)]">
                PEREQUÊ-AÇU · UBATUBA
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          ESTADO NORMAL (ao sair da Hero): NAV EM PÍLULA ORIGINAL FIXO NO TOPO
          ============================================================ */}
      <header
        data-nav={navState}
        aria-hidden={navState === "hero"}
        className="nav-pill-wrapper fixed top-3 md:top-5 inset-x-0 z-50 px-3 md:px-4"
      >
        <div className="w-full flex items-center justify-center">
          <div className="flex items-center justify-between lg:justify-center gap-2 sm:gap-3 rounded-full px-2.5 py-1.5 w-full max-w-[440px] lg:w-auto lg:max-w-none bg-[var(--color-bg)]/95 border border-[var(--color-border)] shadow-[var(--shadow-float)] backdrop-blur-md">
            <div className="flex items-center gap-2">
              <a
                href="#inicio"
                tabIndex={navState === "hero" ? -1 : 0}
                aria-label="Pousada Recanto da Aroeira — Início"
                className="pl-2 pr-1 min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 transition-opacity hover:opacity-85"
              >
                <img
                  src="/brand/isologo-aroeira-verde.svg"
                  alt="Isologo Pousada Recanto da Aroeira"
                  className="h-7 w-auto"
                />
              </a>

              <span className="lg:hidden pr-2 text-sm font-display font-normal tracking-tight whitespace-nowrap text-[var(--color-verde)]">
                Recanto da Aroeira
              </span>
            </div>

            <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1 px-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeNavHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    tabIndex={navState === "hero" ? -1 : 0}
                    aria-current={isActive ? "true" : undefined}
                    className={`px-3.5 min-h-[44px] inline-flex items-center rounded-full text-[0.75rem] font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--color-verde)] text-[var(--color-offwhite)]"
                        : "text-[var(--color-terra)] hover:bg-[var(--color-surface)]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:block">
                <WhatsAppButton
                  variant="light"
                  hierarchy="primary"
                  size="md"
                  source="navbar"
                  tabIndex={navState === "hero" ? -1 : 0}
                  label="Reservar no WhatsApp"
                  message="Olá! Gostaria de consultar disponibilidade na Pousada Recanto da Aroeira."
                  className="whitespace-nowrap"
                />
              </div>
              <button
                type="button"
                tabIndex={navState === "hero" ? -1 : 0}
                onClick={() => setMobileMenu((v) => !v)}
                aria-label={mobileMenu ? "Fechar menu" : "Abrir menu"}
                aria-expanded={mobileMenu}
                className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center border bg-[var(--color-surface)] text-[var(--color-verde)] border-[var(--color-border)] transition-colors active:scale-[0.98]"
              >
                {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Drawer mobile/tablet do nav normal */}
        {mobileMenu && navState === "default" && (
          <div className="lg:hidden mt-2 mx-auto max-w-[440px] rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 shadow-xl">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenu(false)}
                  className="px-4 min-h-[44px] flex items-center rounded-xl text-base font-medium text-[var(--color-verde)] hover:bg-[var(--color-bg)]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 border-t border-[var(--color-border)]">
                <WhatsAppButton
                  variant="light"
                  hierarchy="primary"
                  size="md"
                  source="mobile-drawer"
                  message="Olá! Gostaria de consultar disponibilidade na Pousada Recanto da Aroeira."
                  className="w-full"
                />
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ============================================================
          MENU EM TELA CHEIA (aberto pela barra mínima da Hero)
          ============================================================ */}
      {fullscreenMenu && (
        <div
          id="menu-tela-cheia"
          ref={fullscreenMenuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          className="fixed inset-0 z-[90] flex flex-col justify-between px-6 md:px-[4vw] py-7 text-[var(--color-offwhite)]"
          style={{
            backgroundColor: "rgba(10, 16, 12, 0.96)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
          }}
        >
          {/* Topo do menu fullscreen: logo ao centro + botão fechar X à direita */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <div />
            <picture>
              <source
                type="image/webp"
                srcSet="/brand/logo-branca-hero-1x.webp 1x, /brand/logo-branca-hero-2x.webp 2x"
              />
              <img
                src="/brand/logo-branca-hero-1x.png"
                alt="Recanto da Aroeira"
                width={206}
                height={88}
                className="h-[46px] lg:h-[60px] w-auto"
              />
            </picture>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setFullscreenMenu(false)}
                aria-label="Fechar menu"
                className="w-11 h-11 flex items-center justify-center rounded-full text-[var(--color-offwhite)] hover:text-[var(--color-areia)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)]"
              >
                <span className="relative w-7 h-5 flex items-center justify-center" aria-hidden="true">
                  <span className="absolute w-7 h-px bg-current rotate-45" />
                  <span className="absolute w-7 h-px bg-current -rotate-45" />
                </span>
              </button>
            </div>
          </div>

          {/* Links centralizados em EB Garamond grande com entrada escalonada */}
          <nav aria-label="Navegação em tela cheia" className="flex flex-col items-center gap-3 sm:gap-4 my-auto py-8">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setFullscreenMenu(false)}
                style={{ animationDelay: `${60 + idx * 55}ms` }}
                className="hero-stagger font-display font-normal text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.15] text-[var(--color-offwhite)] hover:text-[var(--color-areia)] hover:italic transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)] rounded-md px-3"
              >
                {link.label}
              </a>
            ))}
            <div style={{ animationDelay: "360ms" }} className="hero-stagger pt-6">
              <WhatsAppButton
                variant="dark"
                size="lg"
                source="fullscreen-menu"
                label="Reservar no WhatsApp"
                message="Olá! Gostaria de consultar disponibilidade na Pousada Recanto da Aroeira."
              />
            </div>
          </nav>

          {/* Rodapé discreto do menu */}
          <div className="text-center font-medium uppercase text-[0.7rem] tracking-[0.2em] text-[#F5F1E8]/60">
            PEREQUÊ-AÇU · UBATUBA - SP
          </div>
        </div>
      )}

      <main>
        {/* ============================================================
            S1 — HERO CENTRALIZADA (Grid 3 linhas auto 1fr auto — Hierarquia Corrigida)
            ============================================================ */}
        <section id="inicio" ref={heroRef} className="w-full">
          <div className="relative w-full overflow-hidden min-h-[100svh] bg-[#070C09] grid grid-rows-[auto_1fr_auto] text-center">
            {/* Vídeo de fundo 1080p otimizado (Desktop: corte 4s / Mobile: corte 3s) + Pôster WebP instantâneo */}
            <div className="hero-parallax-bg absolute inset-0 overflow-hidden">
              <picture className="block w-full h-full">
                <source
                  media="(max-width: 1023px)"
                  type="image/webp"
                  srcSet="/videos/hero/hero-mobile-poster.webp"
                />
                <source
                  media="(min-width: 1024px)"
                  type="image/webp"
                  srcSet="/videos/hero/hero-desktop-poster.webp"
                />
                <img
                  src="/videos/hero/hero-desktop-poster.webp"
                  width={1920}
                  height={1080}
                  fetchPriority="high"
                  decoding="async"
                  alt="Fachada iluminada ao entardecer e pátio interno da Pousada Recanto da Aroeira com vegetação tropical em primeiro plano, Ubatuba - SP"
                  className="hero-photo-img w-full h-full"
                />
              </picture>

              {heroVideoSrc && (
                <video
                  ref={heroVideoRef}
                  key={heroVideoSrc}
                  src={heroVideoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  onLoadedData={() => setHeroVideoReady(true)}
                  onPlaying={() => setHeroVideoReady(true)}
                  className={`hero-video-media absolute inset-0 w-full h-full transition-opacity duration-700 ease-out ${
                    heroVideoReady ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}

              {/* Overlay controlado: preserva nitidez Full HD e luz âmbar das janelas com leitura AA+ */}
              <div aria-hidden="true" className="hero-overlay absolute inset-0 pointer-events-none" />
            </div>

            {/* LINHA 1 (auto): BARRA MÍNIMA NO TOPO DA HERO (Apple HIG: contenção, 44pt touch targets e centro óptico exato) */}
            <div
              data-nav={navState}
              className="hero-top-bar relative z-20 w-full px-4 sm:px-[4vw] pt-4 pb-2 lg:py-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3"
            >
              {/* Esquerda: Nota 5,0 (mobile: apenas ★ 5,0 sem competir com a logo; desktop: 2 linhas discretas) */}
              <div className="min-w-0 flex justify-start text-left">
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nota 5,0 no Google Maps"
                  className="group min-h-[44px] inline-flex items-center border-l border-[#F5F1E8]/45 pl-2.5 sm:pl-3 font-medium uppercase text-[0.75rem] md:text-[0.68rem] tracking-[0.12em] md:tracking-[0.18em] leading-[1.45] text-[#F5F1E8]/85 hover:text-[var(--color-areia)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)] focus-visible:outline-offset-2"
                >
                  <span className="md:hidden whitespace-nowrap text-[var(--color-areia)] font-medium tracking-[0.08em]">
                    ★ 5,0
                  </span>
                  <span className="hidden md:block">
                    <span className="block text-[var(--color-areia)]">5,0 ★★★★★</span>
                    <span className="block">NOTA MÁXIMA NO GOOGLE MAPS</span>
                  </span>
                </a>
              </div>

              {/* Centro: Logo branca contida e alinhada no eixo central exato (Apple HIG: 34px mobile / 40–42px desktop) */}
              <a
                href="#inicio"
                aria-label="Recanto da Aroeira — Início"
                className="min-h-[44px] inline-flex items-center justify-center justify-self-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)] focus-visible:outline-offset-2 rounded-md"
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/brand/logo-branca-hero-1x.webp 1x, /brand/logo-branca-hero-2x.webp 2x"
                  />
                  <img
                    src="/brand/logo-branca-hero-1x.png"
                    alt="Recanto da Aroeira"
                    width={206}
                    height={88}
                    className="h-[34px] sm:h-[38px] lg:h-[40px] xl:h-[42px] w-auto"
                  />
                </picture>
              </a>

              {/* Direita: Botão de menu 44x44px (ícone 26px x 1px dentro) */}
              <div className="min-w-0 flex justify-end">
                <button
                  ref={heroMenuBtnRef}
                  type="button"
                  onClick={() => setFullscreenMenu((v) => !v)}
                  aria-label={fullscreenMenu ? "Fechar menu" : "Abrir menu"}
                  aria-expanded={fullscreenMenu}
                  aria-controls="menu-tela-cheia"
                  className="w-11 h-11 flex items-center justify-center rounded-full text-[var(--color-offwhite)] hover:text-[var(--color-areia)] active:scale-[0.96] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)] focus-visible:outline-offset-2"
                >
                  <span className="relative w-7 h-4 flex items-center justify-center" aria-hidden="true">
                    <span
                      className={`absolute w-7 h-px bg-current transition-transform duration-300 ${
                        fullscreenMenu ? "rotate-45 translate-y-0" : "-translate-y-[3.5px]"
                      }`}
                    />
                    <span
                      className={`absolute w-7 h-px bg-current transition-transform duration-300 ${
                        fullscreenMenu ? "-rotate-45 translate-y-0" : "translate-y-[3.5px]"
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>

            {/* LINHA 2 (1fr): BLOCO CENTRAL (H1 + Localização, respiro >= 32px abaixo da logo, ligeiramente acima do meio) */}
            <div className="relative z-10 w-full px-5 sm:px-6 pt-8 pb-4 lg:pt-10 lg:pb-10 flex flex-col items-center justify-center">
              <h1
                className="hero-stagger hero-stagger-1 font-display font-normal text-[clamp(2.25rem,9.5vw,3rem)] lg:text-[clamp(3rem,min(6vw,10.5vh),6.5rem)] leading-[1.04] lg:leading-[0.98] tracking-[-0.02em] text-[var(--color-offwhite)] max-w-[1100px]"
                style={{ textWrap: "balance" }}
              >
                <span className="lg:block">
                  Seu descanso{" "}
                  <span className="font-accent font-normal text-[var(--color-areia)]">acolhedor</span>
                </span>{" "}
                <span className="lg:block">no Perequê-Açu.</span>
              </h1>

              <p className="hero-stagger hero-stagger-2 mt-4 lg:mt-5 font-medium uppercase text-[0.75rem] lg:text-[0.8rem] tracking-[0.22em] lg:tracking-[0.24em] text-[#F5F1E8]/90">
                PEREQUÊ-AÇU · UBATUBA - SP
              </p>
            </div>

            {/* LINHA 3 (auto): GRUPO INFERIOR — Mobile centralizado em pilha / Desktop com botões nos cantos e texto ao centro */}
            <div
              className="relative z-10 w-full px-5 sm:px-6 lg:px-[4vw] flex flex-col items-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-6 pb-[max(44px,env(safe-area-inset-bottom))] lg:pb-[max(7.5vh,56px)]"
            >
              {/* Esquerda no desktop: Botão principal WhatsApp */}
              <div className="hero-stagger hero-stagger-4 order-2 lg:order-1 lg:justify-self-start mt-6 lg:mt-0 w-full max-w-[360px] sm:w-auto sm:max-w-none flex justify-center lg:justify-start">
                <WhatsAppButton
                  variant="dark"
                  hierarchy="primary"
                  size="lg"
                  source="hero"
                  message="Olá! Gostaria de consultar disponibilidade na Pousada Recanto da Aroeira."
                  className="w-full sm:w-auto"
                />
              </div>

              {/* Centro: Linha vertical + texto curto */}
              <div className="order-1 lg:order-2 lg:justify-self-center flex flex-col items-center text-center">
                <div
                  aria-hidden="true"
                  className="hero-vline w-px h-[40px] bg-[#F5F1E8]/60 mb-4"
                />

                <p className="hero-stagger hero-stagger-3 text-sm sm:text-[15px] font-normal leading-[1.6] tracking-[0.01em] text-[#F5F1E8]/85 max-w-[32ch] sm:max-w-[42ch]">
                  Pousada perto da praia em Ubatuba, com estacionamento privativo e reserva direta.
                </p>
              </div>

              {/* Direita no desktop: Link secundário Ver acomodações no estilo Print 1 */}
              <div className="hero-stagger hero-stagger-4 order-3 lg:justify-self-end mt-3 lg:mt-0 w-full max-w-[360px] sm:w-auto sm:max-w-none flex justify-center lg:justify-end">
                <a
                  href="#acomodacoes"
                  className="group inline-flex items-center justify-between gap-3 min-h-[44px] pl-5 pr-1.5 py-1 rounded-full border border-[#F5F1E8]/40 bg-[#0B110D]/35 backdrop-blur-xs text-[13px] font-medium text-[var(--color-offwhite)] transition-[border-color,background-color,transform] duration-200 ease-out hover:border-[var(--color-offwhite)] hover:bg-[#0B110D]/55 active:scale-[0.97] w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)] focus-visible:outline-offset-3"
                >
                  <span>Ver acomodações</span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-[#F5F1E8] text-[var(--color-verde)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            S1b — FAIXA MARQUEE "PERTO DA AROEIRA" (Logo abaixo da Hero)
            ============================================================ */}
        <section
          aria-label="Pontos próximos à Pousada Recanto da Aroeira"
          className="w-full bg-[#101A14] border-y border-[#D8C9AE]/15 overflow-hidden"
        >
          <div className="aroeira-shell px-4 sm:px-6 md:px-10 py-4 sm:py-5 flex items-center gap-4 sm:gap-6">
            {/* Rótulo fixo à esquerda */}
            <div className="flex items-center gap-4 sm:gap-6 shrink-0">
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-areia)] whitespace-nowrap">
                PERTO DA AROEIRA
              </span>
              <span aria-hidden="true" className="w-px h-4 bg-[#F5F1E8]/20 shrink-0" />
            </div>

            {/* Marquee contínuo com fade lateral */}
            <div className="aroeira-marquee-mask flex-1 overflow-hidden min-w-0">
              <div className="aroeira-marquee-track">
                {[0, 1].map((loopIdx) => (
                  <div
                    key={loopIdx}
                    aria-hidden={loopIdx === 1}
                    className="flex items-center shrink-0"
                  >
                    {MARQUEE_LUGARES.map((lugar) => (
                      <span
                        key={`${loopIdx}-${lugar}`}
                        className="inline-flex items-center shrink-0"
                      >
                        <span className="font-display font-normal text-base sm:text-[19px] tracking-[0.01em] text-[#F5F1E8]/85 whitespace-nowrap">
                          {lugar}
                        </span>
                        <span
                          aria-hidden="true"
                          className="mx-5 sm:mx-7 text-[var(--color-areia)]/70 text-xs"
                        >
                          •
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            S2 — BARRA DE AGENDAMENTO + MANIFESTO EDITORIAL (A POUSADA)
            ============================================================ */}
        <section className="statement-section pt-12 sm:pt-16 pb-24 sm:pb-36 lg:pb-44 bg-[var(--color-bg)]">
          <div className="aroeira-shell">
            {/* 1) BARRA DE AGENDAMENTO SOLTA NO FUNDO BRANCO (Paridade VIDEO-SESSAO.mp4 — sem container de fundo) */}
            <div className="booking-bar-section px-2 sm:px-6 md:px-12">
              <div className="booking-bar-reveal max-w-[1280px] mx-auto">
                {/* Abas discretas no topo com filete verde escuro sob a aba ativa */}
                <div
                  role="tablist"
                  aria-label="Filtrar tipo de estadia"
                  className="flex items-center justify-center gap-6 sm:gap-9 mb-4 sm:mb-5 text-xs sm:text-sm"
                >
                  {[
                    { id: "todas" as const, label: "Todas", defaultAcom: ACOMODACOES[0].nome, defaultHosp: 2 },
                    { id: "suites" as const, label: "Suítes", defaultAcom: ACOMODACOES[1].nome, defaultHosp: 4 },
                    { id: "apartamento" as const, label: "Apartamento", defaultAcom: ACOMODACOES[2].nome, defaultHosp: 8 },
                  ].map((tab) => {
                    const active = barTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setBarTab(tab.id);
                          setBarAcom(tab.defaultAcom);
                          setBarHospedes(tab.defaultHosp);
                        }}
                        className={`relative pb-2 min-h-[40px] inline-flex items-center transition-colors ${
                          active
                            ? "text-[var(--color-verde)] font-medium"
                            : "text-[var(--color-terra)]/60 hover:text-[var(--color-verde)]"
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--color-verde)] transition-all duration-300 ${
                            active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Linha de filtros solta sobre o fundo branco com moldura fina */}
                <div className="rounded-[6px] border border-[var(--color-border-strong)] bg-transparent px-4 py-4 sm:px-5 sm:py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:flex xl:flex-nowrap xl:items-center gap-4 flex-1 min-w-0">
                    {/* 1. Acomodação */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
                      <label htmlFor="bar-acom" className="text-xs text-[var(--color-terra)] shrink-0">
                        Acomodação:
                      </label>
                      <div className="relative flex-1 sm:min-w-[162px]">
                        <select
                          id="bar-acom"
                          value={barAcom}
                          onChange={(e) => setBarAcom(e.target.value)}
                          className="w-full min-h-[40px] appearance-none rounded-[4px] border border-[var(--color-border-strong)] bg-white pl-3 pr-7 py-1.5 text-xs text-[var(--color-verde)] font-medium focus:outline-none focus:border-[var(--color-verde)] cursor-pointer transition-colors"
                        >
                          {ACOMODACOES.map((a) => (
                            <option key={a.slug} value={a.nome}>
                              {a.nome}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--color-verde)]"
                        />
                      </div>
                    </div>

                    {/* 2. Período */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
                      <label htmlFor="bar-periodo" className="text-xs text-[var(--color-terra)] shrink-0">
                        Período:
                      </label>
                      <div className="relative flex-1 sm:min-w-[132px]">
                        <select
                          id="bar-periodo"
                          value={barPeriodo}
                          onChange={(e) => setBarPeriodo(e.target.value)}
                          className="w-full min-h-[40px] appearance-none rounded-[4px] border border-[var(--color-border-strong)] bg-white pl-3 pr-7 py-1.5 text-xs text-[var(--color-verde)] font-medium focus:outline-none focus:border-[var(--color-verde)] cursor-pointer transition-colors"
                        >
                          {["Fim de semana", "Feriado", "Semana inteira", "Férias / Alta"].map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--color-verde)]"
                        />
                      </div>
                    </div>

                    {/* 3. Hóspedes (quadradinhos numéricos com destaque verde escuro sólido) */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 shrink-0">
                      <span className="text-xs text-[var(--color-terra)] shrink-0">Hóspedes:</span>
                      <div className="flex items-center gap-1" role="group" aria-label="Número de hóspedes">
                        {[2, 4, 6, 8, 10].map((n) => {
                          const active = barHospedes === n;
                          return (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setBarHospedes(n)}
                              aria-pressed={active}
                              className={`w-9 h-9 xl:w-8 xl:h-8 rounded-[4px] text-xs font-medium transition-all duration-200 active:scale-95 ${
                                active
                                  ? "bg-[var(--color-verde)] text-white border border-[var(--color-verde)] shadow-sm"
                                  : "bg-white text-[var(--color-verde)] border border-[var(--color-border-strong)] hover:border-[var(--color-verde)]"
                              }`}
                            >
                              {n}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 4. Diárias (quadradinhos numéricos com destaque verde escuro sólido) */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 shrink-0">
                      <span className="text-xs text-[var(--color-terra)] shrink-0">Diárias:</span>
                      <div className="flex items-center gap-1" role="group" aria-label="Número de diárias">
                        {[2, 3, 5].map((d) => {
                          const active = barDiarias === d;
                          return (
                            <button
                              key={d}
                              type="button"
                              onClick={() => setBarDiarias(d)}
                              aria-pressed={active}
                              className={`w-9 h-9 xl:w-8 xl:h-8 rounded-[4px] text-xs font-medium transition-all duration-200 active:scale-95 ${
                                active
                                  ? "bg-[var(--color-verde)] text-white border border-[var(--color-verde)] shadow-sm"
                                  : "bg-white text-[var(--color-verde)] border border-[var(--color-border-strong)] hover:border-[var(--color-verde)]"
                              }`}
                            >
                              {d}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Ação direta para o WhatsApp com os filtros selecionados */}
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Gostaria de consultar disponibilidade na Pousada Recanto da Aroeira: ${barAcom}, período: ${barPeriodo}, para ${barHospedes} hóspedes (${barDiarias} diárias).`,
                      "booking-bar"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-wa-source="booking-bar"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-5 rounded-[4px] bg-[var(--color-verde)] text-[var(--color-offwhite)] text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all duration-200 hover:bg-[var(--color-verde-soft)] active:scale-[0.98] shrink-0"
                  >
                    <span>Consultar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* 2) MANIFESTO EDITORIAL (REGRAS1 + Our Story: sem eyebrow, escala refinada e preenchimento completo da coluna) */}
            <div className="statement-text-block mt-16 sm:mt-24 px-2 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              {/* Esquerda: Parágrafo factual enxuto alinhado à base */}
              <div className="lg:col-span-4">
                <p className="text-xs sm:text-[13px] leading-[1.68] text-[var(--color-terra)] max-w-[34ch]">
                  Avaliada com nota máxima{" "}
                  <strong className="font-semibold text-[var(--color-verde)]">5,0 ★ no Google Maps</strong>, a
                  Pousada Recanto da Aroeira recebe casais, famílias e grupos de{" "}
                  <strong className="font-semibold text-[var(--color-verde)]">até 10 hóspedes</strong> com
                  limpeza elogiada, estacionamento privativo e reserva direta no Perequê-Açu.
                </p>
              </div>

              {/* Direita: Manifesto palavra por palavra ocupando a largura da coluna + botão compacto Arrow Shift */}
              <div className="lg:col-span-8">
                <p className="font-display font-normal text-[clamp(1.6rem,2.65vw,2.4rem)] leading-[1.24] tracking-[-0.02em] text-[var(--color-verde)]">
                  {STATEMENT_WORDS.map((word, idx) => (
                    <span key={idx} className="statement-word inline-block mr-[0.26em]">
                      {word}
                    </span>
                  ))}
                </p>

                <div className="mt-7 sm:mt-8 flex lg:justify-end">
                  <a
                    href="#acomodacoes"
                    className="group inline-flex items-center gap-3 min-h-[44px] pl-5 pr-1.5 py-1 rounded-full border border-[var(--color-border-strong)] bg-white text-[13px] font-medium text-[var(--color-verde)] transition-[border-color,background-color,transform] duration-200 ease-out hover:border-[var(--color-verde)] hover:bg-[var(--color-surface)]/45 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-3"
                  >
                    <span>Conhecer acomodações</span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            S3 — ACOMODAÇÕES (Paridade exata VIDEO-SESSAO.mp4: 4 contêineres 2×2 + parallax + cortina branca + hover)
            ============================================================ */}
        <section id="acomodacoes" className="relative pt-20 pb-16 sm:pt-28 sm:pb-24 bg-[#1B241D] text-[var(--color-offwhite)] overflow-hidden">
          {/* Cortina branca que sobe por trás da base dos 2 cards inferiores ao scrollar (frames f_016->f_020 do vídeo) */}
          <div
            aria-hidden="true"
            className="bento-white-curtain pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-[var(--color-bg)] origin-bottom z-0"
          />

          <div className="aroeira-shell relative z-10">
            {/* Cabeçalho alinhado exatamente às bordas da grade 2×2 com respiro generoso */}
            <div className="mb-12 sm:mb-16 lg:mb-20 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
              <div className="lg:col-span-7">
                <h2
                  className="font-display font-normal text-3xl sm:text-4xl lg:text-[46px] leading-[1.06] tracking-[-0.02em] text-[var(--color-offwhite)]"
                  style={{ textWrap: "balance" }}
                >
                  Espaço na medida para{" "}
                  <span className="font-accent font-normal text-[var(--color-areia)]">
                    casais, famílias e grupos.
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <p className="text-sm sm:text-[15px] text-[#F5F1E8]/78 max-w-[38ch] lg:text-right leading-relaxed">
                  Escolha sua suíte ou apartamento em Ubatuba e consulte disponibilidade direto pelo WhatsApp.
                </p>
              </div>
            </div>

            {/* Grade 2×2 de 4 Contêineres — Paridade exata VIDEO-SESSAO.mp4 */}
            <div className="bento-grid grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {[
                {
                  id: "acomodacao-fachada-patio",
                  href: "/acomodacoes/fachada-patio",
                  titulo: "Fachada & Pátio",
                  subtitulo: "Estacionamento privativo no local · Perequê-Açu",
                  imgSrc: "/images/acomodacoes/card-1.webp",
                  imgPos: "50% 48%",
                  imgAlt: "Fachada e área externa iluminada da Pousada Recanto da Aroeira no Perequê-Açu, Ubatuba",
                  waSource: "bento-fachada-patio",
                  ctaLabel: "Ver detalhes",
                },
                {
                  id: "acomodacao-area-gourmet",
                  href: "/acomodacoes/area-gourmet",
                  titulo: "Área Gourmet",
                  subtitulo: "Churrasqueira e mesa de madeira para convivência",
                  imgSrc: "/images/acomodacoes/card-2.webp",
                  imgPos: "52% 52%",
                  imgAlt: "Área gourmet coberta com mesa de madeira e churrasqueira na Pousada Recanto da Aroeira",
                  waSource: "bento-area-gourmet",
                  ctaLabel: "Ver detalhes",
                },
                {
                  id: `acomodacao-${ACOMODACOES[2].slug}`,
                  href: "/acomodacoes/varanda-apartamento",
                  titulo: "Varanda & Apartamento",
                  subtitulo: "Para grupos e famílias · Até 10 hóspedes",
                  imgSrc: "/images/acomodacoes/card-3.webp",
                  imgPos: "50% 50%",
                  imgAlt: "Varanda coberta com mesa de madeira e vista aberta no apartamento da Pousada Recanto da Aroeira",
                  waSource: `bento-${ACOMODACOES[2].slug}`,
                  ctaLabel: "Ver detalhes",
                },
                {
                  id: `acomodacao-${ACOMODACOES[0].slug}`,
                  href: "/acomodacoes/suite-casal",
                  titulo: ACOMODACOES[0].nome,
                  subtitulo: "Para 2 pessoas · Frigobar e banheiro privativo",
                  imgSrc: "/images/acomodacoes/card-4.webp",
                  imgPos: "52% 55%",
                  imgAlt: "Suíte organizada com cama de casal, frigobar, ventilador e banheiro privativo na Pousada Recanto da Aroeira",
                  waSource: `bento-${ACOMODACOES[0].slug}`,
                  ctaLabel: "Ver detalhes",
                },
              ].map((card) => (
                <Link
                  key={card.id}
                  id={card.id}
                  href={card.href}
                  data-wa-source={card.waSource}
                  className="bento-card group block relative aspect-[16/10] min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] w-full overflow-hidden bg-[#263329] rounded-2xl select-none shadow-[0_12px_36px_rgba(0,0,0,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)] focus-visible:outline-offset-[-3px]"
                >
                  {/* Camada de zoom suave no hover + parallax vertical interno no scroll */}
                  <div className="absolute inset-0 overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                    <img
                      src={card.imgSrc}
                      alt={card.imgAlt}
                      loading="lazy"
                      style={{ objectPosition: card.imgPos }}
                      className="bento-parallax-img w-full h-[120%] -mt-[10%] object-cover will-change-transform"
                    />
                  </div>

                  {/* Gradiente base limpo para legibilidade do título sobre as fotos */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(7,12,9,0.85) 0%, rgba(7,12,9,0.35) 45%, rgba(7,12,9,0.15) 100%)",
                    }}
                  />

                  {/* Escurecimento suave no hover (desktop) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#0B110D]/40 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                  />

                  {/* Seta discreta no canto superior direito (Arrow Shift — zero ruído sobre a foto) */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-9 h-9 rounded-full border border-[#F5F1E8]/30 bg-[#0B110D]/30 backdrop-blur-xs text-[var(--color-offwhite)] inline-flex items-center justify-center transition-[transform,background-color,border-color] duration-200 ease-out group-hover:bg-[var(--color-areia)] group-hover:text-[var(--color-verde)] group-hover:border-[var(--color-areia)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                  </span>

                  {/* Conteúdo enxuto (Declutter): Título + 1 linha objetiva na base */}
                  <div className="relative z-10 h-full w-full flex flex-col items-center justify-end text-center px-5 sm:px-8 pb-6 sm:pb-8">
                    <h3 className="font-display font-normal text-2xl sm:text-3xl lg:text-[34px] leading-[1.1] text-[var(--color-offwhite)]">
                      {card.titulo}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm font-normal text-[#F5F1E8]/82 max-w-[38ch]">
                      {card.subtitulo}
                    </p>
                    <span className="hidden lg:inline-flex items-center gap-1.5 mt-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-areia)] opacity-0 translate-y-2 transition-[opacity,transform] duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            S4 — COMO FUNCIONA & ESTADIA (Paridade Forest Chalet / SESSAO-03.mp4)
            ============================================================ */}
        <section id="estadia" className="py-20 sm:py-28 lg:py-32 bg-[var(--color-bg)]">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12">
              {(() => {
                const activeIndex = openStep >= 0 && openStep < ESTADIA_SHOWCASE.length ? openStep : 0;
                const activeItem = ESTADIA_SHOWCASE[activeIndex];
                const renderIcon = (
                  name: (typeof ESTADIA_SHOWCASE)[number]["destaques"][number]["icon"]
                ) => {
                  const cls = "w-5 h-5 stroke-[1.5] text-[var(--color-verde)]";
                  switch (name) {
                    case "message":
                      return <MessageCircle className={cls} aria-hidden="true" />;
                    case "shield":
                      return <ShieldCheck className={cls} aria-hidden="true" />;
                    case "users":
                      return <Users className={cls} aria-hidden="true" />;
                    case "wifi":
                      return <Wifi className={cls} aria-hidden="true" />;
                    case "car":
                      return <Car className={cls} aria-hidden="true" />;
                    case "sparkles":
                      return <Sparkles className={cls} aria-hidden="true" />;
                    case "map":
                      return <MapPin className={cls} aria-hidden="true" />;
                    case "store":
                      return <Store className={cls} aria-hidden="true" />;
                    case "clock":
                      return <Clock className={cls} aria-hidden="true" />;
                  }
                };

                return (
                  <>
                    {/* BLOCO EM DESTAQUE (3 colunas idênticas ao print Forest Chalet) */}
                    <article
                      key={activeItem.id}
                      className="estadia-active-card grid grid-cols-1 lg:grid-cols-[1fr_1.45fr_1fr] gap-8 lg:gap-12 xl:gap-16 items-stretch"
                    >
                      {/* Coluna Esquerda: Título serifado 2 linhas (1ª itálico) + sub-rótulo no topo | Copy SEO na base */}
                      <div className="flex flex-col justify-between gap-8 lg:py-2">
                        <div className="estadia-reveal">
                          <h2 className="font-display font-normal text-[clamp(2.5rem,4.8vw,4.1rem)] leading-[1.02] tracking-[-0.025em] text-[var(--color-verde)]">
                            <span className="italic block">{activeItem.tituloItalico}</span>
                            <span className="block">{activeItem.tituloNormal}</span>
                          </h2>
                          <p className="mt-4 text-sm sm:text-[15px] text-[var(--color-terra)]">
                            {activeItem.subtitulo}
                          </p>
                        </div>

                        <p className="estadia-reveal text-sm sm:text-[15px] leading-[1.65] text-[var(--color-terra)] max-w-[30ch]">
                          {activeItem.descricaoSeo}
                        </p>
                      </div>

                      {/* Coluna Central: Foto quadrada full-bleed sem bordas arredondadas + parallax suave */}
                      <div className="estadia-reveal relative aspect-square w-full rounded-2xl overflow-hidden bg-[#1B241D]">
                        <div className="estadia-photo-parallax absolute -inset-y-5 inset-x-0">
                          <img
                            src={activeItem.image}
                            alt={activeItem.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className={`w-full h-full object-cover ${activeItem.imagePos}`}
                          />
                        </div>
                      </div>

                      {/* Coluna Direita: 3 ícones + textos no topo | Botão pílula verde escuro na base */}
                      <div className="flex flex-col justify-between gap-10 lg:py-2">
                        <ul className="space-y-6 sm:space-y-7">
                          {activeItem.destaques.map((d, i) => (
                            <li
                              key={i}
                              className="estadia-reveal flex flex-col items-start gap-2"
                            >
                              <span className="inline-flex items-center justify-center">
                                {renderIcon(d.icon)}
                              </span>
                              <p className="text-sm leading-[1.55] text-[var(--color-terra)] max-w-[30ch]">
                                {d.texto}
                              </p>
                            </li>
                          ))}
                        </ul>

                        <div className="estadia-reveal">
                          <a
                            href={buildWhatsAppUrl(activeItem.waMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-wa-source={activeItem.waSource}
                            className="group inline-flex items-center justify-between gap-3.5 min-h-[48px] w-full sm:w-auto pl-5 pr-1.5 py-1 rounded-full border border-[var(--color-border-strong)] bg-white text-[13px] sm:text-sm font-medium text-[var(--color-verde)] transition-[border-color,background-color,transform] duration-200 ease-out hover:border-[var(--color-verde)] hover:bg-[var(--color-surface)]/55 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-3"
                          >
                            <span>{activeItem.ctaLabel}</span>
                            <span
                              aria-hidden="true"
                              className="w-9 h-9 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            >
                              <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </article>
                  </>
                );
              })()}
            </div>
          </div>
        </section>

        {/* ============================================================
            S4b — ATRATIVOS, PRAIAS & TURISMO NA REGIÃO (Paridade SESSAO-03.mp4)
            ============================================================ */}
        <section id="atrativos" className="bg-[var(--color-bg)]">
          {/* Cabeçalho editorial fiel ao print: título serifado 2 linhas à esquerda + destaque à direita */}
          <div className="aroeira-shell pt-14 pb-10 sm:pt-20 sm:pb-12">
            <div className="px-2 sm:px-6 md:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
              <div className="atrativos-header-item">
                <h2 className="font-display font-normal text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-verde)]">
                  Perto das praias
                  <br />
                  que{" "}
                  <span className="italic font-normal text-[var(--color-verde)]">
                    fazem Ubatuba
                  </span>
                </h2>
              </div>

              <div className="atrativos-header-item lg:max-w-[320px] lg:pb-1.5">
                <p className="text-sm sm:text-[15px] leading-snug text-[var(--color-verde)]">
                  <strong className="font-semibold text-xl sm:text-2xl tracking-[-0.02em] mr-1.5">
                    Perequê-Açu
                  </strong>
                  <span className="text-[var(--color-terra)]">como ponto de partida</span>
                </p>
                <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--color-terra)]">
                  Acesso rápido à Praia do Perequê-Açu, ao centro e ao Litoral Norte de SP.
                </p>
              </div>
            </div>
          </div>

          {/* Faixa full-bleed de 3 painéis expansíveis (horizontal no desktop / vertical no mobile) */}
          <div
            className="atrativos-strip w-full flex flex-col lg:flex-row gap-[2px] bg-[var(--color-bg)]"
            role="region"
            aria-label="Praias e atrativos próximos à Pousada Recanto da Aroeira"
          >
            {ATRATIVOS_REGIAO.map((item, idx) => {
              const isActive = activeAtrativo === idx;
              const activePhotoIdx =
                item.images.length > 1 ? atrativoPhotoTick % item.images.length : 0;
              const activePhoto = item.images[activePhotoIdx];
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={isActive ? "true" : "false"}
                  aria-expanded={isActive}
                  onMouseEnter={() => setActiveAtrativo(idx)}
                  onFocus={() => setActiveAtrativo(idx)}
                  onClick={() => setActiveAtrativo(idx)}
                  className="atrativo-panel group w-full text-left bg-[#162019] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-areia)]"
                >
                  {/* Fotos com crossfade suave + parallax suave no scroll */}
                  <div className="atrativo-parallax-wrap absolute -inset-y-6 inset-x-0 pointer-events-none">
                    {item.images.map((img, photoIdx) => {
                      const isVisible = photoIdx === activePhotoIdx;
                      return (
                        <img
                          key={img.src}
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          aria-hidden={!isVisible}
                          className={`atrativo-panel-photo absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-1000 ease-in-out ${img.pos} ${
                            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
                          }`}
                        />
                      );
                    })}
                  </div>

                  {/* Gradiente escuro inferior para leitura nítida da tipografia branca */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B110D]/88 via-[#0B110D]/30 to-[#0B110D]/15"
                  />

                  {/* Seta diagonal discreta no canto superior esquerdo */}
                  <span
                    aria-hidden="true"
                    className="atrativo-panel-arrow absolute top-5 left-5 sm:top-6 sm:left-6 z-10 inline-flex items-center justify-center text-[var(--color-offwhite)]"
                  >
                    <ArrowUpRight className="w-5 h-5 stroke-[1.75]" />
                  </span>

                  {/* Indicador discreto do local atual para cards com múltiplas fotos */}
                  {item.images.length > 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute top-5 right-5 sm:top-6 sm:right-6 z-10 inline-flex items-center gap-2 rounded-full bg-[#0B110D]/55 backdrop-blur-md border border-[#FAF9F5]/15 px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#FAF9F5]"
                    >
                      <span>{activePhoto.label}</span>
                      <span className="inline-flex items-center gap-1">
                        {item.images.map((img, dotIdx) => (
                          <span
                            key={img.src}
                            className={`h-1.5 rounded-full transition-all duration-500 ${
                              dotIdx === activePhotoIdx
                                ? "w-3 bg-[var(--color-areia)]"
                                : "w-1.5 bg-[#FAF9F5]/40"
                            }`}
                          />
                        ))}
                      </span>
                    </div>
                  )}

                  {/* Título + descrição expansível ancorados na base esquerda */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 lg:p-8 flex flex-col justify-end">
                    <h3 className="font-sans font-medium text-xl sm:text-2xl lg:text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--color-offwhite)]">
                      {item.titulo}
                    </h3>
                    <div className="atrativo-panel-desc">
                      <div className="atrativo-panel-desc-inner">
                        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#F5F1E8]/85 max-w-[44ch]">
                          {item.descricao}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            S5 — AVALIAÇÕES REAIS (Paridade Testimonial / SESSÃO-04.mp4)
            ============================================================ */}
        <section
          id="galeria"
          className="py-20 sm:py-28 bg-[var(--color-bg)]"
          onMouseEnter={() => setTestimonialPaused(true)}
          onMouseLeave={() => setTestimonialPaused(false)}
          onFocusCapture={() => setTestimonialPaused(true)}
          onBlurCapture={() => setTestimonialPaused(false)}
        >
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
              {/* Esquerda: Rótulo + texto introdutório no topo | Indicadores + Botões circulares < e > na base */}
              <div className="testimonial-reveal lg:col-span-4 flex flex-col justify-between gap-8">
                <div>
                  <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)]">
                    Avaliações
                  </span>
                  <p className="mt-3.5 text-base sm:text-[18px] leading-[1.55] text-[var(--color-terra)] max-w-[30ch]">
                    Depoimentos reais de hóspedes no Perequê-Açu. Nota máxima no Google Maps.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Indicadores de progresso animados */}
                  <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar avaliação">
                    {AVALIACOES_REAIS.map((rev, idx) => {
                      const isCurrent = idx === slideIdx;
                      return (
                        <button
                          key={rev.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Ver avaliação ${idx + 1} de ${AVALIACOES_REAIS.length}`}
                          onClick={() => {
                            setSlideDir(idx >= slideIdx ? "next" : "prev");
                            setSlideIdx(idx);
                          }}
                          className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                            isCurrent
                              ? "w-10 bg-[var(--color-border-strong)]"
                              : "w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-border-strong)]"
                          }`}
                        >
                          {isCurrent && (
                            <span
                              key={slideIdx}
                              data-paused={testimonialPaused ? "true" : "false"}
                              className="testimonial-progress-bar absolute inset-0 rounded-full bg-[var(--color-verde)]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Avaliação anterior"
                    onClick={() => {
                      setSlideDir("prev");
                      setSlideIdx((i) => (i - 1 + AVALIACOES_REAIS.length) % AVALIACOES_REAIS.length);
                    }}
                    className="w-12 h-12 rounded-full border border-[var(--color-border)] bg-white text-[var(--color-verde)] inline-flex items-center justify-center transition-all duration-200 hover:bg-[var(--color-surface)] hover:border-[var(--color-border-strong)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-2"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Próxima avaliação"
                    onClick={() => {
                      setSlideDir("next");
                      setSlideIdx((i) => (i + 1) % AVALIACOES_REAIS.length);
                    }}
                    className="w-12 h-12 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center transition-all duration-200 hover:bg-[var(--color-verde-soft)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-2"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                  </button>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 min-h-[44px] inline-flex items-center gap-1 text-xs font-medium text-[var(--color-oliva-text)] hover:text-[var(--color-verde)] transition-colors"
                  >
                    <span>Ver no Google</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  </div>
                </div>
              </div>

              {/* Centro: Aspas gigantes (idênticas ao print de SESSÃO-04.mp4) */}
              <div
                aria-hidden="true"
                className="testimonial-reveal hidden lg:flex lg:col-span-2 justify-end items-start pt-1 pr-3"
              >
                <svg
                  viewBox="0 0 64 48"
                  className="w-14 h-11 text-[var(--color-border-strong)] fill-current"
                >
                  <path d="M14.4 48C6.4 48 0 41.6 0 33.2 0 21.8 7.8 9.8 21.4 0l3.8 4.4C17.4 10.6 13.4 17.6 12.6 24h2.6c7.6 0 13.2 5.4 13.2 12.2C28.4 42.8 22.4 48 14.4 48zm35.2 0c-8 0-14.4-6.4-14.4-14.8 0-11.4 7.8-23.4 21.4-33.2l3.8 4.4C52.6 10.6 48.6 17.6 47.8 24h2.6c7.6 0 13.2 5.4 13.2 12.2C63.6 42.8 57.6 48 49.6 48z" />
                </svg>
              </div>

              {/* Direita: Destaque grande + texto do depoimento + avatar com iniciais e nota 5,0 */}
              <div className="testimonial-reveal lg:col-span-6 overflow-hidden">
                {(() => {
                  const item = AVALIACOES_REAIS[slideIdx];
                  return (
                    <article
                      key={item.id}
                      className={slideDir === "next" ? "testimonial-enter-next" : "testimonial-enter-prev"}
                    >
                      <h2 className="font-display font-normal text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.1] tracking-[-0.02em] text-[var(--color-verde)] max-w-[20ch]">
                        {item.destaque}
                      </h2>

                      <p className="mt-5 text-sm sm:text-[15px] leading-[1.72] text-[var(--color-terra)] max-w-[54ch]">
                        {item.texto}
                      </p>

                      <div className="mt-8 flex items-center gap-3.5">
                        <div
                          aria-hidden="true"
                          className="w-11 h-11 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-strong)] text-[var(--color-verde)] font-medium text-sm inline-flex items-center justify-center shrink-0"
                        >
                          {item.iniciais}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[var(--color-verde)]">
                            {item.autor}
                          </p>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[var(--color-terra)]">
                            <Star
                              className="w-3.5 h-3.5 fill-[#C59B43] text-[#C59B43] shrink-0"
                              aria-hidden="true"
                            />
                            <span>({item.nota})</span>
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })()}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            S5a — PERGUNTAS FREQUENTES / FAQ (Paridade SESSÃO-04.mp4)
            ============================================================ */}
        <section id="faq" className="py-16 sm:py-24 bg-[var(--color-bg)]">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12">
              {/* Cabeçalho em 2 colunas (idêntico ao print "Got Questions? We're Here to Help.") */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
                <div className="faq-reveal lg:col-span-7">
                  <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] mb-3">
                    Dúvidas Frequentes
                  </span>
                  <h2 className="font-display font-normal text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-verde)]">
                    Alguma dúvida?
                    <br />
                    Estamos aqui para{" "}
                    <span className="italic font-normal">ajudar.</span>
                  </h2>
                </div>
                <div className="faq-reveal lg:col-span-5 lg:pb-1">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--color-terra)] max-w-[40ch] lg:ml-auto">
                    Respostas diretas sobre reservas no WhatsApp, estacionamento, suítes e localização em Ubatuba.
                  </p>
                </div>
              </div>

              {/* Corpo em 2 colunas: Accordion à esquerda + Foto com cantos suaves à direita */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-6 divide-y divide-[var(--color-border)] border-b border-[var(--color-border)]">
                  {FAQ_ITENS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.pergunta}
                        className="faq-reveal accordion-item"
                        data-open={isOpen ? "true" : "false"}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[60px] py-5 flex items-center justify-between gap-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-2 rounded-md"
                        >
                          <span
                            className={`text-sm sm:text-[15px] leading-snug transition-colors ${
                              isOpen
                                ? "font-semibold text-[var(--color-verde)]"
                                : "font-normal text-[var(--color-terra)] hover:text-[var(--color-verde)]"
                            }`}
                          >
                            {faq.pergunta}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 text-[var(--color-verde)] transition-transform duration-300 ease-out ${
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

                {/* Foto à direita (cantos arredondados suaves idênticos ao print + parallax) */}
                <div className="faq-reveal lg:col-span-6 relative aspect-[4/3] lg:aspect-[5/4.6] w-full rounded-2xl overflow-hidden bg-[#1B241D]">
                  <div className="faq-photo-parallax absolute -inset-y-5 inset-x-0">
                    <img
                      src="/images/estadia/pousada-noite.webp"
                      alt="Pousada Recanto da Aroeira iluminada à noite no Perequê-Açu, Ubatuba - SP"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[52%_42%]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            S5b — LOCALIZAÇÃO NO PEREQUÊ-AÇU + MAPA REAL (UX Editorial)
            ============================================================ */}
        <section id="localizacao" className="py-20 sm:py-28 bg-[var(--color-bg)]">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <span className="block text-xs sm:text-[13px] font-medium text-[var(--color-oliva-text)] mb-3">
                  Localização
                </span>
                <h2 className="font-display font-normal text-[clamp(2.1rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-verde)]">
                  No coração do{" "}
                  <span className="italic font-normal">Perequê-Açu.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] text-[var(--color-terra)] leading-relaxed max-w-[42ch]">
                  Rua residencial tranquila no Perequê-Açu, em Ubatuba, com acesso a pé à praia, mercado e comércio local.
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

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <WhatsAppButton
                    variant="light"
                    hierarchy="primary"
                    size="md"
                    source="localizacao"
                    message="Olá! Gostaria de saber como chegar e consultar datas na Pousada Recanto da Aroeira."
                  />
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between gap-3 min-h-[44px] pl-4 pr-1.5 py-1 rounded-full border border-[var(--color-border-strong)] bg-white text-[13px] font-medium text-[var(--color-verde)] transition-[border-color,background-color,transform] duration-200 ease-out hover:border-[var(--color-verde)] hover:bg-[var(--color-surface)]/55 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-verde)] focus-visible:outline-offset-3"
                  >
                    <span>Ver rota no Google Maps</span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] h-[360px] sm:h-[440px] lg:h-[460px]">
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

        {/* ============================================================
            S6 — RESERVA DIRETA (Paridade Book your escape / SESSAO-03.mp4)
            ============================================================ */}
        <section id="reserva" className="py-16 sm:py-24 bg-[var(--color-bg)]">
          <div className="aroeira-shell">
            <div className="px-2 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
              {/* Esquerda: Cartão verde escuro profundo (sem bordas arredondadas, idêntico ao print) */}
              <div className="reserva-reveal lg:col-span-6 rounded-2xl bg-[#162C22] text-[var(--color-offwhite)] p-8 sm:p-11 lg:p-14 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans font-medium text-xl sm:text-2xl tracking-[-0.015em] text-white">
                    Reserva direta no Perequê-Açu
                  </h3>

                  {/* 2 métricas factuais na mesma hierarquia visual do print */}
                  <div className="mt-8 grid grid-cols-2 gap-6">
                    <div>
                      <span className="block text-xs text-[#F5F1E8]/65">Avaliação Google</span>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                          5,0
                        </span>
                        <span className="text-xs sm:text-sm text-[#F5F1E8]/80">★ nota máxima</span>
                      </div>
                    </div>
                    <div>
                      <span className="block text-xs text-[#F5F1E8]/65">Acomodações</span>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                          Até 10
                        </span>
                        <span className="text-xs sm:text-sm text-[#F5F1E8]/80">hóspedes</span>
                      </div>
                    </div>
                  </div>

                  {/* 2 campos minimalistas com linha inferior e ícone à direita */}
                  <div className="mt-10 space-y-6">
                    <div className="relative border-b border-[#F5F1E8]/35 focus-within:border-white transition-colors">
                      <label htmlFor="wa-dates" className="sr-only">
                        Escolher datas desejadas
                      </label>
                      <input
                        id="wa-dates"
                        type="text"
                        placeholder="Escolher datas (ex.: 12 a 15 de jan)"
                        value={waDates}
                        onChange={(e) => setWaDates(e.target.value)}
                        className="w-full min-h-[48px] bg-transparent pr-9 py-2.5 text-sm sm:text-[15px] text-white placeholder:text-[#F5F1E8]/70 focus:outline-none"
                      />
                      <Calendar
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 stroke-[1.5] text-[#F5F1E8]/75"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="relative border-b border-[#F5F1E8]/35 focus-within:border-white transition-colors">
                      <label htmlFor="wa-cat" className="sr-only">
                        Tipo de acomodação
                      </label>
                      <select
                        id="wa-cat"
                        value={waCat}
                        onChange={(e) => setWaCat(e.target.value)}
                        className="w-full min-h-[48px] appearance-none bg-transparent pr-9 py-2.5 text-sm sm:text-[15px] text-white focus:outline-none cursor-pointer"
                      >
                        {ACOMODACOES.map((a) => (
                          <option
                            key={a.slug}
                            value={a.nome}
                            className="bg-[#162C22] text-white"
                          >
                            {a.nome} ({a.capacidade})
                          </option>
                        ))}
                      </select>
                      <Home
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 stroke-[1.5] text-[#F5F1E8]/75"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                {/* Botão no padrão Print 1 (pílula branca + círculo verde escuro com seta ↗) */}
                <div className="mt-10 pt-2">
                  <a
                    href={buildWhatsAppUrl(customWaMsg, "cta-card")}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-wa-source="cta-card"
                    className="group inline-flex items-center justify-between gap-4 min-h-[50px] w-full sm:w-auto pl-6 pr-1.5 py-1 rounded-full border border-white/80 bg-white text-[var(--color-verde)] text-sm font-medium tracking-[0.02em] transition-[background-color,transform] duration-200 ease-out hover:bg-[var(--color-areia-light)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3"
                  >
                    <span>Consultar agora</span>
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </span>
                  </a>
                </div>
              </div>

              {/* Direita: Bloco editorial limpo (idêntico ao "Klido Forest Chalet / Book your escape.") */}
              <div className="reserva-reveal lg:col-span-6 flex flex-col justify-between gap-10 py-2 lg:pl-8 xl:pl-14">
                <div>
                  <p className="text-sm sm:text-[15px] text-[var(--color-terra)]">
                    Pousada Recanto da Aroeira
                  </p>
                  <h2 className="mt-5 font-display font-normal text-[clamp(2.75rem,5.2vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-[var(--color-verde)]">
                    <span className="block">Reserve seu</span>
                    <span className="italic block">descanso.</span>
                  </h2>
                </div>

                <div className="max-w-[38ch]">
                  <p className="text-sm sm:text-[15px] leading-[1.68] text-[var(--color-terra)]">
                    Atendimento familiar no Perequê-Açu, em Ubatuba — com limpeza elogiada, estacionamento privativo e reserva direta sem intermediários para você aproveitar seus dias na praia com tranquilidade.
                  </p>

                  <div className="mt-6 pt-5 border-t border-[var(--color-border)] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    <a
                      href={buildWhatsAppUrl("Olá! Quero consultar disponibilidade na Pousada Recanto da Aroeira.", "cta-phone")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] font-medium text-[var(--color-verde)] hover:text-[var(--color-verde-soft)] transition-colors"
                    >
                      <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                      <span>{WHATSAPP_DISPLAY}</span>
                    </a>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs uppercase tracking-[0.1em] text-[var(--color-terra)] hover:text-[var(--color-verde)] transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{SITE_CONFIG.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          S7 — RODAPÉ CINEMATOGRÁFICO COM WORDMARK MONUMENTAL "Aroeira" (Paridade SESSÃO-04.mp4)
          ============================================================ */}
      <footer
        id="rodape"
        className="relative w-full overflow-hidden bg-[#070E0A] text-[var(--color-offwhite)]"
      >
        {/* Foto noturna real da pousada ao fundo com vinheta profunda (idêntica à cabana do print) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/estadia/pousada-noite.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-[50%_40%] opacity-50 scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070E0A]/92 via-[#070E0A]/52 to-[#070E0A]/96" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 50% 62%, rgba(7,14,10,0.08) 0%, rgba(7,14,10,0.82) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 aroeira-shell px-5 sm:px-8 md:px-14 pt-20 sm:pt-28 pb-8 sm:pb-10">
          {/* Bloco superior centralizado: Título 2 linhas + parágrafo + botão pílula */}
          <div className="text-center max-w-[780px] mx-auto">
            <h2
              className="footer-reveal font-display font-normal text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.06] tracking-[-0.025em] text-white"
              style={{ textWrap: "balance" }}
            >
              Descubra um descanso
              <br />
              que dá vontade de <span className="italic">ficar</span>
            </h2>
            <p className="footer-reveal mt-5 text-sm sm:text-[15px] leading-[1.68] text-[#F5F1E8]/75 max-w-[54ch] mx-auto">
              Sua próxima estadia no Perequê-Açu, em Ubatuba, com acolhimento familiar, limpeza elogiada nota 5,0 no Google e reserva direta sem intermediários.
            </p>
            <div className="footer-reveal mt-8 flex justify-center">
              <a
                href={buildWhatsAppUrl("Olá! Vim pelo rodapé do site e gostaria de planejar minha estadia na Pousada Recanto da Aroeira.", "footer")}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-source="footer"
                className="group inline-flex items-center justify-between gap-3.5 min-h-[48px] pl-6 pr-1.5 py-1 rounded-full border border-[var(--color-areia)]/75 bg-[var(--color-areia)] text-[var(--color-verde)] text-sm font-medium tracking-[0.02em] transition-[background-color,transform] duration-200 ease-out hover:bg-[var(--color-areia-light)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-areia)] focus-visible:outline-offset-3"
              >
                <span>Planejar sua estadia</span>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[var(--color-verde)] text-[var(--color-offwhite)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                </span>
              </a>
            </div>
          </div>

          {/* Faixa intermediária: Endereço/contato à esquerda + Links horizontais à direita */}
          <div className="footer-reveal mt-16 sm:mt-24 flex flex-col md:flex-row md:items-end justify-between gap-8 text-xs sm:text-[13px] leading-relaxed text-[#F5F1E8]/80">
            <address className="not-italic space-y-0.5">
              <p className="font-medium text-white">Pousada Recanto da Aroeira</p>
              <p>Rua Praia do Puruba, 342</p>
              <p>Perequê-Açu · Ubatuba - SP, 11695-328</p>
              <p>
                WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl("Olá! Gostaria de falar com a Pousada Recanto da Aroeira.", "footer-phone")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[var(--color-areia)] transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
            </address>

            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end"
            >
              <a href="#inicio" className="min-h-[44px] inline-flex items-center hover:text-[var(--color-areia)] transition-colors">
                Início
              </a>
              <a href="#acomodacoes" className="min-h-[44px] inline-flex items-center hover:text-[var(--color-areia)] transition-colors">
                Acomodações
              </a>
              <a href="#atrativos" className="min-h-[44px] inline-flex items-center hover:text-[var(--color-areia)] transition-colors">
                Atrativos
              </a>
              <a href="#faq" className="min-h-[44px] inline-flex items-center hover:text-[var(--color-areia)] transition-colors">
                Dúvidas
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center hover:text-[var(--color-areia)] transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center hover:text-[var(--color-areia)] transition-colors"
              >
                Google Maps
              </a>
            </nav>
          </div>

          {/* Wordmark monumental full-width "Aroeira" (ajuste geométrico perfeito em desktop e mobile) */}
          <div className="mt-4 sm:mt-6 overflow-hidden select-none" aria-hidden="true">
            <svg
              viewBox="0 0 1200 310"
              className="footer-wordmark w-full h-auto block text-white fill-current"
              role="presentation"
            >
              <text
                x="600"
                y="262"
                textAnchor="middle"
                textLength="1180"
                lengthAdjust="spacingAndGlyphs"
                style={{
                  fontFamily: "var(--font-body), 'Jost', system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: "300px",
                  letterSpacing: "-0.03em",
                }}
              >
                Aroeira
              </text>
            </svg>
          </div>

          {/* Barra inferior discreta (idêntica ao print) */}
          <div className="mt-4 pt-5 border-t border-[#F5F1E8]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F5F1E8]/60">
            <p>© 2026 Pousada Recanto da Aroeira. Todos os direitos reservados.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span>Perequê-Açu · Ubatuba - SP</span>
              <span>Nota 5,0 ★ no Google Maps</span>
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

      {/* Botão WhatsApp fixo no mobile (aparece somente ao sair da Hero para manter 1 primário por tela) */}
      <div
        data-nav={navState}
        aria-hidden={navState === "hero"}
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] bg-[var(--color-bg)]/95 backdrop-blur-md border-t border-[var(--color-border)] transition-opacity duration-300 ${
          navState === "hero" ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
        }`}
      >
        <WhatsAppButton
          variant="light"
          hierarchy="primary"
          size="md"
          source="mobile-fixed"
          tabIndex={navState === "hero" ? -1 : 0}
          label="Reservar no WhatsApp"
          message="Olá! Gostaria de consultar disponibilidade na Pousada Recanto da Aroeira."
          className="w-full"
        />
      </div>
    </div>
  );
}
