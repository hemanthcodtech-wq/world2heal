import type { Locale } from "@/data/site";
import { DoctorHero } from "@/components/directory/DoctorHero";
import { DirectoryFallback } from "@/components/directory/DirectoryFallback";

export default async function DoctorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";

  return (
    <div className="bg-white min-h-screen">
      <DoctorHero locale={locale} />
      <DirectoryFallback locale={locale} mode="doctors" />
    </div>
  );
}
