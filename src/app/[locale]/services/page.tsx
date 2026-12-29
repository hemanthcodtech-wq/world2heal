import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, FileText, Building2, Plane, Hotel, Languages, HeartHandshake } from "lucide-react";
import type { Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);
  const isPt = locale === "pt";

  const stages = [
    {
      id: "before-travel",
      ...dict.stages.before,
      img: "/images/about/about-coordinator.jpg",
      bullets: isPt
        ? [
            "Organização de relatórios e exames disponíveis",
            "Encaminhamento para avaliação em hospitais selecionados",
            "Coordenação de carta-convite para visto médico",
            "Planeamento de voos e opções de alojamento",
          ]
        : [
            "Organising available medical reports and scans",
            "Routing for clinical review at selected hospitals",
            "Coordinating hospital invitation letters for medical visas",
            "Planning flights and suitable accommodation options",
          ],
    },
    {
      id: "during-treatment",
      ...dict.stages.during,
      img: "/images/travel/airport-assistance.jpg",
      bullets: isPt
        ? [
            "Receção no aeroporto na Índia e transferes locais",
            "Orientação na chegada ao hospital e consultas",
            "Apoio linguístico em português/inglês onde disponível",
            "Comunicação contínua com a família",
          ]
        : [
            "Airport reception in India and local transfers",
            "Orientation upon hospital arrival and appointments",
            "Portuguese/English language assistance where available",
            "Continuous communication with accompanying family",
          ],
    },
    {
      id: "after-treatment",
      ...dict.stages.after,
      img: "/images/about/contact-support.jpg",
      bullets: isPt
        ? [
            "Organização de resumos de alta e documentação clínica",
            "Coordenação da viagem de regresso a Angola",
            "Apoio no agendamento de seguimento à distância",
            "Ponto de contacto contínuo após o regresso",
          ]
        : [
            "Organising discharge summaries and clinical records",
            "Coordinating return travel arrangements home",
            "Assisting with remote follow-up scheduling",
            "Ongoing point of contact after your return",
          ],
    },
  ];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B2235] py-20 text-white">
        <img
          src="/images/travel/airport-assistance.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
            {dict.stages.eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl">
            {dict.nav.services}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl">
            {isPt
              ? "Coordenação prática e humana em cada etapa da sua viagem médica internacional."
              : "Practical, human coordination at every stage of your international medical travel."}
          </p>
        </PageHeroAnimator>
      </section>

      {/* Quick Stage Anchor Bar */}
      <div className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 overflow-x-auto px-4 py-3 text-xs sm:text-sm font-semibold text-[#12344B]">
          {stages.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap hover:text-[#FF7900] transition-colors">
              {s.tag}
            </a>
          ))}
        </div>
      </div>

      {/* Alternating Editorial Stages */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          {stages.map((s, idx) => (
            <div
              key={s.id}
              id={s.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-mt-32"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <ImageReveal
                  src={s.img}
                  alt={s.title}
                  className="h-80 sm:h-96 w-full object-cover shadow-xl"
                />
              </div>

              <ScrollReveal
                delay={0.1}
                className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <span className="inline-block rounded-full bg-[#FF7900]/10 px-3.5 py-1 text-xs font-bold text-[#FF7900]">
                  {s.tag}
                </span>
                <h2 className="text-3xl font-extrabold text-[#12344B]">{s.title}</h2>
                <p className="text-base leading-relaxed text-[#475569]">{s.desc}</p>
                <ul className="space-y-3 pt-2">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium text-[#12344B]">
                      <CheckCircle2 className="h-5 w-5 text-[#159A9A] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>

      {/* Service Pillars Grid */}
      <section className="py-16 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "O Que Coordenamos" : "What We Coordinate"}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Pilares do Nosso Apoio" : "Pillars of Our Support"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: isPt ? "Encaminhamento de Relatórios" : "Medical Report Routing",
                desc: isPt
                  ? "Partilha consentida de documentos clínicos com equipas hospitalares."
                  : "Consented sharing of clinical documents with hospital teams.",
              },
              {
                icon: Building2,
                title: isPt ? "Opções Hospitalares" : "Hospital Options",
                desc: isPt
                  ? "Apresentação de opções e estimativas indicativas antes da viagem."
                  : "Presenting options and indicative estimates before travel.",
              },
              {
                icon: Plane,
                title: isPt ? "Visto Médico e Voos" : "Medical Visa & Flights",
                desc: isPt
                  ? "Apoio com cartas-convite hospitalares e planeamento de voo."
                  : "Support with hospital invitation letters and flight planning.",
              },
              {
                icon: Hotel,
                title: isPt ? "Alojamento e Transferes" : "Accommodation & Transfers",
                desc: isPt
                  ? "Organização de estadia próxima do hospital e transporte local."
                  : "Arranging stays near the hospital and local transport.",
              },
              {
                icon: Languages,
                title: isPt ? "Apoio Linguístico" : "Language Assistance",
                desc: isPt
                  ? "Comunicação em português e inglês onde disponível."
                  : "Portuguese and English communication where available.",
              },
              {
                icon: HeartHandshake,
                title: isPt ? "Seguimento Pós-Regresso" : "Post-Return Follow-up",
                desc: isPt
                  ? "Coordenação de resumos de alta e consultas à distância."
                  : "Coordinating discharge summaries and remote consultations.",
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F8FA] text-[#FF7900]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#12344B]">{pillar.title}</h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">{pillar.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12344B] mb-8 text-center">
            {isPt ? "Perguntas Sobre os Nossos Serviços" : "Questions About Our Services"}
          </h2>
          <FaqAccordion items={dict.faqSection.items.slice(0, 4)} />
        </div>
      </section>

      {/* Non-Clinical Scope Notice + CTA */}
      <section className="bg-[#F5F8FA] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <ShieldCheck className="h-8 w-8 text-[#159A9A] mx-auto" />
          <h2 className="text-2xl font-extrabold text-[#12344B]">
            {isPt ? "Coordenação Não Clínica Transparente" : "Transparent Non-Clinical Coordination"}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            {dict.footer.disclaimer}
          </p>
          <MagneticButton>
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
            >
              {dict.nav.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
