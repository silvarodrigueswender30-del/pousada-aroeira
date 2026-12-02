import React from "react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

interface Props {
  label?: string;
  message: string;
  source: string;
  /** primary = Areia com texto Verde; secondary = contorno; tertiary = link com seta */
  hierarchy?: "primary" | "secondary" | "tertiary";
  /** surface = onde o botão vive (light = fundo claro, dark = fundo escuro) */
  variant: "light" | "dark";
  className?: string;
  size?: "md" | "lg";
  tabIndex?: number;
}

export function WhatsAppButton({
  label = "Reservar no WhatsApp",
  message,
  source,
  hierarchy = "primary",
  variant,
  className = "",
  size = "md",
  tabIndex,
}: Props) {
  const isLg = size === "lg";
  const pillSize = isLg
    ? "min-h-[48px] pl-5 pr-1.5 py-1 gap-3.5 text-[13px] sm:text-sm"
    : "min-h-[44px] pl-4 pr-1.5 py-1 gap-3 text-[13px]";

  const circleSize = isLg ? "w-9 h-9" : "w-8 h-8";

  const surfaceCls =
    variant === "dark"
      ? hierarchy === "secondary"
        ? "border border-[#F5F1E8]/45 bg-[#0B110D]/35 text-[var(--color-offwhite)] backdrop-blur-xs hover:border-[var(--color-offwhite)] hover:bg-[#0B110D]/55 focus-visible:outline-[var(--color-areia)]"
        : "border border-[var(--color-areia)]/70 bg-[var(--color-areia)] text-[var(--color-verde)] hover:bg-[var(--color-areia-light)] focus-visible:outline-[var(--color-areia)]"
      : "border border-[var(--color-border-strong)] bg-white text-[var(--color-verde)] hover:border-[var(--color-verde)] hover:bg-[var(--color-surface)]/55 focus-visible:outline-[var(--color-verde)]";

  const circleSurfaceCls =
    variant === "dark" && hierarchy === "secondary"
      ? "bg-[var(--color-areia)] text-[var(--color-verde)]"
      : "bg-[var(--color-verde)] text-[var(--color-offwhite)]";

  return (
    <a
      href={buildWhatsAppUrl(message, source)}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-source={source}
      data-btn-hierarchy={hierarchy}
      tabIndex={tabIndex}
      className={`group inline-flex items-center justify-between rounded-full font-medium tracking-[0.01em] whitespace-nowrap transition-[border-color,background-color,transform] duration-200 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 ${pillSize} ${surfaceCls} ${className}`}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`${circleSize} rounded-full shrink-0 inline-flex items-center justify-center transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${circleSurfaceCls}`}
      >
        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
      </span>
    </a>
  );
}
