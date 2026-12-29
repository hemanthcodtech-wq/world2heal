"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Plane } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

interface AngolaIndiaMapProps {
  luandaLabel: string;
  indiaLabel: string;
}

export function AngolaIndiaMap({ luandaLabel, indiaLabel }: AngolaIndiaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !pathRef.current || !containerRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: "power2.inOut",
      });

      if (planeRef.current) {
        tl.to(
          planeRef.current,
          {
            motionPath: {
              path: path,
              align: path,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            duration: 1.8,
            ease: "power2.inOut",
          },
          0
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B2235] p-6 sm:p-10 text-white shadow-2xl"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-widest text-[#159A9A]">
          <span>{luandaLabel}</span>
          <span>{indiaLabel}</span>
        </div>

        <div className="relative h-56 sm:h-64 w-full">
          <svg
            viewBox="0 0 600 220"
            className="h-full w-full"
            fill="none"
            aria-label="Angola to India medical travel route illustration"
          >
            <path
              d="M70 70 C100 55, 145 75, 155 115 C160 145, 130 185, 105 180 C85 175, 65 130, 70 70 Z"
              fill="#12344B"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <path
              d="M415 55 C455 45, 505 60, 515 100 C520 130, 480 165, 455 155 C430 145, 405 95, 415 55 Z"
              fill="#12344B"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />

            <path
              d="M122 135 Q 290 25, 462 105"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />

            <path
              ref={pathRef}
              d="M122 135 Q 290 25, 462 105"
              stroke="#FF7900"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <circle cx="122" cy="135" r="14" fill="#FF7900" opacity="0.2">
              <animate attributeName="r" values="8;18;8" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.35;0.05;0.35" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="122" cy="135" r="6" fill="#FF7900" />

            <circle cx="462" cy="105" r="14" fill="#159A9A" opacity="0.25">
              <animate attributeName="r" values="8;18;8" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0.05;0.4" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="462" cy="105" r="6" fill="#159A9A" />

            <g ref={planeRef} transform="translate(122, 135)">
              <circle r="14" fill="#FF7900" />
              <g transform="translate(-8, -8)">
                <Plane className="h-4 w-4 text-white" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
