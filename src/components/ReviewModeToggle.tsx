"use client";
import { useEffect, useState } from "react";

export function ReviewModeToggle() {
  const [showControl, setShowControl] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("revisao") === "1") {
      setShowControl(true);
      setActive(true);
      document.documentElement.classList.add("review-mode");
    }
  }, []);

  if (!showControl) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const next = !active;
        setActive(next);
        document.documentElement.classList.toggle("review-mode", next);
      }}
      className="fixed bottom-20 left-4 z-50 rounded-full bg-[#473B32] text-[#F5F1E8] px-4 py-2 text-xs font-mono-eyebrow shadow-lg border border-[#D8C9AE]/40"
    >
      {active ? "Modo Revisão: LIGADO" : "Modo Revisão: DESLIGADO"}
    </button>
  );
}
