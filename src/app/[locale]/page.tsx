import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  CheckCircle2,
  Compass,
  FileText,
  Globe2,
  HeartHandshake,
  HeartPulse,
  Languages,
  Microscope,
  PlaneTakeoff,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { type Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { TREATMENTS } from "@/data/treatments";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AngolaIndiaMap } from "@/components/animations/AngolaIndiaMap";
import { HeroSection } from "@/components/animations/HeroSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);
  const featuredTreatments = TREATMENTS.filter((t) => t.featured);

  return (
    <div className="overflow-x-hidden">
      {/* SECTION 02: CINEMATIC HERO */}
      <HeroSection
        locale={locale}
        badge={dict.hero.badge}
        headline={dict.hero.headline}
        subheadline={dict.hero.subheadline}
        primaryCta={dict.hero.primaryCta}
        secondaryCta={dict.hero.secondaryCta}
        scrollLabel={dict.hero.scroll}
      />

      {/* SECTION 03: TRUST & SERVICE HIGHLIGHTS */}
      <section className="border-b border-slate-200 bg-[#F5F8FA] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.trust.items.map((item, idx) => {
              const icons = [HeartHandshake, ShieldCheck, Globe2, Languages];
              const Icon = icons[idx % icons.length];
              return (
                <ScrollReveal key={idx} delay={idx * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#12344B]/5 text-[#FF7900]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[#12344B]">{item.title}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: INTRODUCTION TO WORLD2HEAL */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="relative">
                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src="/images/about/contact-support.jpg"
                    alt="World2Heal Patient Coordination"
                    className="h-[420px] w-full object-cover"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 rounded-2xl bg-[#12344B] p-6 text-white shadow-xl max-w-xs">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#FF7900]">
                    {dict.corridor.luanda} → {dict.corridor.india}
                  </p>
                  <p className="mt-2 text-sm text-slate-200">
                    {locale === "pt"
                      ? "Coordenação dedicada antes, durante e após a sua viagem."
                      : "Dedicated coordination before, during, and after your journey."}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
                {dict.intro.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B] leading-tight">
                {dict.intro.title}
              </h2>
              <p className="text-base leading-relaxed text-[#475569]">{dict.intro.body}</p>
              <div>
                <Link
                  href={`/${locale}/about/`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#12344B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B2235] transition-colors"
                >
                  {dict.intro.cta}
                  <ArrowRight className="h-4 w-4 text-[#FF7900]" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 05: TREATMENTS & SPECIALITIES */}
      <section className="py-20 sm:py-28 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
                {dict.treatmentsSection.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">
                {dict.treatmentsSection.title}
              </h2>
              <p className="text-base text-[#475569]">{dict.treatmentsSection.subtitle}</p>
            </div>
            <Link
              href={`/${locale}/treatments/`}
              className="inline-flex items-center gap-2 rounded-full border border-[#12344B] px-6 py-2.5 text-sm font-semibold text-[#12344B] hover:bg-[#12344B] hover:text-white transition-colors shrink-0"
            >
              {dict.treatmentsSection.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTreatments.map((t, idx) => {
              const iconMap: Record<string, typeof Sparkles> = {
                HeartPulse,
                ShieldPlus,
                Bone,
                Brain,
                Activity,
                Stethoscope,
                Microscope,
                Baby,
              };
              const Icon = iconMap[t.iconName] ?? Sparkles;
              return (
                <ScrollReveal key={t.slug} delay={idx * 0.05}>
                  <Link
                    href={`/${locale}/treatments/${t.slug}/`}
                    data-cursor="explore"
                    className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:border-[#FF7900]/40"
                  >
                    <div>
                      <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                        <img
                          src={t.image || "/images/hero/hero-consultation.jpg"}
                          alt={t.title[locale]}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#12344B] shadow-md group-hover:bg-[#FF7900] group-hover:text-white transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <div className="p-6 pb-0">
                        <h3 className="text-lg font-bold text-[#12344B] group-hover:text-[#FF7900] transition-colors">
                          {t.title[locale]}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {t.shortDesc[locale]}
                        </p>
                      </div>
                    </div>
                    <div className="p-6 pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#159A9A] group-hover:text-[#FF7900]">
                      <span>{dict.treatmentsSection.learnMore}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06: ANGOLA TO INDIA */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <ScrollReveal className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
                {dict.corridor.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">
                {dict.corridor.title}
              </h2>
              <p className="text-base leading-relaxed text-[#475569]">{dict.corridor.body}</p>
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 rounded-full bg-[#F5F8FA] px-4 py-2 text-xs font-semibold text-[#12344B]">
                  <PlaneTakeoff className="h-4 w-4 text-[#FF7900]" />
                  {dict.corridor.luanda}
                </div>
                <div className="flex items-center gap-2 rounded-full bg-[#F5F8FA] px-4 py-2 text-xs font-semibold text-[#12344B]">
                  <Compass className="h-4 w-4 text-[#159A9A]" />
                  {dict.corridor.india}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <AngolaIndiaMap luandaLabel={dict.corridor.luanda} indiaLabel={dict.corridor.india} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 07: WHY CHOOSE WORLD2HEAL */}
      <section className="py-20 sm:py-28 bg-[#0B2235] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
              {dict.whyChoose.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              {dict.whyChoose.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dict.whyChoose.items.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.06}>
                <div className="rounded-3xl border border-white/10 bg-[#12344B]/60 p-7 h-full">
                  <CheckCircle2 className="h-6 w-6 text-[#FF7900] mb-4" />
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: HOW IT WORKS (6-STEP JOURNEY) */}
      <section className="py-20 sm:py-28 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {dict.howItWorks.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">
              {dict.howItWorks.title}
            </h2>
            <p className="text-base text-[#475569]">{dict.howItWorks.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dict.howItWorks.steps.map((step, idx) => (
              <ScrollReveal key={step.num} delay={idx * 0.06}>
                <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm h-full">
                  <span className="text-3xl font-extrabold text-[#FF7900]/25">{step.num}</span>
                  <h3 className="mt-2 text-lg font-bold text-[#12344B]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#E56B00] transition-colors"
            >
              {dict.howItWorks.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 09: WITH YOU AT EVERY STEP */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {dict.stages.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">
              {dict.stages.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              { ...dict.stages.before, img: "/images/hero/hero-consultation.jpg" },
              { ...dict.stages.during, img: "/images/travel/airport-assistance.jpg" },
              { ...dict.stages.after, img: "/images/about/contact-support.jpg" },
            ].map((stage, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.08}>
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F5F8FA] h-full flex flex-col">
                  <img
                    src={stage.img}
                    alt={stage.title}
                    className="h-52 w-full object-cover"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-full bg-[#FF7900]/10 px-3 py-1 text-xs font-bold text-[#FF7900]">
                        {stage.tag}
                      </span>
                      <h3 className="mt-3 text-xl font-bold text-[#12344B]">{stage.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">{stage.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 & 11: HOSPITALS & WHY INDIA */}
      <section className="py-20 bg-[#F5F8FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ScrollReveal>
              <div className="rounded-3xl bg-white p-8 sm:p-10 border border-slate-200 shadow-sm h-full flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
                    {dict.hospitalsSection.eyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12344B]">
                    {dict.hospitalsSection.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
                    {dict.hospitalsSection.body}
                  </p>
                </div>
                <div>
                  <Link
                    href={`/${locale}/hospitals/`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7900] hover:underline"
                  >
                    {dict.hospitalsSection.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="rounded-3xl bg-[#12344B] p-8 sm:p-10 text-white shadow-sm h-full flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
                    {dict.whyIndiaSection.eyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {dict.whyIndiaSection.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                    {dict.whyIndiaSection.body}
                  </p>
                </div>
                <div>
                  <Link
                    href={`/${locale}/why-india/`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7900] hover:underline"
                  >
                    {dict.whyIndiaSection.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 13: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159A9A]">
              {dict.faqSection.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#12344B]">
              {dict.faqSection.title}
            </h2>
          </div>

          <FaqAccordion items={dict.faqSection.items} />
        </div>
      </section>

      {/* SECTION 14: FINAL CONVERSION BANNER */}
      <section className="relative bg-[#0B2235] py-20 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/travel/airport-assistance.jpg"
            alt="World2Heal Support"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            {dict.finalCta.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            {dict.finalCta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
            >
              {dict.finalCta.primary}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/${locale}/faq/`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <FileText className="h-4 w-4" />
              {dict.nav.faq}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
