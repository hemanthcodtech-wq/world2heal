"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { Locale } from "@/data/site";

export function HospitalStorytelling({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";
  const [activeScene, setActiveScene] = useState(0);

  const scenes = [
    {
      title: isPt ? "Cena 1 — Chegada ao Hospital" : "Scene 1 — Hospital Arrival",
      desc: isPt
        ? "Orientação na chegada ao hospital e confirmação das consultas agendadas."
        : "Orientation upon hospital arrival and confirmation of scheduled appointments.",
      img: "/images/treatments/cardiology.jpg",
    },
    {
      title: isPt ? "Cena 2 — Coordenação de Admissão" : "Scene 2 — Admission Coordination",
      desc: isPt
        ? "Apoio nos procedimentos administrativos e documentação hospitalar."
        : "Support with administrative procedures and hospital admission paperwork.",
      img: "/images/treatments/diagnostics.jpg",
    },
    {
      title: isPt ? "Cena 3 — Apoio ao Paciente e Família" : "Scene 3 — Patient & Family Support",
      desc: isPt
        ? "Comunicação contínua e apoio linguístico onde disponível."
        : "Ongoing communication and language assistance where available.",
      img: "/images/about/about-coordinator.jpg",
    },
    {
      title: isPt ? "Cena 4 — Coordenação de Alta" : "Scene 4 — Discharge Coordination",
      desc: isPt
        ? "Organização dos resumos clínicos e preparação para o regresso."
        : "Organising clinical summaries and preparing for the return journey.",
      img: "/images/treatments/second-opinions.jpg",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 lg:sticky lg:top-32">
        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
          <img
            src={scenes[activeScene].img}
            alt={scenes[activeScene].title}
            className="h-72 sm:h-96 w-full object-cover transition-all duration-500"
          />
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4">
        {scenes.map((scene, idx) => {
          const isActive = activeScene === idx;
          return (
            <motion.button
              key={idx}
              type="button"
              onClick={() => setActiveScene(idx)}
              onViewportEnter={() => setActiveScene(idx)}
              viewport={{ amount: 0.6 }}
              className={`w-full text-left rounded-2xl border p-6 transition-all ${
                isActive
                  ? "border-[#FF7900] bg-white shadow-md"
                  : "border-slate-200 bg-[#F5F8FA] opacity-80 hover:opacity-100"
              }`}
            >
              <h3 className="text-base sm:text-lg font-bold text-[#12344B]">{scene.title}</h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">{scene.desc}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
