"use client";

import { motion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageReveal({ src, alt, className = "" }: ImageRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: "inset(8% 0% 8% 0% round 24px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: MOTION_DURATION.cinematic, ease: MOTION_EASE.smooth }}
      className="overflow-hidden rounded-3xl"
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: MOTION_DURATION.cinematic, ease: MOTION_EASE.smooth }}
        className={className}
      />
    </motion.div>
  );
}
