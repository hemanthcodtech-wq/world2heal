import Link from "next/link";
import type { Locale } from "@/data/site";
import type { Dictionary } from "@/lib/i18n";
import { TREATMENTS } from "@/data/treatments";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const legalLinks = [
    { slug: "privacy-policy", label: locale === "pt" ? "Política de Privacidade" : "Privacy Policy" },
    { slug: "patient-consent", label: locale === "pt" ? "Consentimento do Paciente" : "Patient Consent Notice" },
    { slug: "terms", label: locale === "pt" ? "Termos e Condições" : "Terms & Conditions" },
    { slug: "medical-disclaimer", label: locale === "pt" ? "Aviso Médico" : "Medical Disclaimer" },
    { slug: "emergency-disclaimer", label: locale === "pt" ? "Aviso de Emergência" : "Emergency Disclaimer" },
    { slug: "cookie-policy", label: locale === "pt" ? "Política de Cookies" : "Cookie Policy" },
    { slug: "complaints", label: locale === "pt" ? "Reclamações e Feedback" : "Complaints & Feedback" },
    { slug: "accessibility", label: locale === "pt" ? "Acessibilidade" : "Accessibility Statement" },
  ];

  return (
    <footer className="bg-[#0B2235] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="inline-block rounded-xl bg-white/95 px-4 py-2 shadow-sm">
              <img
                src="/logo/logo.png"
                alt="World2Heal"
                className="h-9 w-auto"
              />
            </div>
            <p className="text-sm font-semibold text-[#FF7900]">
              {dict.hero.headline}
            </p>
            <p className="text-sm leading-relaxed text-slate-400">
              {dict.footer.intro}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {dict.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={`/${locale}/about/`} className="hover:text-[#FF7900] transition-colors">{dict.nav.about}</Link></li>
              <li><Link href={`/${locale}/services/`} className="hover:text-[#FF7900] transition-colors">{dict.nav.services}</Link></li>
              <li><Link href={`/${locale}/how-it-works/`} className="hover:text-[#FF7900] transition-colors">{dict.nav.howItWorks}</Link></li>
              <li><Link href={`/${locale}/why-india/`} className="hover:text-[#FF7900] transition-colors">{dict.nav.whyIndia}</Link></li>
              <li><Link href={`/${locale}/hospitals/`} className="hover:text-[#FF7900] transition-colors">{dict.nav.hospitals}</Link></li>
              <li><Link href={`/${locale}/partner/`} className="hover:text-[#FF7900] transition-colors">{dict.nav.partner}</Link></li>
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {dict.footer.treatments}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TREATMENTS.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <Link href={`/${locale}/treatments/${t.slug}/`} className="hover:text-[#FF7900] transition-colors">
                    {t.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {dict.footer.legal}
            </h3>
            <ul className="space-y-2 text-xs">
              {legalLinks.map((item) => (
                <li key={item.slug}>
                  <Link href={`/${locale}/legal/${item.slug}/`} className="hover:text-[#FF7900] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 border-t border-white/10 pt-8 space-y-4">
          <p className="text-xs leading-relaxed text-slate-400">
            {dict.footer.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <span>{dict.footer.copyright}</span>
            <div className="flex items-center gap-4">
              <Link href="/pt/" className={locale === "pt" ? "text-[#FF7900] font-semibold" : "hover:text-white"}>
                Português (AO)
              </Link>
              <span>|</span>
              <Link href="/en/" className={locale === "en" ? "text-[#FF7900] font-semibold" : "hover:text-white"}>
                English
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
