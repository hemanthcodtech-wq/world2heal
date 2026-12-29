"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Locale } from "@/data/site";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";

const COLUMN_IMAGES = [
  ["/images/treatments/cardiology.jpg", "/images/treatments/diagnostics.jpg"],
  ["/images/about/about-coordinator.jpg", "/images/hero/hero-consultation.jpg"],
  ["/images/treatments/oncology.jpg", "/images/treatments/orthopaedics.jpg"],
  ["/images/travel/airport-assistance.jpg", "/images/treatments/nephrology.jpg"],
  ["/images/treatments/neurosciences.jpg", "/images/treatments/second-opinions.jpg"],
];

export function HospitalHero({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0B2235] py-20 sm:py-28 text-white">
      {/* 5-Column Vertical Marquee Background */}
      <div
        className="pointer-events-none absolute inset-0 grid grid-cols-3 sm:grid-cols-5 gap-3 px-3 opacity-35"
        aria-hidden="true"
      >
        {COLUMN_IMAGES.map((col, colIdx) => {
          const isOdd = colIdx % 2 === 0;
          return (
            <div key={colIdx} className="overflow-hidden h-full">
              <div
                className={`flex flex-col gap-3 ${
                  paused ? "" : isOdd ? "animate-[marqueeUp_40s_linear_infinite]" : "animate-[marqueeDown_40s_linear_infinite]"
                }`}
              >
                {[...col, ...col].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="h-48 w-full rounded-2xl object-cover"
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/90 via-[#0B2235]/70 to-[#0B2235]/40" />

      <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF7900]">
          {isPt ? "Rede Hospitalar na Índia" : "Healthcare Network in India"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl leading-tight">
          {isPt
            ? "Descubra Unidades de Saúde na Índia."
            : "Discover Healthcare Facilities Across India."}
        </h1>
        <p className="text-base sm:text-lg text-slate-200 max-w-2xl">
          {isPt
            ? "Coordenamos o encaminhamento para hospitais multidisciplinares selecionados na Índia, com informação transparente e apoio dedicado."
            : "We coordinate routing to selected multidisciplinary hospitals in India, with transparent information and dedicated support."}
        </p>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span>{paused ? (isPt ? "Retomar" : "Resume") : isPt ? "Pausar Animação" : "Pause Motion"}</span>
        </button>
      </PageHeroAnimator>
    </section>
  );
}
