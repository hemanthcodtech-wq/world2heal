"use client";

import { motion } from "motion/react";

interface AngolaIndiaMapProps {
  luandaLabel: string;
  indiaLabel: string;
}

export function AngolaIndiaMap({ luandaLabel, indiaLabel }: AngolaIndiaMapProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
    >
      <img
        src="/images/travel/angola-india-corridor.jpg"
        alt={`${luandaLabel} to ${indiaLabel} Medical Travel Corridor`}
        className="w-full h-auto object-cover"
      />
    </motion.div>
  );
}
