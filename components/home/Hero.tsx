"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { HeroSceneLazy } from "@/components/three/R3FBackground";
import { useCursorHandlers } from "@/components/shared/CursorProvider";
import { wordReveal, stagger } from "@/lib/motion";

export function Hero() {
  const linkHover = useCursorHandlers("link");
  const reduce = useReducedMotion();

  const line1 = "Samuel Zih";
  const line2 = "Software Engineer";

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <HeroSceneLazy />
      </div>

      <div className="absolute inset-0 z-10 bg-gradient-to-b from-bg/40 via-bg/20 to-bg pointer-events-none" />

      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 lg:px-10 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Left — type + CTAs */}
          <div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="space-y-3"
            >
              {[line1, line2].map((line, lineIndex) => (
                <h1
                  key={line}
                  className="font-display font-bold leading-[0.95] text-[12vw] md:text-[8vw] lg:text-[5.6vw] xl:text-[5.2rem] text-balance"
                  aria-label={line}
                >
                  {line.split(" ").map((word, i) => (
                    <span
                      key={`${word}-${i}`}
                      className="inline-block overflow-hidden align-bottom mr-[0.18em] last:mr-0"
                    >
                      {reduce ? (
                        <span
                          className={
                            lineIndex === 1 ? "text-primary text-glow" : "text-text"
                          }
                        >
                          {word}
                        </span>
                      ) : (
                        <motion.span
                          variants={wordReveal}
                          className={`inline-block ${
                            lineIndex === 1 ? "text-primary text-glow" : "text-text"
                          }`}
                        >
                          {word}
                        </motion.span>
                      )}
                    </span>
                  ))}
                </h1>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-xl font-sub text-lg md:text-xl text-muted text-balance leading-relaxed"
            >
              I build fast, beautiful, scalable digital products — from distributed
              backends to AI-driven mobile experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/projects"
                {...linkHover}
                className="group inline-flex items-center gap-2 font-sub text-sm font-medium px-6 py-3.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-all animate-pulse-glow"
              >
                View My Work
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/contact"
                {...linkHover}
                className="inline-flex items-center gap-2 font-sub text-sm font-medium px-6 py-3.5 rounded-full border border-text/30 text-text hover:border-text hover:bg-text/5 transition-all"
              >
                Let&apos;s Talk
              </Link>
            </motion.div>
          </div>

          {/* Right — profile portrait */}
          <PortraitCard reduce={!!reduce} />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-muted"
        aria-hidden
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <ChevronDown size={18} className="animate-bounce-down text-primary" />
      </motion.div>
    </section>
  );
}

function PortraitCard({ reduce }: { reduce: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: reduce ? 0 : 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: reduce ? 0 : 1.5 }}
      transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto lg:mx-0 lg:ml-auto w-[260px] sm:w-[300px] lg:w-[360px] aspect-[4/5]"
    >
      {/* glow */}
      <div
        className="absolute -inset-6 rounded-[28px] pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 50%, rgba(124,58,237,0.45) 0%, rgba(124,58,237,0) 70%)",
          filter: "blur(8px)",
        }}
        aria-hidden
      />

      {/* frame */}
      <motion.div
        animate={
          reduce
            ? {}
            : {
                y: [0, -8, 0],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full rounded-2xl overflow-hidden border border-border"
        style={{
          boxShadow:
            "0 24px 60px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(196,181,253,0.18)",
        }}
      >
        <Image
          src="/images/profile.png"
          alt="Samuel Zih portrait"
          fill
          priority
          sizes="(max-width: 1024px) 300px, 360px"
          className="object-cover object-center"
        />

        {/* subtle inner gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent pointer-events-none" />

        {/* corner badge */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-2 bg-bg/70 backdrop-blur px-2.5 py-1 rounded-full border border-border">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[9px] tracking-[0.25em] text-text/85">
            AVAILABLE
          </span>
        </div>
      </motion.div>

      {/* meta strip below */}
      <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-muted px-1">
        <span>ALEXANDRIA · VA</span>
        <span className="text-primary">M.ENG · VT</span>
      </div>
    </motion.div>
  );
}
