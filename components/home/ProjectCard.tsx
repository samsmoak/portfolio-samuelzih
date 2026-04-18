"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

export function ProjectCard({ project }: { project: Project }) {
  const linkHover = useCursorHandlers("link");
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      {...linkHover}
      className="group relative h-full"
    >
      <Link
        href={`/projects?p=${project.slug}`}
        className="surface rounded-2xl overflow-hidden hover:border-primary transition-colors h-full flex flex-col"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-bg shrink-0">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
          <span className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-primary-soft px-2.5 py-1 rounded-full border border-primary/40 bg-bg/60 backdrop-blur">
            {project.year}
          </span>
        </div>
        <div className="p-6 lg:p-7 flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-text">
              {project.title}
            </h3>
            <ArrowUpRight
              size={22}
              className="text-text/60 transition-all group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1 shrink-0 mt-1"
            />
          </div>
          <p className="mt-3 font-sub text-sm text-muted leading-relaxed line-clamp-2">
            {project.oneLiner}
          </p>
          <div className="mt-auto pt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] tracking-wide text-primary-soft px-2 py-1 rounded border border-primary/30 bg-primary/5"
              >
                {s}
              </span>
            ))}
            {project.stack.length > 5 && (
              <span className="font-mono text-[10px] tracking-wide text-muted px-2 py-1">
                +{project.stack.length - 5}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
