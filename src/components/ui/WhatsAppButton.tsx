"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { SITE_CONFIG, type Locale } from "@/data/site";

export function WhatsAppButton({ locale }: { locale: Locale }) {
  const label = locale === "pt" ? "Falar no WhatsApp" : "Chat on WhatsApp";
  const pendingLabel =
    locale === "pt"
      ? "WhatsApp oficial em configuração"
      : "Official WhatsApp pending configuration";

  if (!SITE_CONFIG.whatsappConfigured || !SITE_CONFIG.whatsappNumber) {
    return (
      <div className="fixed bottom-5 right-5 z-40 group">
        <button
          type="button"
          disabled
          aria-label={pendingLabel}
          title={pendingLabel}
          className="flex h-13 w-13 items-center justify-center rounded-full bg-[#12344B]/85 text-white/70 shadow-lg backdrop-blur-sm cursor-not-allowed border border-white/15"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
        <span className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#0B2235] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          {pendingLabel}
        </span>
      </div>
    );
  }

  const message = encodeURIComponent(
    locale === "pt"
      ? "Olá World2Heal, gostaria de obter informações sobre coordenação de viagem médica."
      : "Hello World2Heal, I would like information about medical travel coordination."
  );

  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.4 }}
      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-40 group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 transition-transform"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#0B2235] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </motion.a>
  );
}
