"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Stethoscope, ArrowRight } from "lucide-react";
import type { Locale } from "@/data/site";
import { TREATMENTS } from "@/data/treatments";
import { EnquiryDrawer } from "./EnquiryDrawer";

export function DirectoryFallback({
  locale,
  mode,
}: {
  locale: Locale;
  mode: "hospitals" | "doctors";
}) {
  const isPt = locale === "pt";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | undefined>(undefined);

  const openEnquiry = (subject: string) => {
    setSelectedSubject(subject);
    setDrawerOpen(true);
  };

  return (
    <section className="py-16 bg-[#F5F8FA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 text-center max-w-4xl mx-auto space-y-4 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F8FA] text-[#159A9A]">
            {mode === "hospitals" ? (
              <Building2 className="h-7 w-7" />
            ) : (
              <Stethoscope className="h-7 w-7" />
            )}
          </div>
          <h2 className="text-2xl font-extrabold text-[#12344B]">
            {mode === "hospitals"
              ? isPt
                ? "Diretório de Hospitais em Verificação"
                : "Hospital Directory Under Verification"
              : isPt
              ? "Perfis de Especialistas Sob Autorização"
              : "Specialist Profiles Pending Authorisation"}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            {mode === "hospitals"
              ? isPt
                ? "Publicamos nomes, logótipos e acreditações de hospitais na Índia apenas após verificação formal e autorização expressa. Entretanto, explore abaixo as especialidades coordenadas e solicite orientação personalizada."
                : "We publish hospital names, logos, and accreditations in India only after formal verification and express permission. Meanwhile, explore our coordinated specialities below and request personalised guidance."
              : isPt
              ? "Publicamos perfis individuais de médicos apenas mediante consentimento e verificação de credenciais. Explore as áreas médicas abaixo para solicitar avaliação."
              : "We publish individual doctor profiles only upon consent and credential verification. Explore the medical areas below to request an evaluation."}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                openEnquiry(
                  mode === "hospitals"
                    ? isPt
                      ? "Coordenação Hospitalar na Índia"
                      : "Hospital Coordination in India"
                    : isPt
                    ? "Consulta com Especialista na Índia"
                    : "Specialist Consultation in India"
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-3 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
            >
              {isPt ? "Solicitar Coordenação" : "Request Coordination"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Speciality Exploration Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TREATMENTS.slice(0, 8).map((t) => (
            <div
              key={t.slug}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <h3 className="text-lg font-bold text-[#12344B]">{t.title[locale]}</h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">{t.shortDesc[locale]}</p>
              </div>
              <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-100">
                <Link
                  href={`/${locale}/treatments/${t.slug}/`}
                  className="text-xs font-semibold text-[#159A9A] hover:underline"
                >
                  {isPt ? "Detalhes" : "Details"}
                </Link>
                <button
                  type="button"
                  onClick={() => openEnquiry(t.title[locale])}
                  className="text-xs font-semibold text-[#FF7900] hover:underline"
                >
                  {isPt ? "Solicitar" : "Enquire"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <EnquiryDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        locale={locale}
        subject={selectedSubject}
      />
    </section>
  );
}
