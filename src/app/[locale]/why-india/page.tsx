import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";

export default async function WhyIndiaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#0B2235] py-16 text-white">
        <img src="/images/treatments/orthopaedics.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
            {dict.whyIndiaSection.eyebrow}
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-white">{dict.whyIndiaSection.title}</h1>
          <p className="mt-3 text-base text-slate-300 max-w-2xl">{dict.whyIndiaSection.body}</p>
        </PageHeroAnimator>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-[#F5F8FA] p-8 border border-slate-200">
              <h2 className="text-xl font-bold text-[#12344B]">
                {locale === "pt" ? "Departamentos Internacionais" : "International Patient Departments"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {locale === "pt"
                  ? "Muitos hospitais na Índia dispõem de equipas dedicadas ao acolhimento de pacientes internacionais, facilitando a coordenação administrativa e logística."
                  : "Many hospitals in India maintain dedicated international patient departments, facilitating administrative and logistical coordination."}
              </p>
            </div>
            <div className="rounded-3xl bg-[#F5F8FA] p-8 border border-slate-200">
              <h2 className="text-xl font-bold text-[#12344B]">
                {locale === "pt" ? "Diversidade de Especialidades" : "Breadth of Specialities"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {locale === "pt"
                  ? "Acesso a especialidades médicas e cirúrgicas complexas, incluindo cardiologia, oncologia, ortopedia e neurociências."
                  : "Access to complex medical and surgical specialities, including cardiology, oncology, orthopaedics, and neurosciences."}
              </p>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#E56B00] transition-colors"
            >
              {dict.nav.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
