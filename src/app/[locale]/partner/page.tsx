import { Building2, CheckCircle2, HeartHandshake, ShieldCheck, Stethoscope } from "lucide-react";
import type { Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { PartnerEnquiryForm } from "@/components/forms/PartnerEnquiryForm";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";

export default async function PartnerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);
  const isPt = locale === "pt";

  const partnerTypes = [
    {
      icon: Stethoscope,
      title: isPt ? "Médicos e Clínicas" : "Doctors & Clinics",
      desc: isPt
        ? "Encaminhamento ético e coordenado para segunda opinião ou cuidados especializados."
        : "Ethical, coordinated referral for second opinions or specialist care.",
    },
    {
      icon: Building2,
      title: isPt ? "Hospitais na Índia" : "Hospitals in India",
      desc: isPt
        ? "Colaboração com departamentos internacionais para receção organizada de pacientes."
        : "Collaboration with international departments for organised patient reception.",
    },
    {
      icon: ShieldCheck,
      title: isPt ? "Seguradoras" : "Insurance Organisations",
      desc: isPt
        ? "Coordenação logística e partilha transparente de estimativas hospitalares."
        : "Logistical coordination and transparent sharing of hospital estimates.",
    },
    {
      icon: HeartHandshake,
      title: isPt ? "Organizações Corporativas" : "Corporate Organisations",
      desc: isPt
        ? "Apoio estruturado para colaboradores e famílias em viagens médicas."
        : "Structured support for employees and families on medical travel.",
    },
  ];

  return (
    <div className="bg-[#F5F8FA] min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B2235] py-20 text-white">
        <img
          src="/images/hero/hero-consultation.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
            {isPt ? "Parcerias Institucionais" : "Institutional Partnerships"}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl">
            {dict.nav.partner}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl">
            {isPt
              ? "Colaboramos com médicos, clínicas, hospitais, seguradoras e organizações corporativas para facilitar jornadas médicas transparentes."
              : "We collaborate with doctors, clinics, hospitals, insurers, and corporate organisations to facilitate transparent medical travel journeys."}
          </p>
        </PageHeroAnimator>
      </section>

      {/* Partner Categories */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {partnerTypes.map((p, idx) => {
              const Icon = p.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl sm:rounded-3xl border border-slate-200 bg-[#F5F8FA] p-4 sm:p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white text-[#FF7900] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-sm sm:text-base font-bold text-[#12344B]">{p.title}</h2>
                    <p className="mt-1.5 sm:mt-2 text-xs text-[#475569] leading-relaxed">{p.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two-Column Partnership Form */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <ImageReveal
              src="/images/about/about-coordinator.jpg"
              alt="World2Heal Partnership Coordination"
              className="h-72 w-full object-cover shadow-md"
            />
            <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#12344B]">
                {isPt ? "Princípios de Colaboração" : "Collaboration Principles"}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                {[
                  isPt ? "Comunicação clara e ética" : "Clear and ethical communication",
                  isPt ? "Respeito pelo consentimento do paciente" : "Respect for patient consent",
                  isPt ? "Coordenação não clínica transparente" : "Transparent non-clinical coordination",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#159A9A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PartnerEnquiryForm locale={locale} />
          </div>
        </div>
      </section>
    </div>
  );
}
