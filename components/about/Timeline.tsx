"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const milestones = [
  {
    year: "2021",
    title: "Software Engineer Intern · Zenith Bank",
    place: "Ghana",
    desc: "Built a React customer portal serving 50K+ MAU and Spring Boot REST/gRPC microservices powering 3 new partner integrations. Implemented OAuth 2.0 and RBAC.",
  },
  {
    year: "2022",
    title: "Software Engineer Intern · Xearth",
    place: "Remote",
    desc: "Architected a Java + Go payment processing system scaling to 10M+ daily transactions with 99.99% uptime. Integrated 5+ gateways with circuit breakers; built a Go reconciliation engine that auto-resolved 95% of discrepancies.",
  },
  {
    year: "2023",
    title: "B.Tech, Computer Science · Lovely Professional University",
    place: "India",
    desc: "Graduated with a 3.5 GPA. Began moving deeper into distributed systems, Go, and applied ML.",
  },
  {
    year: "2023 — 2025",
    title: "Software Engineer · Instaacoders",
    place: "India",
    desc: "Architected Kubernetes-based distributed systems handling 15K+ RPM for 500K+ DAU. Engineered the OpenSearch migration that cut P95 latency 92% and lifted conversion 18%. Designed Kafka CDC with exactly-once semantics.",
  },
  {
    year: "2024",
    title: "Shipped CrisisEcho & AuraGoFood",
    place: "Personal",
    desc: "Launched CrisisEcho on the Play Store (2K active users, 0 false alerts) and AuraGoFood — both built end-to-end across mobile, AI/ML, and infrastructure.",
  },
  {
    year: "2027 (expected)",
    title: "M.Eng, Computer Science · Virginia Tech",
    place: "Alexandria, VA",
    desc: "Currently pursuing a Master of Engineering in Computer Science while building production systems on the side.",
  },
];

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || !lineRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: 0.6,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative max-w-3xl mx-auto pl-12 md:pl-16">
      <div className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-border" />
      <div
        ref={lineRef}
        className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-primary origin-top text-glow"
        style={{ boxShadow: "0 0 14px rgba(124,58,237,0.6)" }}
      />
      <ul className="space-y-12">
        {milestones.map((m, i) => (
          <motion.li
            key={`${m.year}-${m.title}`}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 0.6, delay: 0.05 * i }}
            className="relative"
          >
            <span
              className="absolute -left-[2.25rem] md:-left-[2.85rem] top-2 h-3 w-3 rounded-full bg-primary border-2 border-bg"
              style={{ boxShadow: "0 0 12px rgba(124,58,237,0.7)" }}
            />
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary mb-2">
              {m.year} · {m.place.toUpperCase()}
            </p>
            <h3 className="font-display font-bold text-xl md:text-2xl">
              {m.title}
            </h3>
            <p className="mt-2 font-sub text-sm md:text-base text-muted leading-relaxed">
              {m.desc}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
