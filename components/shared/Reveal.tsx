"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  variant?: "fade-up" | "stagger";
  customVariants?: Variants;
  as?: "div" | "section" | "ul" | "ol" | "header" | "footer";
};

export function Reveal({
  children,
  className,
  delay = 0,
  once = true,
  variant = "fade-up",
  customVariants,
  as = "div",
}: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  const v = customVariants ?? (variant === "stagger" ? stagger : fadeUp);

  return (
    <Tag
      className={cn(className)}
      variants={v}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-8% 0px" }}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}
