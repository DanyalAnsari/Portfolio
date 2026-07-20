"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  MotionDiv,
  MotionHeader,
  MotionSpan,
} from "@/components/shared/motion";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { NAV_ITEMS, SOCIALS, SITE_CONFIG } from "@/constants";
import { MagneticButton } from "@/components/godui/magnetic-button";

export function Header() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    setScrolled(y > 60);
    setVisible(y < 60 || delta < 0);
    lastY.current = y;
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => n.toLowerCase());
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <MotionHeader
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "fixed top-0 right-0 left-0 z-900 transition-all duration-500",
            scrolled ? "py-3" : "py-0"
          )}
        >
          <div
            className={cn(
              "mx-auto max-w-6xl px-5 transition-all duration-700 md:px-8",
              scrolled &&
                "glass-dk mx-4 mt-3 rounded-2xl md:mx-8 lg:mx-auto lg:max-w-5xl"
            )}
          >
            <div className="flex h-16 items-center justify-between">
              {/* Logo */}
              <MotionDiv
                whileHover={{ opacity: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href="#"
                  className="group relative text-sm font-semibold tracking-tight text-white"
                >
                  <span>{SITE_CONFIG.firstName.toLowerCase()}</span>
                  <span className="text-white/20">.</span>
                  <span>{SITE_CONFIG.lastName.toLowerCase()}</span>
                  <MotionSpan
                    className="absolute -bottom-0.5 left-0 h-px origin-left bg-white/30"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </MotionDiv>

              {/* Desktop Nav */}
              <nav className="hidden items-center gap-1 md:flex">
                {NAV_ITEMS.map((link) => {
                  const isActive = activeSection === link.toLowerCase();
                  return (
                    <MotionDiv key={link}>
                      <Link
                        href={`#${link.toLowerCase()}`}
                        className={cn(
                          "relative rounded-full px-4 py-2 text-sm font-medium",
                          "transition-colors duration-300",
                          isActive ? "text-signature" : "tx-faint hover:tx-md"
                        )}
                      >
                        {isActive && (
                          <MotionSpan
                            layoutId="nav-pill"
                            className="absolute inset-0 rounded-full border border-signature/20 bg-signature/10"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10">{link}</span>
                      </Link>
                    </MotionDiv>
                  );
                })}
              </nav>

              {/* Right side */}
              <div className="flex items-center gap-5">
                {/* Social icons */}
                <div className="hidden items-center gap-4 lg:flex">
                  {SOCIALS.map(({ icon: Icon, href, label }) => (
                    <Link
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="tx-ghost hover:tx-signature transition-colors duration-300"
                    >
                      <Icon size={14} />
                    </Link>
                  ))}
                </div>

                {/* Resume CTA */}
                <MotionDiv
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <MagneticButton
                    strength={0.22}
                    className="shimmer-btn h-9 gap-2 rounded-full bg-white px-4 text-[12px] font-semibold tracking-tight text-black transition-all hover:bg-white/90"
                  >
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Resume
                    </a>
                  </MagneticButton>
                </MotionDiv>
              </div>
            </div>
          </div>
        </MotionHeader>
      )}
    </AnimatePresence>
  );
}
