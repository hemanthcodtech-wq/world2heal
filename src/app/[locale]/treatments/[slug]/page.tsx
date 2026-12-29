import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  HeartHandshake,
  Info,
  Languages,
  PlaneTakeoff,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { LOCALES, type Locale } from "@/data/site";
import { TREATMENTS } from "@/data/treatments";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const t of TREATMENTS) {
      params.push({ locale, slug: t.slug });
    }
  }
  return params;
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const treatment = TREATMENTS.find((t) => t.slug === slug) ?? TREATMENTS[0];
  const isPt = locale === "pt";

  const whyIndiaItems = [
    {
      icon: Languages,
      title: isPt ? "Apoio em Português e Inglês" : "Portuguese & English Support",
      desc: isPt
        ? "Comunicação clara com a nossa equipa e apoio linguístico coordenado onde disponível."
        : "Clear communication with our team and coordinated language support where available.",
    },
    {
      icon: ShieldCheck,
      title: isPt ? "Departamentos Internacionais" : "International Patient Departments",
      desc: isPt
        ? "Hospitais selecionados na Índia com equipas dedicadas ao acolhimento internacional."
        : "Selected hospitals in India with dedicated teams for international patients.",
    },
    {
      icon: Stethoscope,
      title: isPt ? "Especialistas Experientes" : "Experienced Specialists",
      desc: isPt
        ? "Acesso coordenado a equipas médicas multidisciplinares na especialidade."
        : "Coordinated access to multidisciplinary medical teams in this speciality.",
    },
    {
      icon: HeartHandshake,
      title: isPt ? "Coordenador Dedicado" : "Dedicated Care Coordinator",
      desc: isPt
        ? "Um ponto de contacto pessoal antes, durante e após a sua viagem."
        : "A personal point of contact before, during, and after your journey.",
    },
    {
      icon: FileCheck2,
      title: isPt ? "Estimativas Transparentes" : "Transparent Estimates",
      desc: isPt
        ? "Partilha clara das estimativas fornecidas pelos hospitais antes de decidir."
        : "Clear sharing of hospital-provided cost estimates before you decide.",
    },
    {
      icon: Compass,
      title: isPt ? "Acompanhamento Completo" : "End-to-End Guidance",
      desc: isPt
        ? "Orientação prática sobre documentação, visto médico, voos e alojamento."
        : "Practical guidance on documentation, medical visas, flights, and stays.",
    },
  ];

  const journeyPhases = [
    {
      phase: isPt ? "Antes de Viajar" : "Before You Travel",
      badge: isPt ? "Etapas 1–3" : "Steps 1–3",
      steps: [
        {
          n: "01",
          t: isPt ? "Contacto e Consentimento" : "Enquiry & Consent",
          d: isPt
            ? "Partilha inicial das suas necessidades e registo do seu consentimento."
            : "Initial sharing of your needs and recording of your consent.",
        },
        {
          n: "02",
          t: isPt ? "Revisão Hospitalar" : "Hospital Review",
          d: isPt
            ? "Encaminhamento dos relatórios clínicos disponíveis para equipas na Índia."
            : "Routing of available clinical reports to specialist teams in India.",
        },
        {
          n: "03",
          t: isPt ? "Opções, Estimativa e Visto" : "Options, Estimate & Visa",
          d: isPt
            ? "Apresentação de opções, estimativas e apoio com carta-convite para visto médico."
            : "Presentation of options, estimates, and medical visa invitation letter support.",
        },
      ],
    },
    {
      phase: isPt ? "Na Índia" : "In India",
      badge: isPt ? "Etapas 4–5" : "Steps 4–5",
      steps: [
        {
          n: "04",
          t: isPt ? "Chegada e Receção" : "Arrival & Reception",
          d: isPt
            ? "Receção no aeroporto, transferes e instalação no alojamento escolhido."
            : "Airport pick-up, transfers, and settling into your chosen accommodation.",
        },
        {
          n: "05",
          t: isPt ? "Consultas e Cuidados" : "Consultations & Care",
          d: isPt
            ? "Orientação nas consultas hospitalares e coordenação logística local."
            : "Guidance at hospital appointments and local logistical coordination.",
        },
      ],
    },
    {
      phase: isPt ? "Regresso a Casa" : "Going Home",
      badge: isPt ? "Etapa 6" : "Step 6",
      steps: [
        {
          n: "06",
          t: isPt ? "Alta e Seguimento" : "Discharge & Follow-up",
          d: isPt
            ? "Organização dos resumos clínicos e coordenação de seguimento à distância."
            : "Organising clinical summaries and coordinating remote follow-up where applicable.",
        },
      ],
    },
  ];

  return (
    <div className="bg-white">
      {/* Breadcrumb + Hero */}
      <section className="bg-[#0B2235] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
            <Link href={`/${locale}/`} className="hover:text-[#FF7900]">
              {isPt ? "Início" : "Home"}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/treatments/`} className="hover:text-[#FF7900]">
              {isPt ? "Tratamentos" : "Treatments"}
            </Link>
            <span>/</span>
            <span className="text-white font-medium">{treatment.title[locale]}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <PageHeroAnimator className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FF7900]/15 border border-[#FF7900]/40 px-3.5 py-1 text-xs font-semibold text-[#FF7900]">
                {isPt ? "Índia • Coordenação Internacional" : "India • International Coordination"}
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
                {treatment.title[locale]}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {treatment.overview[locale]}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={`/${locale}/contact/`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
                >
                  {isPt ? "Obter Assistência Médica" : "Get Medical Assistance"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${locale}/how-it-works/`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  {isPt ? "Como Funciona" : "How It Works"}
                </Link>
              </div>
            </PageHeroAnimator>

            <div className="lg:col-span-5">
              <img
                src={treatment.image || "/images/hero/hero-consultation.jpg"}
                alt={treatment.title[locale]}
                className="h-72 sm:h-80 w-full rounded-3xl object-cover shadow-2xl border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Procedures & Hospital Review */}
      <section className="py-16 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <ClipboardList className="h-6 w-6 text-[#FF7900]" />
              <h2 className="text-2xl font-extrabold text-[#12344B]">
                {isPt ? "Procedimentos de Exemplo" : "Example Procedures"}
              </h2>
            </div>
            <p className="text-sm text-[#475569] mb-6">
              {isPt
                ? "Áreas clínicas habitualmente avaliadas pelos hospitais nesta especialidade:"
                : "Clinical areas commonly evaluated by hospitals in this speciality:"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {treatment.procedures[locale].map((p, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-2xl bg-[#F5F8FA] p-4 border border-slate-100"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#159A9A] shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-[#12344B]">{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#12344B] p-8 text-white shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
                {isPt ? "Avaliação Clínica" : "Clinical Review"}
              </span>
              <h2 className="text-2xl font-extrabold text-white">
                {isPt ? "Revisão Hospitalar" : "Hospital Review"}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {treatment.hospitalReviewInfo[locale]}
              </p>
            </div>
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
            >
              {isPt ? "Solicitar Informação" : "Request Information"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Patients Consider India */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Porquê a Índia?" : "Why Consider India?"}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#12344B]">
              {isPt
                ? `Apoio Estruturado para ${treatment.title[locale]}`
                : `Structured Support for ${treatment.title[locale]}`}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyIndiaItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-200 bg-[#F5F8FA] p-6 space-y-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#FF7900] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#12344B]">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* One Team from First Call to Full Recovery */}
      <section className="py-16 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "A Sua Jornada" : "Your Journey"}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#12344B]">
              {isPt
                ? "Uma Equipa do Primeiro Contacto ao Regresso"
                : "One Team from First Call to Return Home"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {journeyPhases.map((group, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm space-y-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-extrabold text-[#12344B]">{group.phase}</h3>
                  <span className="rounded-full bg-[#FF7900]/10 px-3 py-1 text-xs font-bold text-[#FF7900]">
                    {group.badge}
                  </span>
                </div>
                <div className="space-y-5">
                  {group.steps.map((s) => (
                    <div key={s.n} className="flex gap-4">
                      <span className="text-sm font-extrabold text-[#159A9A] shrink-0 mt-0.5">
                        {s.n}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-[#12344B]">{s.t}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#475569]">{s.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Medical Notice */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12344B] mb-6 text-center">
              {isPt ? "Perguntas Frequentes" : "Frequently Asked Questions"}
            </h2>
            <FaqAccordion
              items={[
                ...treatment.faqs[locale],
                {
                  q: isPt ? "Recebo uma estimativa antes de viajar?" : "Do I receive a cost estimate before travelling?",
                  a: isPt
                    ? "Sim. Após a revisão dos relatórios disponíveis, os hospitais fornecem uma estimativa indicativa para que possa tomar uma decisão informada."
                    : "Yes. After reviewing your available reports, hospitals provide an indicative estimate so you can make an informed decision.",
                },
                {
                  q: isPt ? "Um familiar pode acompanhar-me na viagem?" : "Can a family member accompany me?",
                  a: isPt
                    ? "Sim. Ajudamos a coordenar a carta-convite de acompanhante, transferes e alojamento próximo do hospital."
                    : "Yes. We help coordinate companion invitation letters, transfers, and accommodation near the hospital.",
                },
                {
                  q: isPt ? "Existe apoio em português?" : "Is Portuguese language support available?",
                  a: isPt
                    ? "Sim, a nossa equipa comunica em português e inglês, e coordenamos apoio linguístico onde disponível."
                    : "Yes, our team communicates in Portuguese and English, and we coordinate language support where available.",
                },
              ]}
            />
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F5F8FA] p-5 text-xs text-[#475569]">
            <Info className="h-4 w-4 text-[#159A9A] shrink-0 mt-0.5" />
            <span>
              {isPt
                ? "Nota: O conteúdo médico informativo está sujeito a revisão profissional antes da publicação definitiva. A World2Heal é uma entidade de facilitação não clínica e não presta aconselhamento médico."
                : "Note: Informational medical content is subject to professional review prior to final publication. World2Heal is a non-clinical facilitation company and does not provide medical advice."}
            </span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0B2235] py-16 text-white text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-5">
          <PlaneTakeoff className="h-8 w-8 text-[#FF7900] mx-auto" />
          <h2 className="text-3xl font-extrabold text-white">
            {isPt
              ? "Pronto para Explorar as Suas Opções?"
              : "Ready to Explore Your Options?"}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            {isPt
              ? "Fale com a nossa equipa de coordenação de pacientes para receber orientação personalizada."
              : "Speak with our patient coordination team for personalised guidance."}
          </p>
          <Link
            href={`/${locale}/contact/`}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
          >
            {isPt ? "Obter Assistência Médica" : "Get Medical Assistance"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
