"use client";

import { useState } from "react";
import { AlertCircle, Building2 } from "lucide-react";
import { SITE_CONFIG, type Locale } from "@/data/site";

export function PartnerEnquiryForm({ locale }: { locale: Locale }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!SITE_CONFIG.formConfigured) {
      setSubmitted(true);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      <h3 className="text-xl font-bold text-[#12344B]">
        {locale === "pt" ? "Formulário de Parceria Institucional" : "Institutional Partnership Enquiry"}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder={locale === "pt" ? "Nome da Organização *" : "Organisation Name *"}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
        />
        <select className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B]">
          <option>{locale === "pt" ? "Hospital / Clínica" : "Hospital / Clinic"}</option>
          <option>{locale === "pt" ? "Médico / Especialista" : "Doctor / Specialist"}</option>
          <option>{locale === "pt" ? "Seguradora / Empresa" : "Insurance / Corporate"}</option>
        </select>
        <input
          type="text"
          required
          placeholder={locale === "pt" ? "Pessoa de Contacto *" : "Contact Person *"}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
        />
        <input
          type="email"
          required
          placeholder="Email *"
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
        />
      </div>
      <textarea
        rows={3}
        required
        placeholder={locale === "pt" ? "Proposta de colaboração *" : "Partnership proposal *"}
        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B]"
      />
      {submitted && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <span>
            {locale === "pt"
              ? "Nota de Desenvolvimento: Formulário B2B preparado para integração segura."
              : "Development Notice: B2B form prepared for secure backend integration."}
          </span>
        </div>
      )}
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[#12344B] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0B2235] transition-colors"
      >
        <Building2 className="h-4 w-4" />
        {locale === "pt" ? "Enviar Proposta" : "Submit Proposal"}
      </button>
    </form>
  );
}
