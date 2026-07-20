"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  axis?: "x" | "y";
  duration?: number;
  className?: string;
}

export function GsapLineReveal({
  axis = "x",
  duration = 1.6,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(el, {
        [axis === "x" ? "scaleX" : "scaleY"]: 0,
        transformOrigin: axis === "x" ? "left" : "top",
        duration,
        ease: axis === "x" ? "power3.inOut" : "power3.out",
        scrollTrigger: {
          trigger: el,
          start: axis === "x" ? "top 80%" : "top 75%",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [axis, duration]);

  return <div ref={ref} className={className} />;
}
