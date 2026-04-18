"use client";

import { motion } from "framer-motion";
import { Code2, Server, Sparkles } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "React, Next.js, Flutter — pixel-perfect, performant, and accessible.",
  },
  {
    icon: Server,
    title: "Backend Engineering",
    desc: "Distributed systems, Go and Python services, gRPC + REST, Kafka pipelines, Postgres/Mongo at scale.",
  },
  {
    icon: Sparkles,
    title: "AI / ML Integration",
    desc: "RAG, semantic search, intent classification, multimodal embeddings — production-grade pipelines.",
  },
];

export function ServiceCards() {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
      {services.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          whileHover={{ y: -6 }}
          className="surface rounded-2xl p-6 hover:border-primary transition-colors group"
        >
          <div className="h-11 w-11 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <s.icon size={18} />
          </div>
          <h3 className="mt-5 font-display font-bold text-xl">{s.title}</h3>
          <p className="mt-2 font-sub text-sm text-muted leading-relaxed">
            {s.desc}
          </p>
        </motion.li>
      ))}
    </ul>
  );
}
