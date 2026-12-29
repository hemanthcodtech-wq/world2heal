"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Locale } from "@/data/site";

export function AccommodationGallery({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";
  const [index, setIndex] = useState(0);

  const slides = [
    {
      img: "/images/about/about-coordinator.jpg",
      title: isPt ? "Apoio Familiar e Acolhimento" : "Family Support & Welcome",
      desc: isPt
        ? "Alojamento coordenado próximo do hospital conforme disponibilidade."
        : "Accommodation coordinated near the hospital subject to availability.",
    },
    {
      img: "/images/travel/airport-assistance.jpg",
      title: isPt ? "Transferes e Mobilidade" : "Transfers & Mobility",
      desc: isPt
        ? "Transporte organizado entre aeroporto, alojamento e hospital."
        : "Organised transport between airport, accommodation, and hospital.",
    },
    {
      img: "/images/about/contact-support.jpg",
      title: isPt ? "Apoio Contínuo no Local" : "Ongoing Local Support",
      desc: isPt
        ? "Equipa de coordenação disponível para orientação prática diária."
        : "Coordination team available for daily practical guidance.",
    },
  ];

  const prev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#0B2235] shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0.4, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.45 }}
            className="relative h-72 sm:h-96 w-full"
          >
            <img
              src={slides[index].img}
              alt={slides[index].title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2235]/90 via-[#0B2235]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-xl font-bold">{slides[index].title}</h3>
              <p className="mt-1 text-sm text-slate-200">{slides[index].desc}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#12344B] shadow-md hover:bg-[#FF7900] hover:text-white transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next"
          className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#12344B] shadow-md hover:bg-[#FF7900] hover:text-white transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Thin Orange Progress Indicator */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-[#FF7900] transition-all duration-300"
          style={{ width: `${((index + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
