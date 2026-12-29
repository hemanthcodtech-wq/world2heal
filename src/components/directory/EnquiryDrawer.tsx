"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, AlertCircle, Send } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG, type Locale } from "@/data/site";

interface EnquiryDrawerProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  subject?: string;
}

export function EnquiryDrawer({ open, onClose, locale, subject }: EnquiryDrawerProps) {
  const isPt = locale === "pt";
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!SITE_CONFIG.formConfigured) {
      setSubmitted(true);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex justify-end items-end sm:items-stretch">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B2235]/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={isPt ? "Pedido de Informação" : "Enquiry Drawer"}
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg bg-white p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] sm:max-h-screen rounded-t-3xl sm:rounded-none"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF7900]">
                  World2Heal
                </span>
                <h2 className="text-xl font-extrabold text-[#12344B]">
                  {isPt ? "Solicitar Coordenação" : "Request Coordination"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {subject && (
              <div className="mt-4 rounded-xl bg-[#F5F8FA] px-4 py-2.5 text-xs font-semibold text-[#12344B]">
                {isPt ? "Área selecionada: " : "Selected area: "}
                <span className="text-[#FF7900]">{subject}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                type="text"
                required
                placeholder={isPt ? "Nome Completo *" : "Full Name *"}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
              />
              <input
                type="text"
                required
                defaultValue="Angola"
                placeholder={isPt ? "País *" : "Country *"}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
              />
              <input
                type="tel"
                required
                placeholder={isPt ? "Telefone / WhatsApp *" : "Phone / WhatsApp *"}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
              />
              <input
                type="email"
                placeholder={isPt ? "Email (Opcional)" : "Email (Optional)"}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
              />
              <textarea
                rows={3}
                required
                placeholder={
                  isPt
                    ? "Breve descrição (não envie relatórios médicos aqui) *"
                    : "Brief non-sensitive enquiry (do not attach medical reports) *"
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
              />
              <label className="flex items-start gap-2.5 text-xs text-[#475569]">
                <input type="checkbox" required className="mt-0.5 h-4 w-4 rounded border-slate-300" />
                <span>
                  {isPt
                    ? "Aceito a Política de Privacidade e o Aviso de Consentimento."
                    : "I accept the Privacy Policy and Patient Consent Notice."}
                </span>
              </label>

              {submitted && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                  <span>
                    {isPt
                      ? "Nota de Desenvolvimento: Formulário de demonstração preparado para integração segura."
                      : "Development Notice: Demonstration form prepared for secure backend integration."}
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF7900] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
              >
                <Send className="h-4 w-4" />
                {isPt ? "Enviar Pedido" : "Submit Enquiry"}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
