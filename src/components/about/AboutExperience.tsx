"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/data/site";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AngolaIndiaMap } from "@/components/animations/AngolaIndiaMap";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function AboutExperience({ locale }: { locale: Locale }) {
  const isPt = locale === "pt";
  const [activeValue, setActiveValue] = useState(0);

  const values = [
    {
      title: isPt ? "Compaixão" : "Compassion",
      desc: isPt
        ? "Ouvimos cada paciente e família com empatia, respeito e atenção humana."
        : "We listen to every patient and family with empathy, respect, and human care.",
      img: "/images/about/about-coordinator.jpg",
    },
    {
      title: isPt ? "Transparência" : "Transparency",
      desc: isPt
        ? "Partilhamos informação clara sobre opções hospitalares, estimativas e etapas."
        : "We share clear information about hospital options, estimates, and next steps.",
      img: "/images/treatments/second-opinions.jpg",
    },
    {
      title: isPt ? "Integridade" : "Integrity",
      desc: isPt
        ? "Atuamos com responsabilidade ética, sem promessas clínicas ou garantias irreais."
        : "We act with ethical responsibility, without clinical promises or unrealistic guarantees.",
      img: "/images/treatments/cardiology.jpg",
    },
    {
      title: isPt ? "Apoio Centrado no Paciente" : "Patient-Centred Support",
      desc: isPt
        ? "Coordenamos a logística em torno das necessidades reais de cada família."
        : "We coordinate logistics around the real needs of each patient and family.",
      img: "/images/about/contact-support.jpg",
    },
    {
      title: isPt ? "Compreensão Cultural" : "Cultural Understanding",
      desc: isPt
        ? "Respeitamos a língua, os valores e o contexto cultural de Angola e África."
        : "We respect the language, values, and cultural context of Angola and Africa.",
      img: "/images/travel/airport-assistance.jpg",
    },
  ];

  const differentiators = [
    {
      title: isPt ? "Coordenação Personalizada" : "Personalised Coordination",
      desc: isPt
        ? "Um ponto de contacto dedicado do primeiro contacto ao regresso."
        : "A dedicated point of contact from first enquiry to return home.",
      img: "/images/about/about-coordinator.jpg",
    },
    {
      title: isPt ? "Comunicação Transparente" : "Transparent Communication",
      desc: isPt
        ? "Explicações claras em português e inglês sobre cada etapa."
        : "Clear explanations in Portuguese and English at every stage.",
      img: "/images/about/contact-support.jpg",
    },
    {
      title: isPt ? "Assistência em Viagem Internacional" : "International Travel Assistance",
      desc: isPt
        ? "Apoio prático com vistos médicos, voos, receção e alojamento."
        : "Practical support with medical visas, flights, reception, and stays.",
      img: "/images/travel/airport-assistance.jpg",
    },
    {
      title: isPt ? "Continuidade de Apoio" : "Continuity of Support",
      desc: isPt
        ? "Coordenação de resumos clínicos e seguimento após o regresso."
        : "Coordinating clinical summaries and follow-up after returning home.",
      img: "/images/hero/hero-consultation.jpg",
    },
  ];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* SECTION 01: CINEMATIC HERO */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-[#0B2235] text-white">
        <img
          src="/images/about/about-coordinator.jpg"
          alt="World2Heal International Patient Coordination"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/85 via-[#0B2235]/45 to-transparent" />

        <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 w-full space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF7900]">
            {isPt ? "Sobre a World2Heal" : "About World2Heal"}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white max-w-3xl leading-[1.1]">
            {isPt
              ? "Cuidados de Saúde Além-Fronteiras. Compaixão Sem Limites."
              : "Healthcare Beyond Borders. Compassion Without Limits."}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {isPt
              ? "Ligamos pacientes e famílias em Angola e África a opções de cuidados de saúde na Índia, com coordenação humana e transparente."
              : "Connecting patients and families in Angola and Africa with healthcare options in India, through human and transparent coordination."}
          </p>
        </PageHeroAnimator>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1 text-xs text-slate-300">
          <ChevronDown className="h-5 w-5 animate-bounce text-[#FF7900]" />
        </div>
      </section>

      {/* SECTION 02: WHO WE ARE */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="lg:col-span-6 relative">
            <img
              src="/images/hero/hero-consultation.jpg"
              alt="Bridging Distance"
              className="rounded-3xl shadow-xl h-[420px] w-full object-cover"
            />
            <img
              src="/images/about/contact-support.jpg"
              alt="Patient Support"
              className="hidden sm:block absolute -bottom-8 -right-6 h-44 w-56 rounded-2xl object-cover border-4 border-white shadow-xl"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="lg:col-span-6 border-l-2 border-[#FF7900] pl-6 sm:pl-8 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Quem Somos" : "Who We Are"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">
              {isPt ? "Encurtar Distâncias. Ligar Cuidados." : "Bridging Distance. Connecting Care."}
            </h2>
            <p className="text-base leading-relaxed text-[#475569]">
              {isPt
                ? "A World2Heal é um serviço de facilitação e coordenação internacional de viagens médicas que apoia pacientes em Angola e noutros mercados africanos na exploração de opções de saúde na Índia."
                : "World2Heal is an international medical travel facilitation and coordination service supporting patients in Angola and selected African markets in exploring healthcare options in India."}
            </p>
            <p className="text-base leading-relaxed text-[#475569]">
              {isPt
                ? "Tratamos da coordenação prática e não clínica — desde a partilha consentida de relatórios até à preparação da viagem, receção no destino e seguimento."
                : "We handle practical, non-clinical coordination — from consented report sharing to travel preparation, arrival reception, and follow-up."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 03: OUR PURPOSE */}
      <section className="py-20 sm:py-28 bg-[#0B2235] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "O Nosso Propósito" : "Our Purpose"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              {isPt
                ? "A Distância Não Deve Definir o Acesso."
                : "Distance Should Not Define Access."}
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              {isPt
                ? "Estruturamos o corredor Angola–Índia para tornar a viagem médica internacional mais compreensível, organizada e serena para cada família."
                : "We structured the Angola–India corridor to make international medical travel more understandable, organised, and reassuring for every family."}
            </p>
          </ScrollReveal>

          <AngolaIndiaMap
            luandaLabel={isPt ? "Luanda, Angola" : "Luanda, Angola"}
            indiaLabel={isPt ? "Índia (Centros Médicos)" : "India (Medical Centres)"}
          />
        </div>
      </section>

      {/* SECTION 04: VISION, MISSION & PURPOSE BENTO */}
      <section className="py-20 sm:py-28 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ScrollReveal className="lg:col-span-6 rounded-3xl bg-[#12344B] p-8 sm:p-10 text-white shadow-sm flex flex-col justify-between space-y-6">
            <Eye className="h-8 w-8 text-[#FF7900]" />
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
                {isPt ? "Visão" : "Vision"}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white leading-snug">
                {isPt
                  ? "Tornar as jornadas internacionais de saúde mais acessíveis, compreensíveis e navegáveis com confiança."
                  : "To make international healthcare journeys more accessible, understandable and confidently navigable."}
              </h3>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-3 rounded-3xl bg-white p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
            <Compass className="h-7 w-7 text-[#159A9A]" />
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
                {isPt ? "Missão" : "Mission"}
              </span>
              <p className="mt-2 text-base font-semibold text-[#12344B] leading-relaxed">
                {isPt
                  ? "Simplificar a viagem médica através de comunicação transparente e coordenação compassiva."
                  : "To simplify medical travel through transparent communication and compassionate coordination."}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.16} className="lg:col-span-3 rounded-3xl bg-amber-50/70 p-8 border border-amber-200/60 shadow-sm flex flex-col justify-between space-y-6">
            <HeartHandshake className="h-7 w-7 text-[#FF7900]" />
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
                {isPt ? "Propósito" : "Purpose"}
              </span>
              <p className="mt-2 text-base font-semibold text-[#12344B] leading-relaxed">
                {isPt
                  ? "Ajudar pacientes e famílias a sentirem-se informados e apoiados em toda a jornada."
                  : "To help patients and families feel informed and supported throughout their journey."}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 05: OUR CORE VALUES (PINNED STICKY STORYTELLING) */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Os Nossos Valores" : "Our Core Values"}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#12344B]">
              {isPt ? "Princípios que Guiam Cada Etapa" : "Principles Guiding Every Step"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="relative h-80 sm:h-[420px] overflow-hidden rounded-3xl shadow-xl border border-slate-200 bg-[#0B2235]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeValue}
                    src={values[activeValue].img}
                    alt={values[activeValue].title}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2235]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
                    0{activeValue + 1} / 0{values.length}
                  </span>
                  <span className="text-sm font-semibold">{values[activeValue].title}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative pl-6">
              {/* Vertical Progress Track */}
              <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="w-full bg-[#FF7900]"
                  animate={{ height: `${((activeValue + 1) / values.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className="space-y-4">
                {values.map((val, idx) => {
                  const isActive = activeValue === idx;
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      onClick={() => setActiveValue(idx)}
                      onViewportEnter={() => setActiveValue(idx)}
                      viewport={{ amount: 0.6 }}
                      className={`relative w-full text-left rounded-2xl border p-6 transition-colors ${
                        isActive
                          ? "border-[#FF7900]/40 bg-[#F5F8FA] shadow-md"
                          : "border-slate-200 bg-white opacity-75 hover:opacity-100"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="active-value-indicator"
                          className="absolute -left-[27px] top-7 h-3 w-3 rounded-full bg-[#FF7900] ring-4 ring-[#FF7900]/20"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        />
                      )}
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-extrabold text-[#FF7900]">0{idx + 1}</span>
                        <h3 className="text-lg font-bold text-[#12344B]">{val.title}</h3>
                      </div>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">{val.desc}</p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: WHAT MAKES US DIFFERENT */}
      <section className="py-20 sm:py-28 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "O Que Nos Distingue" : "What Makes Us Different"}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#12344B]">
              {isPt ? "Coordenação Feita com Rigor" : "Coordination Built on Care"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentiators.map((d, idx) => (
              <Link
                key={idx}
                href={`/${locale}/services/`}
                data-cursor="explore"
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#12344B] group-hover:text-[#FF7900]">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">{d.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: OUR COMMITMENT */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <ShieldCheck className="h-9 w-9 text-[#159A9A] mx-auto" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">
            {isPt
              ? "A Sua Jornada de Saúde. O Nosso Compromisso."
              : "Your Health Journey. Our Commitment."}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            {isPt
              ? "A World2Heal não é um hospital nem um prestador de cuidados médicos. As decisões clínicas e os tratamentos são da responsabilidade exclusiva de profissionais de saúde qualificados e dos hospitais."
              : "World2Heal is not a hospital or clinical provider. Clinical decisions and treatment remain the sole responsibility of qualified healthcare professionals and treating hospitals."}
          </p>
          <div className="pt-2">
            <Link
              href={`/${locale}/how-it-works/`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7900] hover:underline"
            >
              {isPt ? "Ver Como Funciona" : "Explore How It Works"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 09: FINAL CINEMATIC CTA */}
      <section className="relative bg-[#0B2235] py-20 text-white text-center overflow-hidden">
        <img
          src="/images/hero/hero-consultation.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-4 space-y-6">
          <Sparkles className="h-7 w-7 text-[#FF7900] mx-auto" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            {isPt
              ? "Cada Jornada Começa Com Uma Conversa."
              : "Every Journey Begins With a Conversation."}
          </h2>
          <p className="text-base text-slate-200">
            {isPt
              ? "Fale com a nossa equipa para explorar como podemos ajudar a coordenar a sua viagem médica."
              : "Speak with our team to explore how we can help coordinate your medical travel journey."}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <MagneticButton>
              <Link
                href={`/${locale}/contact/`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
              >
                {isPt ? "Iniciar Jornada" : "Start Your Journey"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
