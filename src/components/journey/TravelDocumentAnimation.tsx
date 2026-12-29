"use client";

import { motion } from "motion/react";
import { Plane, Ticket, FileCheck, Hotel, BookOpen } from "lucide-react";
import type { Locale } from "@/data/site";

export function TravelDocumentAnimation({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";

  const items = [
    { icon: BookOpen, label: isPt ? "Passaporte (Ilustrativo)" : "Passport (Illustrative)", delay: 0 },
    { icon: Ticket, label: isPt ? "Cartão de Embarque" : "Boarding Pass", delay: 0.1 },
    { icon: FileCheck, label: isPt ? "Documentação de Visto" : "Visa Documentation", delay: 0.2 },
    { icon: Hotel, label: isPt ? "Reserva de Alojamento" : "Accommodation Card", delay: 0.3 },
  ];

  return (
    <div className="relative rounded-3xl border border-slate-200 bg-[#F5F8FA] p-6 sm:p-8 overflow-hidden">
      <div className="grid grid-cols-2 gap-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20, rotate: idx % 2 === 0 ? -3 : 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: item.delay, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF7900]/10 text-[#FF7900]">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#12344B]">{item.label}</span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-[#159A9A]">
        <Plane className="h-4 w-4 text-[#FF7900]" />
        <span>
          {isPt
            ? "Coordenação prática sem implicar aprovação automática de visto"
            : "Practical coordination without implying automatic visa approval"}
        </span>
      </div>
    </div>
  );
}
