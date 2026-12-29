"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION_EASE, prefersReducedMotion } from "@/lib/motion";

export function PageHeroAnimator({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;

    const ctx = gsap.context(() => {
      const targets = ref.current?.children;
      if (!targets || targets.length === 0) return;

      gsap.fromTo(
        targets,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: MOTION_EASE.gsapStrong,
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
