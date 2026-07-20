import { type ReactNode } from "react";
import { type Variant } from "motion/react";
import { MotionDiv } from "./motion";

type Direction = "up" | "down" | "left" | "right" | "scale" | "none";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: Direction;
  once?: boolean;
}

const variants: Record<Direction, { hidden: Variant; visible: Variant }> = {
  up:    { hidden: { opacity: 0, y: 56 },   visible: { opacity: 1, y: 0 } },
  down:  { hidden: { opacity: 0, y: -56 },  visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -56 },  visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 56 },   visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } },
  none:  { hidden: { opacity: 0 },          visible: { opacity: 1 } },
};

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
  direction = "up",
  once = true,
}: Props) {
  return (
    <MotionDiv
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px" }}
      variants={variants[direction]}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </MotionDiv>
  );
}