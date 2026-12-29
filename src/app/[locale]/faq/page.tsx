import type { Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);

  return (
    <div className="bg-[#F5F8FA] min-h-screen">
      <section className="relative overflow-hidden bg-[#0B2235] py-16 text-white">
        <img src="/images/treatments/neurosciences.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900]">
            {dict.faqSection.eyebrow}
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-white">{dict.faqSection.title}</h1>
        </PageHeroAnimator>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={dict.faqSection.items} />
        </div>
      </section>
    </div>
  );
}
