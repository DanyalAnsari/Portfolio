"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import * as React from "react";

export type TiltCardProps = React.HTMLAttributes<HTMLDivElement> & {
  maxTilt?: number;
  scale?: number;
  depth?: number;
  glare?: boolean;
};

const SPRING = { stiffness: 170, damping: 12, mass: 0.1 } as const;

const ROOT_BASE =
  "relative rounded-2xl border border-lo bg-sf text-foreground shadow-lg [transform-style:preserve-3d] [will-change:transform]";

const TiltCard = React.forwardRef<HTMLDivElement, TiltCardProps>(
  (
    {
      maxTilt = 12,
      scale = 1.03,
      depth = 40,
      glare = true,
      className,
      style,
      children,
      onPointerMove,
      onPointerLeave,
      ...props
    },
    forwardedRef
  ) => {
    const ref = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(
      forwardedRef,
      () => ref.current as HTMLDivElement
    );
    const reduceMotion = useReducedMotion();

    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const sx = useSpring(px, SPRING);
    const sy = useSpring(py, SPRING);

    const rotateX = useTransform(sy, [-0.5, 0.5], [maxTilt, -maxTilt]);
    const rotateY = useTransform(sx, [-0.5, 0.5], [-maxTilt, maxTilt]);
    const glareX = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]);
    const glareY = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!reduceMotion) {
        const el = ref.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          px.set((e.clientX - rect.left) / rect.width - 0.5);
          py.set((e.clientY - rect.top) / rect.height - 0.5);
        }
      }
      onPointerMove?.(e);
    };

    const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
      px.set(0);
      py.set(0);
      onPointerLeave?.(e);
    };

    if (reduceMotion) {
      return (
        <div
          ref={ref}
          data-slot="tilt-card"
          className={`${ROOT_BASE} ${className ?? ""}`}
          style={style}
          {...props}
        >
          {children}
        </div>
      );
    }

    return (
      <div className="perspective-[1000px]">
        <motion.div
          ref={ref}
          data-slot="tilt-card"
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          whileHover={{ scale }}
          style={{ rotateX, rotateY, ...style }}
          className={`${ROOT_BASE} ${className ?? ""}`}
          {...(props as React.ComponentProps<typeof motion.div>)}
        >
          <div
            style={{
              transform: `translateZ(${depth}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            {children}
          </div>
          {glare ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={
                {
                  background: `radial-gradient(circle at var(--gx) var(--gy), oklch(1 0 0 / 0.06), transparent 45%)`,
                  "--gx": glareX,
                  "--gy": glareY,
                  opacity: 0.35,
                } as React.CSSProperties
              }
            />
          ) : null}
        </motion.div>
      </div>
    );
  }
);
TiltCard.displayName = "TiltCard";

export { TiltCard };
