"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "motion/react";
import { ArrowDown, Zap, Server, MapPin, Hammer } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import SplitText from "@/components/shared/split-text";
import CopyEmail from "@/components/shared/copy-email";
import { MagneticButton } from "@/components/godui/magnetic-button";
import { MotionDiv, MotionSpan } from "@/components/shared/motion";
import { siteData } from "@/data/site";
import { SOCIALS, CONTACT_EMAIL, SITE_CONFIG } from "@/constants";

const ICONS = {
  zap: Zap,
  server: Server,
  "map-pin": MapPin,
  hammer: Hammer,
} as const;

export default function HeroContent() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.55], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [1, 0.96]);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div ref={ref} className="relative z-10 w-full">
      <MotionDiv
        style={{ opacity, y, scale }}
        className="mx-auto w-full max-w-6xl px-6 py-20 pt-40 md:px-10"
      >
        {/* ── Name headline ── */}
        <MotionDiv
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <h1 className="text-[clamp(4rem,10vw,9rem)] leading-[0.86] font-bold tracking-tighter select-none">
            <SplitText
              text={SITE_CONFIG.firstName}
              className="tx-hi block"
              delay={0.65}
              splitBy="chars"
              trigger="none"
            />
            <SplitText
              text={SITE_CONFIG.lastName}
              className="block text-white/18"
              delay={0.85}
              splitBy="chars"
              trigger="none"
            />
          </h1>
        </MotionDiv>

        {/* ── Role + bio ── */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-xl"
        >
          <div className="border-lo mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border bg-white/3 px-3 py-1.5">
            {siteData.hero.eyebrow.map((item, i) => (
              <span key={item} className="flex items-center gap-2">
                {i > 0 && <span className="text-white/15">·</span>}
                <span className="mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
                  {item}
                </span>
              </span>
            ))}
          </div>

          <p className="text-[16px] leading-[1.82] text-white/42">
            {siteData.hero.intro}{" "}
            <span className="font-medium text-white/80">
              {siteData.hero.subIntro}
            </span>
          </p>
        </MotionDiv>

        {/* ── Actions ── */}
        <MotionDiv
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <CopyEmail email={CONTACT_EMAIL} />
          <Separator orientation="vertical" className="h-4 bg-white/10" />
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-white/18 transition-colors duration-300 hover:text-signature"
            >
              <Icon size={15} />
            </a>
          ))}
        </MotionDiv>

        {/* ── Scroll CTA ── */}
        <MotionDiv
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mt-10"
        >
          <MagneticButton
            size="lg"
            className="group rounded-full border text-sm transition-all duration-500"
          >
            <a
              href={siteData.hero.cta.primary.href}
              className="inline-flex items-center gap-3"
            >
              <span className="mono tracking-[0.18em] uppercase">
                {siteData.hero.cta.primary.label}
              </span>
              <MotionSpan
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowDown size={13} />
              </MotionSpan>
            </a>
          </MagneticButton>
        </MotionDiv>

        {/* ── Status strip (replaces fake stats) ── */}
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="border-lo mt-28 grid grid-cols-2 gap-x-8 gap-y-8 border-t pt-10 md:grid-cols-4"
        >
          {siteData.hero.status.map(({ icon, label, value }) => {
            const Icon = ICONS[icon as keyof typeof ICONS];
            return (
              <div key={label} className="group flex items-start gap-3">
                <Icon
                  size={14}
                  className="mt-0.5 shrink-0 text-white/20 transition-colors duration-500 group-hover:text-signature"
                />
                <div>
                  <p className="mono text-[9px] tracking-[0.18em] text-white/18 uppercase">
                    {label}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-white/70 transition-colors duration-500 group-hover:text-white/95">
                    {value}
                  </p>
                </div>
              </div>
            );
          })}
        </MotionDiv>
      </MotionDiv>
    </div>
  );
}
