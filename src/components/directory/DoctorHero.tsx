"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Locale } from "@/data/site";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";

const PORTRAITS = [
  "/images/treatments/cardiology.jpg",
  "/images/treatments/oncology.jpg",
  "/images/treatments/orthopaedics.jpg",
  "/images/treatments/neurosciences.jpg",
  "/images/treatments/nephrology.jpg",
  "/images/treatments/second-opinions.jpg",
];

export function DoctorHero({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0B2235] py-20 sm:py-28 text-white">
      {/* 2-Row Opposite-Direction Horizontal Marquee */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 opacity-30" aria-hidden="true">
        <div className="flex gap-4 overflow-hidden">
          <div className={`flex gap-4 shrink-0 ${paused ? "" : "animate-[marqueeLeft_45s_linear_infinite]"}`}>
            {[...PORTRAITS, ...PORTRAITS].map((src, i) => (
              <img key={i} src={src} alt="" className="h-36 w-56 rounded-2xl object-cover" />
            ))}
          </div>
        </div>
        <div className="flex gap-4 overflow-hidden">
          <div className={`flex gap-4 shrink-0 ${paused ? "" : "animate-[marqueeRight_45s_linear_infinite]"}`}>
            {[...PORTRAITS.slice().reverse(), ...PORTRAITS.slice().reverse()].map((src, i) => (
              <img key={i} src={src} alt="" className="h-36 w-56 rounded-2xl object-cover" />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/90 via-[#0B2235]/70 to-[#0B2235]/40" />

      <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF7900]">
          {isPt ? "Especialistas Médicos" : "Medical Specialists"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl leading-tight">
          {isPt
            ? "Ligamos Si à Experiência Médica."
            : "Connecting You With Medical Expertise."}
        </h1>
        <p className="text-base sm:text-lg text-slate-200 max-w-2xl">
          {isPt
            ? "Coordenamos avaliações clínicas com especialistas em hospitais selecionados na Índia."
            : "We coordinate clinical reviews with specialists at selected hospitals in India."}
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
