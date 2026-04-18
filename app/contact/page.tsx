import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactOrbLazy } from "@/components/three/R3FBackground";

export default function ContactPage() {
  return (
    <div className="relative pt-28 lg:pt-36 min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[520px] h-[520px] opacity-70">
        <ContactOrbLazy />
      </div>

      <section className="relative max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-5">
            SAY HELLO
          </p>
          <AnimatedHeading
            as="h1"
            text="Let's Build Something."
            className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-balance leading-[1.05]"
          />
          <Reveal className="mt-6 font-sub text-lg text-muted text-balance max-w-2xl">
            Available for freelance projects and full-time roles. I love
            shipping things that ship — from distributed backends to
            AI-powered mobile apps.
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </div>
  );
}
