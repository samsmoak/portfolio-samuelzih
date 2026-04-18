"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

type Props = {
  project: Project;
  index: number;
  total: number;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  /** x-position of the tab as percentage of folder width, 0..100 */
  tabLeftPct: number;
};

// Each folder behind the front rises by this many px so its tab clears the one in front.
const DEPTH_STEP_Y = 22;
// Hover lift — folder slides up to reveal more of its body that was hidden behind the folder in front.
const HOVER_LIFT = 90;
// Folder body height (px). Tab sits ABOVE this.
const FOLDER_HEIGHT = 380;
// Tab geometry
const TAB_HEIGHT = 44;
const TAB_WIDTH = 200;
// Distance from drawer floor at which the FRONT folder's bottom sits (clears the lip).
const FRONT_BOTTOM = 40;

export function FileCard({
  project,
  index,
  total,
  isHovered,
  onHover,
  onSelect,
  tabLeftPct,
}: Props) {
  const linkHover = useCursorHandlers("link");
  const accent = project.accent ?? "#7C3AED";

  // index 0 = FRONT folder (closest, lowest); larger index = further back, higher
  const baseY = -index * DEPTH_STEP_Y;
  const liftY = isHovered ? -HOVER_LIFT : 0;

  // back folders are progressively dimmer
  const baseBrightness = 1 - index * 0.05;

  return (
    <motion.div
      layoutId={`file-${project.id}`}
      initial={false}
      animate={{
        y: baseY + liftY,
        filter: `brightness(${isHovered ? 1.08 : baseBrightness})`,
      }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 28,
        mass: 0.55,
      }}
      onMouseEnter={() => {
        linkHover.onMouseEnter();
      }}
      onMouseLeave={() => {
        onHover(null);
        linkHover.onMouseLeave();
      }}
      onClick={() => onSelect(project.id)}
      style={{
        position: "absolute",
        left: "5%",
        right: "5%",
        bottom: FRONT_BOTTOM,
        height: FOLDER_HEIGHT,
        zIndex: isHovered ? 90 : 10 + (total - 1 - index),
        pointerEvents: "auto",
        cursor: "none",
      }}
      role="button"
      tabIndex={-1}
      aria-label={`Open ${project.title}`}
    >
      {/* TAB — only the tab triggers the lift. Once lifted, motion.div's
          onMouseLeave keeps the folder up while the cursor moves over the
          body, so there's no enter/leave bobbing across tab ↔ body. */}
      <button
        type="button"
        onClick={() => onSelect(project.id)}
        onMouseEnter={() => {
          onHover(project.id);
          linkHover.onMouseEnter();
        }}
        onFocus={() => onHover(project.id)}
        onBlur={() => onHover(null)}
        aria-label={`Open ${project.title}`}
        aria-expanded={isHovered}
        style={{
          position: "absolute",
          top: -TAB_HEIGHT + 4,
          left: `calc(${tabLeftPct}% - ${TAB_WIDTH / 2}px)`,
          width: TAB_WIDTH,
          height: TAB_HEIGHT,
          background: `linear-gradient(180deg, ${accent} 0%, ${darken(accent, 0.2)} 100%)`,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          boxShadow: isHovered
            ? `0 -8px 24px -4px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -2px 0 rgba(0,0,0,0.3)`
            : `0 -4px 12px -2px ${accent}44, inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -2px 0 rgba(0,0,0,0.25)`,
          cursor: "none",
          transition: "box-shadow 250ms ease",
        }}
        className="px-3 flex items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <span className="font-mono text-[9px] tracking-[0.2em] text-white/85 shrink-0">
          0{index + 1}
        </span>
        <span className="block w-px h-3 bg-white/30 shrink-0" />
        <span className="font-display text-sm font-bold text-white truncate leading-none">
          {project.title}
        </span>
      </button>

      {/* FOLDER BODY */}
      <div
        className="relative w-full h-full rounded-md overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #221C2E 0%, #181321 50%, #0F0B17 100%)",
          boxShadow: isHovered
            ? "0 30px 50px -10px rgba(0,0,0,0.85), 0 0 0 1px rgba(196,181,253,0.2), inset 0 1px 0 rgba(255,255,255,0.05)"
            : "0 18px 30px -10px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* paper grain */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none mix-blend-overlay"
          aria-hidden
        >
          <filter id={`grain-${project.id}`}>
            <feTurbulence baseFrequency="0.85" numOctaves="2" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain-${project.id})`} />
        </svg>

        {/* accent strip aligned under the tab */}
        <div
          className="absolute top-0 h-[3px]"
          style={{
            left: `calc(${tabLeftPct}% - ${TAB_WIDTH / 2}px)`,
            width: TAB_WIDTH,
            background: accent,
            opacity: 0.85,
          }}
          aria-hidden
        />

        {/* contents */}
        <div className="relative h-full px-8 py-6 flex flex-col">
          <div className="flex items-center gap-3 mb-2">
            <span
              className="font-mono text-[10px] tracking-[0.25em] uppercase"
              style={{ color: accent }}
            >
              {project.year} · {project.role.split("·")[0].trim()}
            </span>
          </div>
          <h3 className="font-display font-bold text-3xl text-text leading-tight">
            {project.title}
          </h3>

          <p
            className={`mt-3 font-sub text-sm leading-relaxed text-muted transition-colors duration-300 ${
              isHovered ? "line-clamp-none text-text/90" : "line-clamp-1"
            }`}
          >
            {project.oneLiner}
          </p>

          <motion.div
            initial={false}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 6,
            }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5"
            aria-hidden={!isHovered}
          >
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 8).map((s) => (
                <span
                  key={s}
                  className="font-mono text-[10px] tracking-wide text-primary-soft px-2 py-0.5 rounded border border-primary/40 bg-primary/10"
                >
                  {s}
                </span>
              ))}
              {project.stack.length > 8 && (
                <span className="font-mono text-[10px] text-muted/80 self-center">
                  +{project.stack.length - 8}
                </span>
              )}
            </div>
          </motion.div>

          <div className="mt-auto flex items-end justify-between">
            <span className="font-mono text-[10px] tracking-[0.25em] text-muted/70">
              FOLDER · {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <motion.span
              initial={false}
              animate={{
                opacity: isHovered ? 1 : 0.4,
                x: isHovered ? 0 : -4,
              }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[10px] tracking-[0.25em]"
              style={{ color: accent }}
            >
              CLICK TAB TO OPEN →
            </motion.span>
          </div>
        </div>

        {/* top edge highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white/[0.04] to-transparent" />
      </div>
    </motion.div>
  );
}

// Quick hex darken helper for tab gradients
function darken(hex: string, amount: number): string {
  const m = hex.replace("#", "").match(/.{2}/g);
  if (!m) return hex;
  const [r, g, b] = m.map((h) => parseInt(h, 16));
  const d = (c: number) => Math.max(0, Math.round(c * (1 - amount)));
  return `#${[d(r), d(g), d(b)]
    .map((c) => c.toString(16).padStart(2, "0"))
    .join("")}`;
}
