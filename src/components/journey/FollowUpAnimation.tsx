"use client";

import { motion } from "motion/react";
import { CalendarCheck, MessageSquare, CheckCircle2 } from "lucide-react";
import type { Locale } from "@/data/site";

export function FollowUpAnimation({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl border border-slate-200 bg-[#F5F8FA] p-6 sm:p-10">
      <div className="overflow-hidden rounded-2xl shadow-md">
        <img
          src="/images/about/contact-support.jpg"
          alt="Follow-up Coordination"
          className="h-64 w-full object-cover"
        />
      </div>

      <div className="space-y-4">
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 rounded-2xl bg-white p-4 border border-slate-200 shadow-sm"
        >
          <CalendarCheck className="h-5 w-5 text-[#FF7900] shrink-0" />
          <span className="text-sm font-semibold text-[#12344B]">
            {isPt ? "Coordenação de Seguimento à Distância" : "Remote Follow-up Coordination"}
          </span>
        </motion.div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3 rounded-2xl bg-white p-4 border border-slate-200 shadow-sm"
        >
          <MessageSquare className="h-5 w-5 text-[#159A9A] shrink-0" />
          <span className="text-sm font-semibold text-[#12344B]">
            {isPt ? "Partilha de Resumos Clínicos" : "Clinical Summary Sharing"}
          </span>
        </motion.div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-3 rounded-2xl bg-[#12344B] p-4 text-white shadow-sm"
        >
          <CheckCircle2 className="h-5 w-5 text-[#FF7900] shrink-0" />
          <span className="text-sm font-semibold">
            {isPt ? "Jornada de Coordenação Concluída" : "Coordination Journey Completed"}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
