import { LOCALES, type Locale } from "@/data/site";

const LEGAL_SLUGS = [
  "privacy-policy",
  "patient-consent",
  "terms",
  "medical-disclaimer",
  "emergency-disclaimer",
  "cookie-policy",
  "complaints",
  "accessibility",
] as const;

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const slug of LEGAL_SLUGS) {
      params.push({ locale, slug });
    }
  }
  return params;
}

const TITLES: Record<string, Record<Locale, string>> = {
  "privacy-policy": { pt: "Política de Privacidade", en: "Privacy Policy" },
  "patient-consent": { pt: "Aviso de Consentimento do Paciente", en: "Patient Consent Notice" },
  terms: { pt: "Termos e Condições", en: "Terms & Conditions" },
  "medical-disclaimer": { pt: "Aviso Médico", en: "Medical Disclaimer" },
  "emergency-disclaimer": { pt: "Aviso de Emergência", en: "Emergency Disclaimer" },
  "cookie-policy": { pt: "Política de Cookies", en: "Cookie Policy" },
  complaints: { pt: "Reclamações e Feedback", en: "Complaints & Feedback" },
  accessibility: { pt: "Declaração de Acessibilidade", en: "Accessibility Statement" },
};

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const title = TITLES[slug]?.[locale] ?? TITLES["privacy-policy"][locale];

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-[#0B2235] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{title}</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#475569]">
          <p>
            {locale === "pt"
              ? "A World2Heal é uma empresa de facilitação e coordenação não clínica de viagens médicas. Este documento informativo aguarda revisão jurídica e aprovação final antes da publicação em produção."
              : "World2Heal is a non-clinical medical travel facilitation and coordination company. This informational policy is awaiting formal legal review and final approval prior to production publication."}
          </p>
          <p>
            {locale === "pt"
              ? "Em caso de emergência médica, contacte imediatamente os serviços de emergência locais. A World2Heal não presta cuidados de emergência, diagnóstico ou tratamento médico."
              : "In the event of a medical emergency, please contact your local emergency services immediately. World2Heal does not provide emergency care, diagnosis, or medical treatment."}
          </p>
        </div>
      </section>
    </div>
  );
}
