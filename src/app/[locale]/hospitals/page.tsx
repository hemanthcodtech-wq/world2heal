import type { Locale } from "@/data/site";
import { HospitalHero } from "@/components/directory/HospitalHero";
import { DirectoryFallback } from "@/components/directory/DirectoryFallback";

export default async function HospitalsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";

  return (
    <div className="bg-white min-h-screen">
      <HospitalHero locale={locale} />
      <DirectoryFallback locale={locale} mode="hospitals" />
    </div>
  );
}
