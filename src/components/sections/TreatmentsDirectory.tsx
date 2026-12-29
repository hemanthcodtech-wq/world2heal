"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import type { Locale } from "@/data/site";
import { TREATMENTS } from "@/data/treatments";

export function TreatmentsDirectory({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: locale === "pt" ? "Todas" : "All" },
    { id: "surgical", label: locale === "pt" ? "Cirúrgicas" : "Surgical" },
    { id: "medical", label: locale === "pt" ? "Médicas" : "Medical" },
    { id: "specialty", label: locale === "pt" ? "Especialidades" : "Specialties" },
    { id: "diagnostic", label: locale === "pt" ? "Diagnóstico" : "Diagnostics" },
  ];

  const filtered = TREATMENTS.filter((t) => {
    const matchesCategory = category === "all" || t.category === category;
    const matchesQuery =
      t.title[locale].toLowerCase().includes(query.toLowerCase()) ||
      t.shortDesc[locale].toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={locale === "pt" ? "Pesquisar especialidade..." : "Search speciality..."}
            className="w-full rounded-full border border-slate-300 bg-white pl-11 pr-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                category === cat.id
                  ? "bg-[#FF7900] text-white"
                  : "bg-white border border-slate-200 text-[#12344B] hover:border-[#FF7900]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <Link
            key={t.slug}
            href={`/${locale}/treatments/${t.slug}/`}
            data-cursor="explore"
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-[#FF7900]/40 transition-all"
          >
            <div>
              <div className="h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={t.image || "/images/hero/hero-consultation.jpg"}
                  alt={t.title[locale]}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 pb-0">
                <h2 className="text-xl font-bold text-[#12344B] group-hover:text-[#FF7900] transition-colors">
                  {t.title[locale]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{t.shortDesc[locale]}</p>
              </div>
            </div>
            <div className="p-6 pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#159A9A] group-hover:text-[#FF7900]">
              <span>{locale === "pt" ? "Ver Detalhes" : "View Details"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center py-12 text-sm text-[#475569]">
          {locale === "pt" ? "Nenhuma especialidade encontrada." : "No specialities found."}
        </p>
      )}
    </div>
  );
}
