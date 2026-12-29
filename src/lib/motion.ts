export const MOTION_DURATION = {
  micro: 0.22,
  content: 0.75,
  cinematic: 1.15,
  page: 0.4,
  stagger: 0.09,
} as const;

export const MOTION_EASE = {
  smooth: [0.22, 1, 0.36, 1] as const,
  gsapOut: "power3.out",
  gsapStrong: "power4.out",
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
