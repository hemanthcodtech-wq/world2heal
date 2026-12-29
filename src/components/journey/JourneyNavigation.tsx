"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { Locale } from "@/data/site";

interface Chapter {
  id: string;
  label: Record<Locale, string>;
}

const CHAPTERS: Chapter[] = [
  { id: "before-travel", label: { pt: "Antes da Viagem", en: "Before You Travel" } },
  { id: "welcome-india", label: { pt: "Bem-vindo à Índia", en: "Welcome to India" } },
  { id: "healthcare-journey", label: { pt: "Jornada Hospitalar", en: "Your Healthcare Journey" } },
  { id: "return-followup", label: { pt: "Regresso & Seguimento", en: "Return & Follow-up" } },
];

export function JourneyNavigation({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(CHAPTERS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Journey Chapters"
      className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:justify-center lg:gap-8 lg:px-8 no-scrollbar">
        {CHAPTERS.map((ch) => {
          const isActive = active === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollTo(ch.id)}
              className={`relative whitespace-nowrap px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                isActive ? "text-[#FF7900]" : "text-[#12344B]/70 hover:text-[#12344B]"
              }`}
            >
              {ch.label[locale]}
              {isActive && (
                <motion.div
                  layoutId="journey-nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF7900]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
