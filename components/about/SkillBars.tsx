"use client";

import { motion } from "framer-motion";

const groups = [
  {
    label: "Backend & Distributed Systems",
    items: [
      { name: "Go", level: 92 },
      { name: "Python", level: 95 },
      { name: "Java", level: 80 },
      { name: "C++", level: 75 },
      { name: "Kafka / CDC", level: 90 },
      { name: "gRPC / REST", level: 92 },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 92 },
      { name: "Flutter", level: 88 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    label: "Data, AI & DevOps",
    items: [
      { name: "PostgreSQL / OpenSearch", level: 90 },
      { name: "MongoDB / Vector DBs", level: 88 },
      { name: "Hugging Face / RAG", level: 87 },
      { name: "Kubernetes / Docker", level: 90 },
      { name: "AWS / GCP", level: 85 },
    ],
  },
];

export function SkillBars() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
      {groups.map((g) => (
        <div key={g.label}>
          <h3 className="font-mono text-[10px] tracking-[0.3em] text-primary mb-6">
            {g.label.toUpperCase()}
          </h3>
          <ul className="space-y-5">
            {g.items.map((s, i) => (
              <li key={s.name}>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-sub text-sm text-text">{s.name}</span>
                  <span className="font-mono text-[10px] text-muted">
                    {s.level}%
                  </span>
                </div>
                <div className="relative h-1.5 bg-border/60 rounded-full overflow-hidden">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: s.level / 100 }}
                    viewport={{ once: true, margin: "-12% 0px" }}
                    transition={{
                      duration: 1.2,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.05 * i,
                    }}
                    className="absolute inset-y-0 left-0 right-0 bg-primary origin-left text-glow"
                    style={{ boxShadow: "0 0 12px rgba(124,58,237,0.7)" }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
