"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/shared/BrandIcons";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

const socials = [
  {
    href: "https://github.com/samsmoak",
    label: "GitHub",
    icon: Github,
  },
  {
    href: "https://linkedin.com/in/samuel-zih9bb9b3190",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "mailto:zebachsmoak@gmail.com",
    label: "Email",
    icon: Mail,
  },
];

export function Footer() {
  const linkHover = useCursorHandlers("link");
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border/60 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 flex flex-col items-center gap-8">
        <Link
          href="/"
          {...linkHover}
          className="font-display text-3xl font-bold tracking-tight"
        >
          Samuel Zih<span className="text-primary text-glow">.</span>
        </Link>
        <p className="font-sub text-sm text-muted text-center max-w-md">
          Designed &amp; built with obsession. Crafted in Alexandria, VA.
        </p>
        <ul className="flex items-center gap-3">
          {socials.map(({ href, label, icon: Icon }) => (
            <li key={label} {...linkHover}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-border text-text/80 hover:text-primary hover:border-primary hover:-translate-y-0.5 transition-all"
              >
                <Icon size={16} />
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-[11px] text-muted/70 tracking-widest">
          © {year} SAMUEL ZIH — ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
}
