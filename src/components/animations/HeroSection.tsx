"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MOTION_EASE, prefersReducedMotion } from "@/lib/motion";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  locale: string;
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  scrollLabel: string;
}

export function HeroSection({
  locale,
  badge,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  scrollLabel,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.gsapStrong } });

      tl.fromTo(
        ".hero-bg-mask",
        { clipPath: "inset(6% 0% 6% 0%)", opacity: 0.6 },
        { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.25 }
      )
        .fromTo(
          ".hero-stagger",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
          "-=0.8"
        );

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[88vh] flex items-center bg-[#0B2235] text-white overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          ref={bgRef}
          src="/images/hero/hero-consultation.jpg"
          alt="World2Heal International Medical Consultation"
          className="hero-bg-mask h-full w-full object-cover object-[68%_22%] sm:object-[center_22%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2235]/80 via-[#0B2235]/35 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-6">
          <span className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#FF7900]/40 bg-[#FF7900]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF7900]">
            <span className="h-2 w-2 rounded-full bg-[#FF7900]" />
            {badge}
          </span>

          <h1 className="hero-stagger text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            {headline}
          </h1>

          <p className="hero-stagger text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
            {subheadline}
          </p>

          <div className="hero-stagger flex flex-col sm:flex-row gap-4 pt-2">
            <MagneticButton>
              <Link
                href={`/${locale}/contact/`}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF7900] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#FF7900]/30 hover:bg-[#E56B00] hover:shadow-xl hover:shadow-[#FF7900]/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                {primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href={`/${locale}/treatments/`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-200"
              >
                {secondaryCta}
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1 text-xs text-slate-300/80">
        <span>{scrollLabel}</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#FF7900]" />
      </div>
    </section>
  );
}
