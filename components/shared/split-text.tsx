"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import gsap from "gsap";
import { SplitText as GSAPSplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(GSAPSplitText, ScrollTrigger);

interface Props {
  text: string;
  tag?: React.ElementType;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  splitBy?: "chars" | "words";
  trigger?: "scroll" | "inview" | "none";
  triggerStart?: string;
  animate?: boolean;
}

export default function SplitText({
  text,
  tag: Tag = "span",
  className = "",
  delay = 0,
  duration = 0.9,
  stagger = 0.032,
  splitBy = "chars",
  trigger = "scroll",
  triggerStart = "top 82%",
  animate = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;

    /*
      Split into BOTH the target unit AND lines simultaneously.
      Lines become the overflow:hidden mask containers.
      Chars/words are the things that actually move.

      Without this, there is no clipping plane — the text
      just moves in open space and looks like the whole word
      translating rather than individual chars emerging.
    */
    const split = new GSAPSplitText(el, {
      type: splitBy === "chars" ? "chars,lines" : "words,lines",
      // ── Each line div acts as the clip mask ─────────────
      linesClass: "split-mask",
    });

    const units = splitBy === "chars" ? split.chars : split.words;

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars = {
        yPercent: 115, // start fully below the line's bottom edge
        duration,
        ease: "power4.out",
        stagger,
        delay,
      };

      if (trigger === "none") {
        gsap.from(units, fromVars);
      } else if (trigger === "inview") {
        gsap.from(units, {
          ...fromVars,
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        });
      } else {
        gsap.from(units, {
          ...fromVars,
          scrollTrigger: {
            trigger: el,
            start: triggerStart,
            once: true,
          },
        });
      }
    }, el);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [text, splitBy, delay, duration, stagger, trigger, triggerStart, animate]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text}
    </Tag>
  );
}
