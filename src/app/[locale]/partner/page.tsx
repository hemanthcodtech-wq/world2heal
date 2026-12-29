import type { Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { PartnerEnquiryForm } from "@/components/forms/PartnerEnquiryForm";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";

export default async function PartnerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);

  return (
    <div className="bg-[#F5F8FA] min-h-screen">
      <section className="relative overflow-hidden bg-[#0B2235] py-16 text-white">
        <img src="/images/hero/hero-consultation.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">{dict.nav.partner}</h1>
          <p className="mt-3 text-base text-slate-300 max-w-2xl">
            {locale === "pt"
              ? "Colaboramos com médicos, clínicas, hospitais, seguradoras e organizações corporativas."
              : "We collaborate with doctors, clinics, hospitals, insurers, and corporate organisations."}
          </p>
        </PageHeroAnimator>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <PartnerEnquiryForm locale={locale} />
        </div>
      </section>
    </div>
  );
}
