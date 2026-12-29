import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  Globe2,
  HeartHandshake,
  ScanSearch,
  Stethoscope,
} from "lucide-react";
import type { Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AngolaIndiaMap } from "@/components/animations/AngolaIndiaMap";
import { MagneticButton } from "@/components/animations/MagneticButton";

export default async function WhyIndiaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);
  const isPt = locale === "pt";

  const pillars = [
    {
      icon: Building2,
      title: isPt ? "Departamentos Internacionais" : "International Patient Departments",
      desc: isPt
        ? "Muitos hospitais na Índia dispõem de equipas dedicadas ao acolhimento administrativo e logístico de pacientes internacionais."
        : "Many hospitals in India maintain dedicated departments for the administrative and logistical reception of international patients.",
    },
    {
      icon: Stethoscope,
      title: isPt ? "Equipas Multidisciplinares" : "Multidisciplinary Specialist Teams",
      desc: isPt
        ? "Acesso coordenado a especialistas em cardiologia, oncologia, ortopedia, neurociências, nefrologia e outras áreas."
        : "Coordinated access to specialists in cardiology, oncology, orthopaedics, neurosciences, nephrology, and other fields.",
    },
    {
      icon: ScanSearch,
      title: isPt ? "Tecnologia Diagnóstica Avançada" : "Advanced Diagnostic Technology",
      desc: isPt
        ? "Centros hospitalares equipados com imagiologia moderna e laboratórios clínicos para avaliação detalhada."
        : "Hospital centres equipped with modern imaging and clinical laboratories for detailed evaluation.",
    },
    {
      icon: FileCheck2,
      title: isPt ? "Estimativas Antes da Viagem" : "Pre-Travel Cost Estimates",
      desc: isPt
        ? "Os hospitais selecionados fornecem estimativas indicativas após revisão clínica, permitindo decisões informadas."
        : "Selected hospitals provide indicative estimates after clinical review, supporting informed decisions.",
    },
    {
      icon: Globe2,
      title: isPt ? "Corredor Angola–Índia" : "Angola–India Travel Corridor",
      desc: isPt
        ? "Ligações aéreas internacionais e processos estruturados de visto médico com carta-convite hospitalar."
        : "International flight connections and structured medical visa processes supported by hospital invitation letters.",
    },
    {
      icon: HeartHandshake,
      title: isPt ? "Acolhimento e Apoio Cultural" : "Hospitality & Cultural Support",
      desc: isPt
        ? "Apoio prático no destino, opções de alojamento para famílias e assistência linguística onde disponível."
        : "Practical on-ground support, family accommodation options, and language assistance where available.",
    },
  ];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B2235] py-20 text-white">
        <img
          src="/images/treatments/orthopaedics.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
            {dict.whyIndiaSection.eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl">
            {dict.whyIndiaSection.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl">
            {dict.whyIndiaSection.body}
          </p>
        </PageHeroAnimator>
      </section>

      {/* Editorial Split */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <ImageReveal
              src="/images/treatments/diagnostics.jpg"
              alt="Modern Healthcare Infrastructure in India"
              className="h-80 sm:h-96 w-full object-cover shadow-xl"
            />
          </div>
          <ScrollReveal className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Infraestrutura e Cuidados" : "Infrastructure & Care"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt
                ? "Um Destino Consolidado para Cuidados Especializados"
                : "An Established Destination for Specialist Care"}
            </h2>
            <p className="text-base leading-relaxed text-[#475569]">
              {isPt
                ? "Pacientes de Angola e de vários países africanos consideram a Índia pela combinação de centros hospitalares modernos, ampla disponibilidade de subespecialidades médicas e processos organizados para visitantes internacionais."
                : "Patients from Angola and across Africa consider India for its combination of modern hospital centres, broad availability of medical subspecialities, and organised processes for international visitors."}
            </p>
            <p className="text-sm leading-relaxed text-[#475569]">
              {isPt
                ? "A World2Heal facilita a ponte prática entre a sua família e os prestadores selecionados, sem substituir o parecer médico."
                : "World2Heal facilitates the practical bridge between your family and selected providers, without replacing medical advice."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 6 Pillars */}
      <section className="py-20 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "Aspetos Principais" : "Key Considerations"}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#12344B]">
              {isPt ? "O Que Esperar na Índia" : "What to Expect in India"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F8FA] text-[#FF7900]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#12344B]">{p.title}</h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">{p.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Angola to India Map */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <AngolaIndiaMap luandaLabel={dict.corridor.luanda} indiaLabel={dict.corridor.india} />
          <div className="text-center pt-4">
            <MagneticButton>
              <Link
                href={`/${locale}/contact/`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#E56B00] transition-colors"
              >
                {dict.nav.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
