"use client";

import { motion } from "motion/react";
import { Video, Calendar, FileCheck2 } from "lucide-react";
import type { Locale } from "@/data/site";

export function ConsultationAnimation({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";

  return (
    <div className="relative flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-[#0B2235] p-6 sm:p-8 text-white overflow-hidden">
      {/* Main Video Consultation Window */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#12344B] shadow-2xl"
      >
        <img
          src="/images/treatments/second-opinions.jpg"
          alt="Specialist Review"
          className="h-52 w-full object-cover"
        />
        <div className="flex items-center justify-between px-4 py-3 bg-[#0B2235]/90">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold">
              {isPt ? "Revisão Clínica Ilustrativa" : "Illustrative Clinical Review"}
            </span>
          </div>
          <Video className="h-4 w-4 text-[#FF7900]" />
        </div>
      </motion.div>

      {/* Overlapping Specialist & Appointment Cards */}
      <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-3">
        <motion.div
          initial={{ x: -24, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm"
        >
          <FileCheck2 className="h-4 w-4 text-[#FF7900] mb-1" />
          <div className="text-xs font-bold">{isPt ? "Parecer Médico" : "Medical Review"}</div>
          <div className="text-[11px] text-slate-300">
            {isPt ? "Avaliação por equipa selecionada" : "Selected team evaluation"}
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 24, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm"
        >
          <Calendar className="h-4 w-4 text-[#159A9A] mb-1" />
          <div className="text-xs font-bold">{isPt ? "Agendamento" : "Appointment"}</div>
          <div className="text-[11px] text-slate-300">
            {isPt ? "Coordenação de consulta" : "Consultation coordination"}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
