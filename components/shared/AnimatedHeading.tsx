"use client";

import { motion, useReducedMotion } from "framer-motion";
import { wordReveal, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  once?: boolean;
};

export function AnimatedHeading({
  text,
  className,
  as = "h2",
  delay = 0,
  once = true,
}: Props) {
  const Tag = motion[as];
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    const Static = as;
    return <Static className={className}>{text}</Static>;
  }

  return (
    <Tag
      className={cn(className)}
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px" }}
      transition={{ delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0"
        >
          <motion.span variants={wordReveal} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
