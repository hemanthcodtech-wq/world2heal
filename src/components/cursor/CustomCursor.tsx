"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Play } from "lucide-react";
import { useCursor, type CursorState } from "./CursorProvider";
import { prefersReducedMotion } from "@/lib/motion";

export function CustomCursor() {
  const { cursorState, setCursorState, locale } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const xDot = gsap.quickTo(dot, "x", { duration: 0.05, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.05, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.22, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("input, textarea, select, [data-cursor='native']")) {
        setCursorState("native");
        return;
      }

      const customEl = target.closest<HTMLElement>("[data-cursor]");
      if (customEl) {
        const state = customEl.dataset.cursor as CursorState;
        setCursorState(state || "default");
        return;
      }

      if (target.closest("a, button, [role='button']")) {
        setCursorState("link");
        return;
      }

      setCursorState("default");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled, setCursorState]);

  if (!enabled) return null;

  const isHidden = !visible || cursorState === "native";

  const isPt = locale === "pt";
  const labels: Record<string, string> = {
    view: isPt ? "Ver" : "View",
    explore: isPt ? "Explorar" : "Explore",
    drag: isPt ? "← Arrastar →" : "← Drag →",
  };

  const sizeMap: Record<CursorState, number> = {
    default: 34,
    link: 48,
    view: 64,
    explore: 72,
    drag: 80,
    play: 56,
    native: 0,
  };

  const size = sizeMap[cursorState];
  const isFilled =
    cursorState === "view" ||
    cursorState === "explore" ||
    cursorState === "drag" ||
    cursorState === "play";

  return (
    <>
      {/* Inner 6px Orange Dot */}
      <div
        ref={dotRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#FF7900] ${
          isHidden || isFilled ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      />

      {/* Outer Ring / Labelled Circle (position owned exclusively by GSAP) */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9998] ${
          isHidden ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <div
          style={{
            width: size,
            height: size,
            transform: `scale(${pressed ? 0.8 : 1})`,
          }}
          className={`flex items-center justify-center rounded-full transition-[width,height,background-color,transform] duration-200 ease-out ${
            isFilled
              ? "bg-[#FF7900] text-[#0B2235] shadow-lg"
              : "border border-[#FF7900] bg-transparent text-[#FF7900]"
          }`}
        >
          {cursorState === "link" && <ArrowUpRight className="h-4 w-4" />}
          {cursorState === "play" && <Play className="h-5 w-5 fill-current" />}
          {(cursorState === "view" || cursorState === "explore" || cursorState === "drag") && (
            <span className="text-[11px] font-extrabold uppercase tracking-wider">
              {labels[cursorState]}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
