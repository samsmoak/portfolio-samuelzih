"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "./CursorProvider";

export function CustomCursor() {
  const { variant } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 240, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 240, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener("change", update);
    return () => finePointer.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    window.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
      window.removeEventListener("mouseenter", enter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isLink = variant === "link";
  const isOpen = variant === "open";

  return (
    <>
      {/* dot */}
      <motion.div
        aria-hidden
        style={{ x, y }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isOpen ? 0 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed top-0 left-0 z-[200] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-2 w-2 rounded-full bg-white" />
      </motion.div>

      {/* ring */}
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed top-0 left-0 z-[199] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            width: isOpen ? 72 : isLink ? 60 : 32,
            height: isOpen ? 72 : isLink ? 60 : 32,
            backgroundColor: isLink || isOpen ? "rgba(124,58,237,0.18)" : "rgba(124,58,237,0)",
            borderColor: isLink || isOpen ? "rgba(124,58,237,0.9)" : "rgba(196,181,253,0.45)",
            opacity: visible ? 1 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 24,
          }}
          className="rounded-full border flex items-center justify-center"
        >
          {isOpen && (
            <span className="font-mono text-[10px] tracking-widest text-white">
              OPEN
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
