"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/data/site";

interface Step {
  num: string;
  title: string;
  desc: string;
}

export function HomeHowItWorks({
  locale,
  eyebrow,
  title,
  subtitle,
  cta,
  steps,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  steps: Step[];
}) {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 sm:py-28 bg-[#F5F8FA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
            {eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">{title}</h2>
          <p className="text-base text-[#475569]">{subtitle}</p>
        </div>

        {/* Interactive Step Selector Bar with Animated Progress Line */}
        <div className="relative mx-auto max-w-4xl mb-10">
          <div className="hidden sm:block absolute top-5 left-6 right-6 h-0.5 bg-slate-200">
            <motion.div
              className="h-full bg-[#FF7900]"
              animate={{ width: `${(active / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4">
            {steps.map((step, idx) => {
              const isActive = active === idx;
              const isDone = idx <= active;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className="group flex flex-col items-center gap-2 text-center focus:outline-none"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold transition-all duration-300 ${
                      isActive
                        ? "bg-[#FF7900] text-white scale-110 shadow-lg shadow-[#FF7900]/30"
                        : isDone
                        ? "bg-[#12344B] text-white"
                        : "bg-white border border-slate-300 text-[#12344B] group-hover:border-[#FF7900]"
                    }`}
                  >
                    {step.num}
                  </div>
                  <span
                    className={`text-[11px] sm:text-xs font-semibold line-clamp-1 transition-colors ${
                      isActive ? "text-[#FF7900]" : "text-[#475569]"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Spotlight Card */}
        <div className="mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-md text-center space-y-4"
            >
              <span className="inline-block rounded-full bg-[#FF7900]/10 px-4 py-1 text-xs font-extrabold text-[#FF7900]">
                {steps[active].num} / 0{steps.length}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#12344B]">
                {steps[active].title}
              </h3>
              <p className="text-sm sm:text-base text-[#475569] max-w-xl mx-auto leading-relaxed">
                {steps[active].desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 text-center">
          <Link
            href={`/${locale}/contact/`}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#FF7900]/25 hover:bg-[#E56B00] hover:-translate-y-0.5 transition-all"
          >
            {cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
