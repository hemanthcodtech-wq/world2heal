"use client";

import { motion } from "motion/react";
import { Building2, Clock, FileText } from "lucide-react";
import type { Locale } from "@/data/site";

export function TreatmentCardStack({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";

  const options = [
    {
      title: isPt ? "Opção Hospitalar A" : "Hospital Option A",
      spec: isPt ? "Especialidade Selecionada" : "Selected Speciality",
      stay: isPt ? "Estadia estimada pelo hospital" : "Hospital-estimated stay",
    },
    {
      title: isPt ? "Opção Hospitalar B" : "Hospital Option B",
      spec: isPt ? "Equipa Multidisciplinar" : "Multidisciplinary Team",
      stay: isPt ? "Estimativa indicativa" : "Indicative estimate",
    },
    {
      title: isPt ? "Opção Hospitalar C" : "Hospital Option C",
      spec: isPt ? "Plano de Coordenação" : "Coordination Plan",
      stay: isPt ? "Requisitos logísticos" : "Logistical requirements",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {options.map((opt, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 28, rotate: idx === 0 ? -2 : idx === 2 ? 2 : 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <Building2 className="h-5 w-5 text-[#FF7900]" />
            <span className="rounded-full bg-[#F5F8FA] px-3 py-1 text-[11px] font-semibold text-[#12344B]">
              {isPt ? "Ilustrativo" : "Illustrative"}
            </span>
          </div>
          <h3 className="text-lg font-bold text-[#12344B]">{opt.title}</h3>
          <div className="mt-4 space-y-2.5 text-xs text-[#475569]">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#159A9A]" />
              <span>{opt.spec}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#FF7900]" />
              <span>{opt.stay}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
