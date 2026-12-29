"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Globe, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Locale } from "@/data/site";
import type { Dictionary } from "@/lib/i18n";
import { TREATMENTS } from "@/data/treatments";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname() || `/${locale}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const otherLocale: Locale = locale === "pt" ? "en" : "pt";
  const switchedPath = pathname.replace(/^\/(pt|en)/, `/${otherLocale}`) || `/${otherLocale}/`;

  const serviceItems = [
    {
      href: `/${locale}/services/#before-travel`,
      title: locale === "pt" ? "Antes da Viagem" : "Before Travel",
      desc: locale === "pt" ? "Documentação, visto médico e planeamento" : "Documentation, medical visa & planning",
    },
    {
      href: `/${locale}/services/#during-treatment`,
      title: locale === "pt" ? "Durante o Tratamento" : "During Treatment",
      desc: locale === "pt" ? "Receção no aeroporto e apoio local" : "Airport reception & local assistance",
    },
    {
      href: `/${locale}/services/#after-treatment`,
      title: locale === "pt" ? "Após o Tratamento" : "After Treatment",
      desc: locale === "pt" ? "Regresso acompanhado e seguimento" : "Supported return & follow-up",
    },
    {
      href: `/${locale}/why-india/`,
      title: dict.nav.whyIndia,
      desc: locale === "pt" ? "Infraestruturas e departamentos internacionais" : "Infrastructure & international departments",
    },
  ];

  const navLinks = [
    { href: `/${locale}/`, label: dict.nav.home },
    { href: `/${locale}/about/`, label: dict.nav.about },
    { href: `/${locale}/hospitals/`, label: dict.nav.hospitals },
    { href: `/${locale}/doctors/`, label: dict.nav.doctors },
    { href: `/${locale}/how-it-works/`, label: dict.nav.howItWorks },
    { href: `/${locale}/faq/`, label: dict.nav.faq },
    { href: `/${locale}/contact/`, label: dict.nav.contact },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/70 py-3"
          : "bg-white/85 backdrop-blur-sm py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={`/${locale}/`} className="flex items-center shrink-0" aria-label="World2Heal Home">
          <img
            src="/logo/logo.png"
            alt="World2Heal"
            className="h-12 sm:h-11 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          <Link
            href={`/${locale}/`}
            className="text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors"
          >
            {dict.nav.home}
          </Link>
          <Link
            href={`/${locale}/about/`}
            className="text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors"
          >
            {dict.nav.about}
          </Link>

          {/* Treatments Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <Link
              href={`/${locale}/treatments/`}
              className="flex items-center gap-1 text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors py-2"
            >
              {dict.nav.treatments}
              <ChevronDown className={cn("h-4 w-4 transition-transform", megaOpen && "rotate-180")} />
            </Link>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full w-[640px] rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
                >
                  <div className="grid grid-cols-2 gap-3">
                    {TREATMENTS.slice(0, 8).map((t) => (
                      <Link
                        key={t.slug}
                        href={`/${locale}/treatments/${t.slug}/`}
                        className="group flex items-start gap-3 rounded-xl p-2.5 hover:bg-[#F5F8FA] transition-colors"
                      >
                        <div className="mt-0.5 h-2 w-2 rounded-full bg-[#FF7900] shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-[#12344B] group-hover:text-[#FF7900]">
                            {t.title[locale]}
                          </div>
                          <div className="text-xs text-[#475569] line-clamp-1">
                            {t.shortDesc[locale]}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-xs text-[#475569]">14+ {dict.nav.treatments}</span>
                    <Link
                      href={`/${locale}/treatments/`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
                    >
                      {dict.treatmentsSection.viewAll}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href={`/${locale}/hospitals/`}
            className="text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors"
          >
            {dict.nav.hospitals}
          </Link>
          <Link
            href={`/${locale}/doctors/`}
            className="text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors"
          >
            {dict.nav.doctors}
          </Link>

          {/* Our Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href={`/${locale}/services/`}
              className="flex items-center gap-1 text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors py-2"
            >
              {dict.nav.services}
              <ChevronDown className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} />
            </Link>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full w-[360px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
                >
                  <div className="space-y-1">
                    {serviceItems.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="group flex items-start gap-3 rounded-xl p-2.5 hover:bg-[#F5F8FA] transition-colors"
                      >
                        <div className="mt-1.5 h-2 w-2 rounded-full bg-[#159A9A] group-hover:bg-[#FF7900] shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-[#12344B] group-hover:text-[#FF7900]">
                            {s.title}
                          </div>
                          <div className="text-xs text-[#475569]">{s.desc}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end">
                    <Link
                      href={`/${locale}/services/`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7900] hover:underline"
                    >
                      {locale === "pt" ? "Ver Todos os Serviços" : "View All Services"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href={`/${locale}/how-it-works/`}
            className="text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors"
          >
            {dict.nav.howItWorks}
          </Link>
          <Link
            href={`/${locale}/contact/`}
            className="text-sm font-medium text-[#12344B] hover:text-[#FF7900] transition-colors"
          >
            {dict.nav.contact}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href={switchedPath}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#12344B] hover:border-[#FF7900] hover:text-[#FF7900] transition-colors"
            aria-label={`Switch language to ${otherLocale.toUpperCase()}`}
          >
            <Globe className="h-3.5 w-3.5 text-[#159A9A]" />
            <span>{locale.toUpperCase()}</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">{otherLocale.toUpperCase()}</span>
          </Link>

          <Link
            href={`/${locale}/contact/`}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#FF7900]/25 hover:bg-[#E56B00] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            {dict.nav.cta}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-3">
          <Link
            href={switchedPath}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#12344B]"
          >
            <Globe className="h-3.5 w-3.5 text-[#159A9A]" />
            {otherLocale.toUpperCase()}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-[#12344B] hover:bg-slate-100"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[65px] h-[calc(100dvh-65px)] z-50 flex flex-col justify-between overflow-y-auto bg-[#0B2235] text-white px-6 py-8"
          >
            <div className="space-y-2">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF7900]">
                  {locale === "pt" ? "Navegação" : "Navigation"}
                </span>
                <span className="text-[11px] font-medium text-[#159A9A]">
                  Angola → India
                </span>
              </div>

              {[
                ...navLinks,
                { href: `/${locale}/treatments/`, label: dict.nav.treatments },
                { href: `/${locale}/why-india/`, label: dict.nav.whyIndia },
                { href: `/${locale}/partner/`, label: dict.nav.partner },
              ].map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * idx, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "group flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-all",
                        isActive
                          ? "bg-[#FF7900]/15 text-[#FF7900]"
                          : "text-slate-100 hover:bg-white/5 hover:text-[#FF7900]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-1 group-hover:opacity-100 text-[#FF7900]" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
              <Link
                href={`/${locale}/contact/`}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF7900] px-6 py-4 text-base font-semibold text-white shadow-lg hover:bg-[#E56B00] transition-colors"
              >
                {dict.nav.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-center text-xs text-slate-400">
                {dict.hero.headline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
