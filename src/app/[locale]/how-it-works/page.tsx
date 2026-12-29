import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";
import { JourneyNavigation } from "@/components/journey/JourneyNavigation";
import { MedicalDocumentAnimation } from "@/components/journey/MedicalDocumentAnimation";
import { ConsultationAnimation } from "@/components/journey/ConsultationAnimation";
import { TreatmentCardStack } from "@/components/journey/TreatmentCardStack";
import { TravelDocumentAnimation } from "@/components/journey/TravelDocumentAnimation";
import { AngolaIndiaMap } from "@/components/animations/AngolaIndiaMap";
import { AccommodationGallery } from "@/components/journey/AccommodationGallery";
import { HospitalStorytelling } from "@/components/journey/HospitalStorytelling";
import { FollowUpAnimation } from "@/components/journey/FollowUpAnimation";

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);
  const isPt = locale === "pt";

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#0B2235] py-20 text-white">
        <img
          src="/images/treatments/oncology.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/85 via-[#0B2235]/45 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
            {dict.howItWorks.eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl leading-tight">
            {isPt
              ? "A Sua Jornada de Saúde, Simplificada."
              : "Your Journey to Healthcare, Made Simpler."}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl">
            {isPt
              ? "Desde o primeiro contacto até ao regresso a casa, a World2Heal ajuda a coordenar cada etapa da sua viagem médica."
              : "From your first enquiry to your return home, World2Heal helps coordinate every stage of your medical travel journey."}
          </p>
        </PageHeroAnimator>
      </section>

      {/* 2. Sticky Journey Navigation */}
      <JourneyNavigation locale={locale} />

      {/* CHAPTER 1: BEFORE YOU TRAVEL */}
      <section id="before-travel" className="py-20 space-y-24">
        {/* Step 01 */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "Etapa 01" : "Step 01"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Partilhe os Seus Relatórios" : "Share Your Medical Reports"}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              {isPt
                ? "Inicie a sua jornada contactando a World2Heal e partilhando informação médica relevante com o devido consentimento."
                : "Begin your journey by contacting World2Heal and securely sharing relevant medical information with appropriate consent."}
            </p>
          </div>
          <div className="lg:col-span-7">
            <MedicalDocumentAnimation locale={locale} />
          </div>
        </div>

        {/* Step 02 */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <ConsultationAnimation locale={locale} />
          </div>
          <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Etapa 02" : "Step 02"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Revisão Hospitalar e Especialista" : "Hospital & Specialist Review"}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              {isPt
                ? "Com o seu consentimento, a informação relevante pode ser partilhada com prestadores de saúde selecionados para avaliação profissional."
                : "With your consent, relevant information can be shared with selected healthcare providers for professional review."}
            </p>
          </div>
        </div>

        {/* Step 03 */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "Etapa 03" : "Step 03"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Opções de Tratamento & Estimativas" : "Treatment Options & Estimates"}
            </h2>
            <p className="text-base text-[#475569]">
              {isPt
                ? "Compreenda as opções disponíveis e as estimativas fornecidas pelos hospitais antes de organizar a viagem."
                : "Understand available healthcare options and hospital-provided estimates before making travel arrangements."}
            </p>
          </div>
          <TreatmentCardStack locale={locale} />
        </div>

        {/* Step 04 */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Etapa 04" : "Step 04"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Preparação da Viagem" : "Travel Preparation"}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              {isPt
                ? "A World2Heal ajuda a coordenar documentação de visto acordada, voos, alojamento e preparativos práticos."
                : "World2Heal helps coordinate agreed visa documentation, flights, accommodation, and practical travel arrangements."}
            </p>
          </div>
          <div className="lg:col-span-7">
            <TravelDocumentAnimation locale={locale} />
          </div>
        </div>
      </section>

      {/* CHAPTER 2: WELCOME TO INDIA */}
      <section id="welcome-india" className="bg-[#F5F8FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "Etapa 05" : "Step 05"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Bem-vindo à Índia" : "Welcome to India"}
            </h2>
            <p className="text-base text-[#475569]">
              {isPt
                ? "Assistência na chegada e coordenação de transporte ajudam pacientes e familiares acompanhantes na chegada à Índia."
                : "Arrival assistance and transportation coordination help patients and accompanying family members navigate their arrival in India."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <AngolaIndiaMap luandaLabel={dict.corridor.luanda} indiaLabel={dict.corridor.india} />
            <div className="overflow-hidden rounded-3xl shadow-lg">
              <img
                src="/images/travel/airport-assistance.jpg"
                alt="Airport Arrival Assistance"
                className="h-72 sm:h-80 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: YOUR HEALTHCARE JOURNEY */}
      <section id="healthcare-journey" className="py-20 bg-white space-y-20">
        {/* Step 06 */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Etapa 06" : "Step 06"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Alojamento & Apoio ao Paciente" : "Accommodation & Patient Support"}
            </h2>
            <p className="text-base text-[#475569]">
              {isPt
                ? "Alojamento e apoio prático coordenados de acordo com os requisitos acordados e disponibilidade."
                : "Accommodation and practical support coordinated according to agreed requirements and availability."}
            </p>
          </div>
          <AccommodationGallery locale={locale} />
        </div>

        {/* Step 07 */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {isPt ? "Etapa 07" : "Step 07"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Coordenação Hospitalar" : "Hospital & Treatment Coordination"}
            </h2>
            <p className="text-base text-[#475569]">
              {isPt
                ? "Coordenamos consultas, admissão hospitalar, transporte e apoio linguístico onde disponível. Os cuidados clínicos são da responsabilidade exclusiva do hospital."
                : "We coordinate appointments, hospital admission arrangements, transport, and language assistance where available. Clinical care remains the responsibility of the treating hospital."}
            </p>
          </div>
          <HospitalStorytelling locale={locale} />
        </div>
      </section>

      {/* CHAPTER 4: RETURN & FOLLOW-UP */}
      <section id="return-followup" className="py-20 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {isPt ? "Etapa 08" : "Step 08"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#12344B]">
              {isPt ? "Regresso & Seguimento" : "Return & Follow-up"}
            </h2>
            <p className="text-base text-[#475569]">
              {isPt
                ? "A World2Heal ajuda a coordenar documentação de alta, viagem de regresso e comunicação de seguimento com o hospital."
                : "World2Heal helps coordinate discharge documentation, agreed return travel arrangements, and follow-up communication with the treating hospital."}
            </p>
          </div>
          <FollowUpAnimation locale={locale} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0B2235] py-20 text-white text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            {dict.hero.headline}
          </h2>
          <p className="text-base text-slate-300">{dict.finalCta.subtitle}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
            >
              {dict.finalCta.primary}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
