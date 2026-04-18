"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

type Status = "idle" | "sending" | "sent";

const projectTypes = [
  "Full-time role",
  "Freelance project",
  "Consulting / Advisory",
  "Just saying hi",
];

function FloatingField({
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className="relative">
      <label
        className={`absolute left-0 pointer-events-none transition-all duration-300 font-sub origin-left ${
          active
            ? "-top-1 text-[10px] tracking-[0.25em] text-primary"
            : "top-3 text-base text-muted"
        }`}
      >
        {label}
      </label>
      <Tag
        type={multiline ? undefined : (type as never)}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={multiline ? 5 : undefined}
        className={`w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-text font-sans transition-all resize-none ${
          focused ? "shadow-[0_4px_24px_-12px_rgba(124,58,237,0.6)]" : ""
        }`}
      />
    </div>
  );
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState(projectTypes[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const linkHover = useCursorHandlers("link");

  const submit = () => {
    if (status !== "idle") return;
    if (!name || !email || !message) return;
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1400);
  };

  return (
    <div className="surface rounded-2xl p-7 lg:p-10 space-y-8 lg:space-y-10">
      <FloatingField label="Your name" value={name} onChange={setName} />
      <FloatingField
        label="Email address"
        value={email}
        onChange={setEmail}
        type="email"
      />

      <div>
        <p className="font-sub text-[10px] tracking-[0.25em] text-primary mb-3">
          PROJECT TYPE
        </p>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t) => {
            const active = t === type;
            return (
              <button
                key={t}
                onClick={() => setType(t)}
                {...linkHover}
                className={`font-sub text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  active
                    ? "bg-primary text-white border-primary"
                    : "border-border text-text/80 hover:border-primary/60"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <FloatingField
        label="Tell me about it"
        value={message}
        onChange={setMessage}
        multiline
      />

      <div
        role="button"
        tabIndex={0}
        onClick={submit}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && submit()}
        {...linkHover}
        className={`group relative overflow-hidden rounded-full select-none w-full text-center font-sub text-sm font-medium px-6 py-4 transition-all ${
          status === "sent"
            ? "bg-emerald-500 text-white"
            : "bg-primary text-white hover:bg-primary/90"
        }`}
      >
        <AnimatePresence mode="wait">
          {status === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="inline-flex items-center justify-center gap-2"
            >
              Send Message
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.span>
          )}
          {status === "sending" && (
            <motion.span
              key="sending"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="inline-flex items-center justify-center gap-2"
            >
              <Loader2 size={16} className="animate-spin" />
              Sending…
            </motion.span>
          )}
          {status === "sent" && (
            <motion.span
              key="sent"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="inline-flex items-center justify-center gap-2"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 14,
                }}
                className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-white text-emerald-600"
              >
                <Check size={12} strokeWidth={3} />
              </motion.span>
              Message sent — I&apos;ll be in touch.
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {status === "idle" && (
        <p className="font-mono text-[10px] tracking-[0.2em] text-muted/70 text-center">
          OR EMAIL DIRECTLY · ZEBACHSMOAK@GMAIL.COM
        </p>
      )}
    </div>
  );
}
