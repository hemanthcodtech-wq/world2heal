"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Plane } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(MotionPathPlugin);

const STORAGE_KEY = "w2h_splash_seen";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<SVGCircleElement>(null);
  const orbitRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const crossRef = useRef<SVGGElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (prefersReducedMotion() || sessionStorage.getItem(STORAGE_KEY) === "1") {
      setVisible(false);
      return;
    }

    // Fail-safe removal after 3.5s
    const failSafe = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
    }, 3500);

    const ctx = gsap.context(() => {
      const orbit = orbitRef.current;
      if (orbit) {
        const len = orbit.getTotalLength();
        gsap.set(orbit, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem(STORAGE_KEY, "1");
          setVisible(false);
        },
      });

      // Phase 1 (0.0 - 0.5s): Orange globe reveal
      tl.fromTo(
        globeRef.current,
        { scale: 0.4, opacity: 0, transformOrigin: "50% 50%" },
        { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" },
        0
      );

      // Phase 2 (0.5 - 1.2s): Airplane along orbital path + trail draw
      if (orbit && planeRef.current) {
        tl.to(
          orbit,
          { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" },
          0.5
        ).to(
          planeRef.current,
          {
            opacity: 1,
            motionPath: {
              path: orbit,
              align: orbit,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            duration: 0.7,
            ease: "power2.inOut",
          },
          0.5
        );
      }

      // Phase 3 (1.2 - 1.8s): Healthcare cross + original World2Heal logo
      tl.fromTo(
        crossRef.current,
        { scale: 0.6, opacity: 0, transformOrigin: "50% 50%" },
        { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" },
        1.2
      ).fromTo(
        logoRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
        1.3
      );

      // Phase 4 (1.8 - 2.4s): Tagline fade-up + thin orange progress line
      tl.fromTo(
        taglineRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        1.8
      ).fromTo(
        progressRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.55, ease: "power2.out" },
        1.85
      );

      // Phase 5 (2.4 - 3.0s): Seamless exit transition
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.6,
          ease: "power4.inOut",
        },
        2.4
      );
    }, overlayRef);

    return () => {
      clearTimeout(failSafe);
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B2235] px-6 text-center"
      aria-hidden="true"
    >
      {/* Subtle radial orange glow */}
      <div
        className="pointer-events-none absolute h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF7900 0%, transparent 70%)" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-5">
        {/* Phase 1-3: SVG Globe, Orbital Trail, Airplane & Cross */}
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none">
          <circle ref={globeRef} cx="60" cy="60" r="28" fill="#FF7900" opacity="0" />
          <path
            ref={orbitRef}
            d="M 18 72 C 30 22, 92 22, 102 68"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <g ref={crossRef} opacity="0">
            <rect x="57" y="48" width="6" height="24" rx="2" fill="#FFFFFF" />
            <rect x="48" y="57" width="24" height="6" rx="2" fill="#FFFFFF" />
          </g>
          <g ref={planeRef} opacity="0" transform="translate(18, 72)">
            <g transform="translate(-8, -8)">
              <Plane className="h-4 w-4 text-white" />
            </g>
          </g>
        </svg>

        {/* Original World2Heal Logo on high-contrast pill */}
        <div
          ref={logoRef}
          className="rounded-2xl bg-white/95 px-5 py-2.5 shadow-xl opacity-0"
        >
          <img src="/logo/logo.png" alt="World2Heal" className="h-10 w-auto" />
        </div>

        {/* Phase 4: Tagline + Thin Orange Progress Line */}
        <p
          ref={taglineRef}
          className="text-sm sm:text-base font-medium tracking-wide text-slate-200 opacity-0"
        >
          Your Health Journey. Our Commitment.
        </p>
        <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/15">
          <div ref={progressRef} className="h-full w-full bg-[#FF7900] origin-left scale-x-0" />
        </div>
      </div>
    </div>
  );
}
