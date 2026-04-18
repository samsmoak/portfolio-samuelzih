"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

export function FeaturedProjects() {
  const linkHover = useCursorHandlers("link");
  const featured = projects.slice(0, 3);
  return (
    <section className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-12 lg:mb-16">
        <div>
          <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-4">
            03 — SELECTED WORK
          </p>
          <AnimatedHeading
            as="h2"
            text="Selected Work"
            className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-balance"
          />
        </div>
        <Link
          href="/projects"
          {...linkHover}
          className="group inline-flex items-center gap-2 font-sub text-sm text-text hover:text-primary transition-colors"
        >
          <span className="underline-draw is-visible">View all projects</span>
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {featured.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
