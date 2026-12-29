import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, type Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { PatientEnquiryForm } from "@/components/forms/PatientEnquiryForm";
import { PageHeroAnimator } from "@/components/animations/PageHeroAnimator";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);

  return (
    <div className="bg-[#F5F8FA] min-h-screen">
      <section className="relative overflow-hidden bg-[#0B2235] py-16 text-white">
        <img src="/images/about/contact-support.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
        <PageHeroAnimator className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">{dict.nav.contact}</h1>
          <p className="mt-3 text-base text-slate-300 max-w-2xl">
            {dict.finalCta.subtitle}
          </p>
        </PageHeroAnimator>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <img
              src="/images/about/contact-support.jpg"
              alt="World2Heal Patient Support"
              className="rounded-3xl shadow-md w-full h-72 object-cover"
            />
            <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-4">
              <div className="flex items-center gap-3 text-sm text-[#12344B]">
                <Phone className="h-5 w-5 text-[#FF7900] shrink-0" />
                <span>{SITE_CONFIG.contactPhone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#12344B]">
                <Mail className="h-5 w-5 text-[#FF7900] shrink-0" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#12344B]">
                <MapPin className="h-5 w-5 text-[#159A9A] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.indianAddress}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PatientEnquiryForm locale={locale} dict={dict} />
          </div>
        </div>
      </section>
    </div>
  );
}
