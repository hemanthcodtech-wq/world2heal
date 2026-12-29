import type { Locale } from "@/data/site";
import { AboutExperience } from "@/components/about/AboutExperience";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";

  return <AboutExperience locale={locale} />;
}
