"use client";

import { motion, useReducedMotion } from "framer-motion";

const seedRotation = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  const v = (x - Math.floor(x)) * 14 - 7; // -7 to +7 deg
  return v;
};

export function SkillPill({
  label,
  index,
}: {
  label: string;
  index: number;
}) {
  const reduce = useReducedMotion();
  const restRot = reduce ? 0 : seedRotation(index);

  return (
    <motion.span
      initial={{ opacity: 0, y: 24, rotate: restRot - 12, scale: 0.9 }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: restRot,
        scale: 1,
      }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 22,
        delay: index * 0.04,
      }}
      whileHover={{
        y: -6,
        rotate: 0,
        scale: 1.06,
        boxShadow: "0 14px 30px rgba(124,58,237,0.35)",
      }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface text-text/90 font-mono text-xs cursor-default select-none"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary text-glow" />
      {label}
    </motion.span>
  );
}
