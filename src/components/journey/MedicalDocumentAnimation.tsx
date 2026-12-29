"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, ShieldCheck, ScanLine, FlaskConical, Pill } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import type { Locale } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export function MedicalDocumentAnimation({ locale }: { locale: Locale }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const checkRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const check = checkRef.current;
      if (check) {
        const len = check.getTotalLength();
        gsap.set(check, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 40%",
          scrub: 0.8,
        },
      });

      tl.fromTo(".doc-folder", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4 })
        .to(".doc-sheet-1", { x: 0, y: 18, rotation: 0, scale: 0.85, opacity: 0.2, duration: 0.5 }, 0.2)
        .to(".doc-sheet-2", { x: 0, y: 18, rotation: 0, scale: 0.85, opacity: 0.2, duration: 0.5 }, 0.35)
        .to(".doc-sheet-3", { x: 0, y: 18, rotation: 0, scale: 0.85, opacity: 0.2, duration: 0.5 }, 0.5)
        .to(".doc-sheet-4", { x: 0, y: 18, rotation: 0, scale: 0.85, opacity: 0.2, duration: 0.5 }, 0.65)
        .fromTo(".doc-shield", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4 }, 0.9);

      if (check) {
        tl.to(check, { strokeDashoffset: 0, duration: 0.4 }, 1.0);
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const docs = [
    { cls: "doc-sheet-1 -translate-x-20 -translate-y-12 -rotate-12", icon: FileText, label: locale === "pt" ? "Relatório Médico" : "Medical Report" },
    { cls: "doc-sheet-2 translate-x-20 -translate-y-14 rotate-12", icon: ScanLine, label: locale === "pt" ? "Exame Diagnóstico" : "Diagnostic Scan" },
    { cls: "doc-sheet-3 -translate-x-16 translate-y-10 rotate-6", icon: FlaskConical, label: locale === "pt" ? "Análises Clínicas" : "Blood Test" },
    { cls: "doc-sheet-4 translate-x-16 translate-y-12 -rotate-6", icon: Pill, label: locale === "pt" ? "Prescrição" : "Prescription" },
  ];

  return (
    <div
      ref={containerRef}
      className="relative flex h-80 sm:h-96 items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-[#F5F8FA] p-6"
    >
      {/* Floating Illustrative Documents */}
      {docs.map((d, i) => {
        const Icon = d.icon;
        return (
          <div
            key={i}
            className={`absolute z-10 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-md ${d.cls}`}
          >
            <Icon className="h-4 w-4 text-[#FF7900]" />
            <span className="text-xs font-semibold text-[#12344B]">{d.label}</span>
          </div>
        );
      })}

      {/* Central Orange & White Folder */}
      <div className="doc-folder relative z-20 flex h-36 w-48 flex-col items-center justify-center rounded-2xl border-2 border-[#FF7900] bg-white shadow-xl">
        <div className="absolute -top-3 left-4 h-4 w-16 rounded-t-lg bg-[#FF7900]" />
        <div className="doc-shield flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#159A9A]/10 text-[#159A9A]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              ref={checkRef}
              d="M5 13l4 4L19 7"
              stroke="#FF7900"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
