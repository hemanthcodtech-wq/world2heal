"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.page, ease: MOTION_EASE.smooth }}
    >
      {children}
    </motion.div>
  );
}
