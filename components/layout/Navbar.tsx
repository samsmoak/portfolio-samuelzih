"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCursorHandlers } from "@/components/shared/CursorProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.85]);
  const blur = useTransform(scrollY, [0, 80], [0, 14]);
  const [scrolled, setScrolled] = useState(false);
  const linkHover = useCursorHandlers("link");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        style={{
          backgroundColor: useTransform(
            bgOpacity,
            (o) => `rgba(15,15,15,${o})`,
          ),
          backdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
        }}
        className={cn(
          "fixed top-0 inset-x-0 z-[120] transition-colors",
          scrolled && "border-b border-border/60",
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between">
          <Link
            href="/"
            {...linkHover}
            className="font-display text-xl lg:text-2xl font-bold tracking-tight inline-flex items-center gap-1"
          >
            <span>SZ</span>
            <span className="text-primary text-glow">.</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href} {...linkHover}>
                  <Link
                    href={l.href}
                    className="relative font-sub text-sm tracking-wide text-text/80 hover:text-text transition-colors"
                  >
                    {l.label}
                    <span
                      className={cn(
                        "pointer-events-none absolute -bottom-1.5 left-0 h-[2px] bg-primary transition-all duration-500",
                        active ? "w-full" : "w-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block" {...linkHover}>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center font-sub text-sm font-medium px-4 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors animate-pulse-glow"
            >
              Hire Me
            </Link>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-full border border-border text-text"
          >
            <Menu size={18} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[140] bg-primary md:hidden"
          >
            <div className="flex items-center justify-between h-16 px-6">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="font-display text-xl text-white font-bold"
              >
                SZ<span className="text-white">.</span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/40 text-white"
              >
                <X size={18} />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
              }}
              className="px-8 pt-16 space-y-6"
            >
              {links.map((l) => (
                <motion.li
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-5xl font-bold text-white"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
