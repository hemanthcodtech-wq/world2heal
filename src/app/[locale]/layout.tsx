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
