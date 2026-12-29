import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/data/site";
import { getDictionary } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { LenisProvider } from "@/components/animations/LenisProvider";
import { SplashScreen } from "@/components/animations/SplashScreen";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { CursorProvider } from "@/components/cursor/CursorProvider";
import { CustomCursor } from "@/components/cursor/CustomCursor";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const isPt = locale === "pt";

  return {
    title: isPt
      ? "World2Heal — A Sua Jornada de Saúde. O Nosso Compromisso."
      : "World2Heal — Your Health Journey. Our Commitment.",
    description: isPt
      ? "Ligamos pacientes de Angola e de África a opções de cuidados de saúde na Índia, com coordenação pessoal antes, durante e após a viagem."
      : "Connecting patients from Angola and Africa with healthcare options in India, with personal coordination before, during and after travel.",
    alternates: {
      canonical: `https://world2heal.com/${locale}/`,
      languages: {
        "pt-AO": "https://world2heal.com/pt/",
        en: "https://world2heal.com/en/",
        "x-default": "https://world2heal.com/pt/",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "pt";
  const dict = getDictionary(locale);

  return (
    <LenisProvider>
      <CursorProvider locale={locale}>
        <SplashScreen />
        <ScrollProgress />
        <CustomCursor />
        <div className="flex min-h-screen flex-col">
          <Header locale={locale} dict={dict} />
          <main className="flex-1 pt-[72px]">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer locale={locale} dict={dict} />
          <WhatsAppButton locale={locale} />
        </div>
      </CursorProvider>
    </LenisProvider>
  );
}
