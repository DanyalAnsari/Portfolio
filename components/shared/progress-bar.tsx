"use client";

import { useScroll, useSpring } from "motion/react";
import { MotionDiv } from "./motion";

export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionDiv
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-9999 h-[1.5px] origin-left"
      aria-hidden
    >
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-signature to-transparent" />
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-signature/60 to-transparent blur-sm" />
    </MotionDiv>
  );
}
