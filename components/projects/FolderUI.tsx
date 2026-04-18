"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { projects } from "@/lib/projects";
import { FileCard } from "./FileCard";
import { ExpandedFile } from "./ExpandedFile";

const TAB_LEFT_PCTS = [15, 38.33, 61.66, 85];

export function FolderUI({ initialOpenSlug }: { initialOpenSlug?: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (!initialOpenSlug) return;
    const project = projects.find((p) => p.slug === initialOpenSlug);
    if (project) setSelectedId(project.id);
  }, [initialOpenSlug]);

  const selected = projects.find((p) => p.id === selectedId) ?? null;

  return (
    <LayoutGroup id="projects-folder">
      <section className="relative w-full">
        {/* Desktop / tablet — drawer with folders */}
        <div className="relative hidden md:block">
          <div className="desk-surface relative w-full min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden px-6 lg:px-10 py-16">
            <Particles />

            {/* Heading above the drawer */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center pointer-events-none">
              <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-3">
                ARCHIVE · 04 FOLDERS
              </p>
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-balance">
                Pull a folder.
              </h1>
            </div>

            {/* THE DRAWER */}
            <Drawer hovered={hovered}>
              {projects.map((p, i) => (
                <FileCard
                  key={p.id}
                  project={p}
                  index={i}
                  total={projects.length}
                  isHovered={hovered === p.id}
                  onHover={setHovered}
                  onSelect={setSelectedId}
                  tabLeftPct={TAB_LEFT_PCTS[i] ?? 50}
                />
              ))}
            </Drawer>

            <p className="absolute bottom-10 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-muted pointer-events-none">
              HOVER A FOLDER TO PEEK · CLICK TO OPEN
            </p>
          </div>
        </div>

        {/* Mobile fallback */}
        <div className="md:hidden px-6 py-12 space-y-5">
          <div className="text-center mb-8">
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary mb-3">
              01 — PROJECTS
            </p>
            <h1 className="font-display font-bold text-4xl">Selected Work</h1>
          </div>
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className="block w-full text-left surface rounded-xl p-5 hover:border-primary transition-colors"
            >
              <p className="font-mono text-[10px] tracking-[0.25em] text-primary mb-2">
                {p.year}
              </p>
              <h3 className="font-display font-bold text-2xl">{p.title}</h3>
              <p className="mt-2 font-sub text-sm text-muted line-clamp-3">
                {p.oneLiner}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[9px] text-primary px-1.5 py-0.5 rounded border border-primary/30"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <ExpandedFile
              project={selected}
              onClose={() => setSelectedId(null)}
            />
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
}

/** Drawer chrome: front lip, side walls, interior shadow.  */
function Drawer({
  children,
  hovered,
}: {
  children: React.ReactNode;
  hovered: string | null;
}) {
  return (
    <div
      className="relative"
      style={{
        width: "min(95vw, 1100px)",
        height: 720,
        marginTop: 80,
      }}
    >
      {/* Drawer back wall (slightly tapered for depth) */}
      <svg
        viewBox="0 0 1100 720"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="drawerBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B0A10" />
            <stop offset="100%" stopColor="#1A1426" />
          </linearGradient>
          <linearGradient id="drawerInteriorShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.7" />
            <stop offset="40%" stopColor="#000000" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lipGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#221C30" />
            <stop offset="50%" stopColor="#15101F" />
            <stop offset="100%" stopColor="#0A0712" />
          </linearGradient>
          <linearGradient id="lipTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B2D55" />
            <stop offset="100%" stopColor="#1B1230" />
          </linearGradient>
          <linearGradient id="sideWall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1A1426" />
            <stop offset="100%" stopColor="#0B0810" />
          </linearGradient>
        </defs>

        {/* Back wall — receding (trapezoid) */}
        <path
          d="M 60 60 L 1040 60 L 1080 580 L 20 580 Z"
          fill="url(#drawerBack)"
          stroke="#2A1F3D"
          strokeWidth="1"
        />

        {/* Interior shadow (top → middle) */}
        <path
          d="M 60 60 L 1040 60 L 1080 580 L 20 580 Z"
          fill="url(#drawerInteriorShadow)"
        />

        {/* Left side wall (perspective) */}
        <path
          d="M 0 580 L 60 60 L 60 60 L 20 580 Z"
          fill="url(#sideWall)"
          opacity="0.85"
        />
        {/* Right side wall (perspective) */}
        <path
          d="M 1100 580 L 1040 60 L 1040 60 L 1080 580 Z"
          fill="url(#sideWall)"
          opacity="0.85"
          transform="scale(-1,1) translate(-1100,0)"
        />

        {/* Inner top edge highlight (the rim folders sit behind) */}
        <line
          x1="60"
          y1="60"
          x2="1040"
          y2="60"
          stroke="#7C3AED"
          strokeWidth="0.6"
          opacity="0.35"
        />
      </svg>

      {/* The folders themselves — contained in the drawer interior */}
      <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none">
        <div className="relative w-full h-full pointer-events-auto">
          {children}
        </div>
      </div>

      {/* Drawer FRONT LIP — overlays the bottom of the front folder, hides its lower edge */}
      <svg
        viewBox="0 0 1100 220"
        preserveAspectRatio="none"
        className="absolute left-0 right-0 bottom-0 w-full pointer-events-none"
        style={{ height: 220, zIndex: 90 }}
        aria-hidden
      >
        {/* lip body */}
        <path
          d="M 0 60 Q 0 40 20 40 L 1080 40 Q 1100 40 1100 60 L 1100 200 Q 1100 220 1080 220 L 20 220 Q 0 220 0 200 Z"
          fill="url(#lipGrad)"
          stroke="#2A1F3D"
          strokeWidth="1"
        />
        {/* top rim of lip */}
        <path
          d="M 20 40 L 1080 40 L 1095 70 L 5 70 Z"
          fill="url(#lipTop)"
        />
        {/* primary accent line where folder bases meet lip */}
        <line
          x1="0"
          y1="40"
          x2="1100"
          y2="40"
          stroke="#7C3AED"
          strokeWidth="0.6"
          opacity="0.4"
        />
        {/* drawer handle */}
        <g transform="translate(550,148)">
          <rect
            x="-60"
            y="-10"
            width="120"
            height="20"
            rx="10"
            fill="#0A0712"
            stroke="#3B2D55"
            strokeWidth="1"
          />
          <rect
            x="-50"
            y="-3"
            width="100"
            height="2"
            rx="1"
            fill="#7C3AED"
            opacity={hovered ? 0.7 : 0.35}
          />
        </g>
      </svg>

      {/* Floor shadow under drawer */}
      <div
        className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[80%] h-10 rounded-[50%] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
    </div>
  );
}

function Particles() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const dots = Array.from({ length: 14 }).map((_, i) => {
    const seed = (i + 1) * 137.508;
    return {
      left: (seed * 7.123) % 100,
      top: (seed * 4.917) % 100,
      delay: (i % 8) * 0.6,
      duration: 6 + ((i * 7) % 6),
    };
  });
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-primary/60"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            boxShadow: "0 0 10px rgba(124,58,237,0.6)",
          }}
          animate={{
            y: [0, -28, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
