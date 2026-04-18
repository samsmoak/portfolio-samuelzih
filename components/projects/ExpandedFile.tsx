"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { Github } from "@/components/shared/BrandIcons";
import { useEffect, useRef } from "react";
import type { Project } from "@/types";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

const isReal = (url?: string) => !!url && url !== "#" && url.length > 1;

export function ExpandedFile({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const linkHover = useCursorHandlers("link");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    if (scrollRef.current) scrollRef.current.scrollTop = 0;

    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <>
      {/* dim/letterbox backdrop — click to close */}
      <motion.button
        type="button"
        aria-label="Close project"
        onClick={onClose}
        data-lenis-prevent
        {...linkHover}
        className="fixed inset-0 z-[155] bg-bg/75 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.4 } }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
      />

      {/* center panel — uses shared layoutId so the folder flies in from its position */}
      <motion.div
        layoutId={`file-${project.id}`}
        transition={{ type: "spring", stiffness: 200, damping: 30, mass: 0.8 }}
        className="fixed top-0 bottom-0 left-0 right-0 mx-auto z-[160] w-[min(78vw,1180px)] bg-surface"
        style={{ overflow: "hidden" }}
      >
        {/* The actual scroll container — separate from the layoutId target so
            framer-motion's layout animation doesn't fight the scroll position. */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          className="absolute inset-0 overflow-y-auto overscroll-contain"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {/* close button (sticks while scrolling) */}
          <motion.button
            onClick={onClose}
            aria-label="Close"
            {...linkHover}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 0.3 } }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ rotate: 90 }}
            transition={{ type: "spring", stiffness: 240, damping: 18 }}
            className="fixed top-5 right-[calc(50%-min(39vw,590px)+20px)] z-50 h-11 w-11 inline-flex items-center justify-center rounded-full bg-bg/80 border border-border backdrop-blur text-text"
          >
            <X size={18} />
          </motion.button>

          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { delayChildren: 0.3, staggerChildren: 0.06 },
              },
            }}
          >
            {/* hero image */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-bg overflow-hidden"
            >
              <Image
                src={project.hero}
                alt={`${project.title} hero`}
                fill
                priority
                sizes="100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface" />
            </motion.div>

            <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14 py-10 lg:py-14">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="flex flex-wrap items-center gap-3 mb-6"
              >
                <span className="font-mono text-[10px] tracking-[0.3em] text-primary px-3 py-1 rounded-full border border-primary/40 bg-primary/5">
                  {project.year}
                </span>
                <span className="font-sub text-xs text-muted">
                  {project.role}
                </span>
              </motion.div>

              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-balance leading-tight"
              >
                {project.title}
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="mt-4 font-sub text-lg text-text/85 leading-relaxed text-balance"
              >
                {project.oneLiner}
              </motion.p>

              {project.metrics && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                  className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3"
                >
                  {project.metrics.map((m) => (
                    <div key={m.label} className="surface rounded-xl p-4">
                      <div className="font-display font-bold text-2xl text-primary text-glow">
                        {m.value}
                      </div>
                      <div className="font-mono text-[10px] tracking-widest text-muted mt-1">
                        {m.label.toUpperCase()}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6 },
                  },
                }}
                className="mt-12 space-y-5 font-sans text-text/80 text-base leading-[1.8]"
              >
                {project.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </motion.div>

              {project.sections && project.sections.length > 0 && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                  className="mt-14 space-y-10"
                >
                  {project.sections.map((s) => (
                    <section key={s.heading}>
                      <h3 className="font-display font-bold text-xl md:text-2xl text-text mb-3 leading-snug">
                        {s.heading}
                      </h3>
                      <div className="space-y-4 font-sans text-text/80 text-base leading-[1.8]">
                        {s.body.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </motion.div>
              )}

              {project.screens && project.screens.length > 0 && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                  className="mt-14"
                >
                  <h3 className="font-mono text-xs tracking-[0.25em] text-primary mb-4">
                    IN THE APP
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {project.screens.map((s) => (
                      <figure
                        key={s.src}
                        className="group surface rounded-xl overflow-hidden flex flex-col"
                      >
                        <div className="relative w-full aspect-[9/16] bg-bg overflow-hidden">
                          <Image
                            src={s.src}
                            alt={s.alt}
                            fill
                            sizes="(max-width: 768px) 50vw, 33vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        {s.caption && (
                          <figcaption className="px-3 py-2 font-mono text-[10px] tracking-wide text-muted leading-snug">
                            {s.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </motion.div>
              )}

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6 },
                  },
                }}
                className="mt-14"
              >
                <h3 className="font-mono text-xs tracking-[0.25em] text-primary mb-4">
                  KEY FEATURES
                </h3>
                <ul className="space-y-3">
                  {project.features.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, root: scrollRef }}
                      transition={{ delay: 0.05 * i, duration: 0.5 }}
                      className="flex gap-3 font-sans text-text/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary text-glow shrink-0" />
                      <span>{f}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6 },
                  },
                }}
                className="mt-12"
              >
                <h3 className="font-mono text-xs tracking-[0.25em] text-primary mb-4">
                  STACK
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs text-primary-soft px-2.5 py-1 rounded border border-primary/30 bg-primary/5"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6 },
                  },
                }}
                className="mt-14 flex flex-wrap gap-3"
              >
                {isReal(project.liveUrl) ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    {...linkHover}
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-white font-sub text-sm hover:bg-primary/90 transition-colors"
                  >
                    Live Site
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-muted font-sub text-sm">
                    Live Site · Coming soon
                  </span>
                )}
                {isReal(project.githubUrl) ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    {...linkHover}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-text/30 text-text font-sub text-sm hover:border-text hover:bg-text/5 transition-colors"
                  >
                    <Github size={15} /> GitHub
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-muted font-sub text-sm">
                    <Github size={15} /> Repo · Private
                  </span>
                )}
              </motion.div>

              <div className="h-20" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
