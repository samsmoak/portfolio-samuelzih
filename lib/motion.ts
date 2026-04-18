import type { Variants, Transition } from "framer-motion";

export const ease = [0.25, 0.1, 0.25, 1] as const;
export const easeOut = [0.16, 1, 0.3, 1] as const;
export const easeWipe = [0.76, 0, 0.24, 1] as const;

export const spring: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 26,
  mass: 0.6,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease } },
};

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const staggerSlow: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

export const wordReveal: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.8, ease: easeOut },
  },
};

export const cardLift: Variants = {
  rest: { y: 0, scale: 1, transition: spring },
  hover: { y: -8, scale: 1.01, transition: spring },
};
