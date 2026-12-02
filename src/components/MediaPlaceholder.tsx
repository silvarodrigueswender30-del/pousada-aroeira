import React from "react";
import type { MediaSlot } from "@/data/media";

const TONE_MAP = {
  verde: {
    bg: "bg-[#263329]",
    pattern: "radial-gradient(circle at 75% 25%, rgba(120,131,107,0.28), transparent 60%)",
    border: "border-[#D8C9AE]/20",
    text: "text-[#D8C9AE]",
    badge: "bg-[#354638]/90 text-[#F5F1E8] border-[#D8C9AE]/30",
  },
  terra: {
    bg: "bg-[#473B32]",
    pattern: "radial-gradient(circle at 25% 20%, rgba(216,201,174,0.22), transparent 60%)",
    border: "border-[#D8C9AE]/25",
    text: "text-[#F5F1E8]",
    badge: "bg-[#263329]/85 text-[#F5F1E8] border-[#D8C9AE]/30",
  },
  oliva: {
    bg: "bg-[#5B6550]",
    pattern: "radial-gradient(circle at 70% 80%, rgba(53,70,56,0.35), transparent 60%)",
    border: "border-[#F5F1E8]/20",
    text: "text-[#F5F1E8]",
    badge: "bg-[#354638]/90 text-[#F5F1E8] border-[#D8C9AE]/30",
  },
  areia: {
    bg: "bg-[#D8C9AE]",
    pattern: "radial-gradient(circle at 30% 30%, rgba(245,241,232,0.5), transparent 60%)",
    border: "border-[#354638]/20",
    text: "text-[#354638]",
    badge: "bg-[#354638] text-[#F5F1E8] border-[#354638]",
  },
};

interface Props {
  slot: MediaSlot;
  className?: string;
  compact?: boolean;
  hideLabel?: boolean;
  align?: "center" | "top";
}

export function MediaPlaceholder({
  slot,
  className = "",
  compact = false,
  hideLabel = false,
  align = "center",
}: Props) {
  if (slot.src) {
    return (
      <img
        src={slot.src}
        alt={slot.alt}
        className={`w-full h-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }

  const t = TONE_MAP[slot.tone];
  const alignClasses =
    align === "top" ? "justify-start pt-6 sm:pt-10" : "justify-center";
  return (
    <div
      role="img"
      aria-label={slot.alt}
      style={{ backgroundImage: t.pattern }}
      className={`relative w-full h-full overflow-hidden flex flex-col items-center ${alignClasses} text-center select-none border ${t.bg} ${t.border} ${className}`}
    >
      {/* Grade geométrica sutil da paleta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245,241,232,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,241,232,0.25) 1px, transparent 1px)",
          backgroundSize: compact ? "28px 28px" : "48px 48px",
        }}
      />
      {!hideLabel && (
        <div
          className={`relative z-10 max-w-[88%] rounded-xl border px-3.5 py-2 backdrop-blur-xs ${t.badge} ${
            compact ? "text-[11px] leading-snug" : "text-xs sm:text-sm leading-snug"
          }`}
        >
          <span className="font-mono-eyebrow block opacity-80 text-[10px] mb-0.5">
            ESPAÇO PROVISÓRIO · {slot.aspect}
          </span>
          <span className="font-medium">{slot.label}</span>
        </div>
      )}
    </div>
  );
}
