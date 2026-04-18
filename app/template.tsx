"use client";

import { motion } from "framer-motion";
import { easeWipe } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
      >
        {children}
      </motion.div>

      <motion.div
        aria-hidden
        className="fixed inset-0 z-[150] bg-primary pointer-events-none origin-left"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        exit={{ scaleX: 1 }}
        transition={{ duration: 0.6, ease: easeWipe }}
        style={{ transformOrigin: "right center" }}
      />
    </>
  );
}
