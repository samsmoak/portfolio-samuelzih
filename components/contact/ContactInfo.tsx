"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check } from "lucide-react";
import { Github, Linkedin } from "@/components/shared/BrandIcons";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

const items = [
  {
    icon: Mail,
    label: "Email",
    value: "zebachsmoak@gmail.com",
    href: "mailto:zebachsmoak@gmail.com",
    copy: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (571) 622-7516",
    href: "tel:+15716227516",
    copy: false,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Alexandria, VA · Open to remote",
    href: null,
    copy: false,
  },
];

const socials = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/samsmoak",
    handle: "@samsmoak",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/samuel-zih9bb9b3190",
    handle: "samuel-zih",
  },
];

export function ContactInfo() {
  const [copied, setCopied] = useState(false);
  const linkHover = useCursorHandlers("link");

  const copy = async () => {
    await navigator.clipboard.writeText("zebachsmoak@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-10">
      <ul className="space-y-5">
        {items.map((it) => (
          <li key={it.label} className="flex items-start gap-4">
            <div className="h-10 w-10 shrink-0 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary">
              <it.icon size={15} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-mono text-[10px] tracking-[0.25em] text-muted">
                {it.label.toUpperCase()}
              </p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                {it.href ? (
                  <a
                    href={it.href}
                    {...linkHover}
                    className="font-sub text-base text-text hover:text-primary transition-colors break-words"
                  >
                    {it.value}
                  </a>
                ) : (
                  <span className="font-sub text-base text-text break-words">
                    {it.value}
                  </span>
                )}
                {it.copy && (
                  <button
                    onClick={copy}
                    aria-label="Copy email"
                    {...linkHover}
                    className="inline-flex items-center justify-center h-7 w-7 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-muted relative"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.span
                          key="ok"
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.6 }}
                          className="text-primary"
                        >
                          <Check size={12} strokeWidth={3} />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.6 }}
                        >
                          <Copy size={11} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div>
        <p className="font-mono text-[10px] tracking-[0.25em] text-primary mb-4">
          SOCIAL
        </p>
        <ul className="space-y-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                {...linkHover}
                className="group flex items-center justify-between py-3 border-b border-border hover:border-primary transition-colors"
              >
                <span className="inline-flex items-center gap-3">
                  <s.icon
                    size={16}
                    className="text-muted group-hover:text-primary transition-colors"
                  />
                  <span className="font-sub text-base text-text group-hover:text-primary transition-colors">
                    {s.label}
                  </span>
                </span>
                <span className="font-mono text-xs text-muted group-hover:text-primary transition-all group-hover:-translate-y-0.5">
                  {s.handle} ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[170] bg-surface border border-primary/40 px-4 py-2.5 rounded-full font-mono text-xs text-text"
            style={{ boxShadow: "0 12px 30px rgba(124,58,237,0.3)" }}
          >
            Email copied to clipboard ✓
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
