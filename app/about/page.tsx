import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { Reveal } from "@/components/shared/Reveal";
import { FloatingImage } from "@/components/about/FloatingImage";
import { ServiceCards } from "@/components/about/ServiceCards";
import { Timeline } from "@/components/about/Timeline";
import { SkillBars } from "@/components/about/SkillBars";

export default function AboutPage() {
  return (
    <div className="pt-28 lg:pt-36">
      {/* Bio + photo */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-5">
              01 — ABOUT ME
            </p>
            <AnimatedHeading
              as="h1"
              text="A builder obsessed with the gap between intent and outcome."
              className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-balance leading-[1.05]"
            />
            <Reveal className="mt-8 space-y-5 font-sans text-text/80 text-base lg:text-lg leading-[1.85] max-w-xl">
              <p>
                I&apos;m Samuel — a software engineer based in the DC metro
                area, currently pursuing an M.Eng in Computer Science at
                Virginia Tech. I&apos;ve spent the last few years architecting
                Kubernetes-based distributed systems, shipping AI-driven mobile
                apps end-to-end, and turning vague product ideas into
                production-grade infrastructure.
              </p>
              <p>
                Most recently I led the OpenSearch migration at Instaacoders —
                a Postgres → OpenSearch cutover that took P95 search latency
                from 3,000ms to 150ms and lifted conversion 18%. On the side
                I built CrisisEcho, a real-time crisis-detection platform now
                live on the Play Store with 2,000 users and a six-gate
                verification pipeline I designed from scratch.
              </p>
              <p>
                I care about the craft — clean abstractions, fast feedback
                loops, and systems that fail gracefully. And I care about the
                product — code that ships, ships fast, and stays up.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 font-sub text-sm font-medium px-5 py-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                Get in touch
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-sub text-sm font-medium px-5 py-3 rounded-full border border-text/30 hover:border-text hover:bg-text/5 transition-colors"
              >
                <Download size={15} /> Resume
              </a>
            </Reveal>
          </div>

          <div className="lg:pl-8">
            <FloatingImage src="/images/profile.png" alt="Samuel Zih" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
        <div className="mb-12">
          <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-4">
            02 — WHAT I DO
          </p>
          <AnimatedHeading
            as="h2"
            text="What I do"
            className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-balance underline-draw is-visible inline-block"
          />
        </div>
        <ServiceCards />
      </section>

      {/* Timeline */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-4">
            03 — THE PATH
          </p>
          <AnimatedHeading
            as="h2"
            text="My Journey"
            className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-balance"
          />
        </div>
        <Timeline />
      </section>

      {/* Skill bars */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
        <div className="mb-14">
          <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-4">
            04 — TOOLBELT, IN DEPTH
          </p>
          <AnimatedHeading
            as="h2"
            text="What I work with"
            className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-balance"
          />
        </div>
        <SkillBars />
      </section>
    </div>
  );
}
