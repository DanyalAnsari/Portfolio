"use client";

import { cn } from "@/lib/utils";
import { motion, type Variants } from "motion/react";
import * as React from "react";

export type BentoGridProps = React.HTMLAttributes<HTMLDivElement> &
  React.ComponentProps<typeof motion.div> & {
    columns?: 2 | 3 | 4;
  };

export type BentoCardProps = React.HTMLAttributes<HTMLDivElement> &
  React.ComponentProps<typeof motion.div> & {
    colSpan?: 1 | 2 | 3;
    rowSpan?: 1 | 2;
    icon?: React.ReactNode;
    title?: React.ReactNode;
    description?: React.ReactNode;
    cta?: React.ReactNode;
  };

const GRID_COLS: Record<NonNullable<BentoGridProps["columns"]>, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

const COL_SPAN: Record<NonNullable<BentoCardProps["colSpan"]>, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
};

const ROW_SPAN: Record<NonNullable<BentoCardProps["rowSpan"]>, string> = {
  1: "md:row-span-1",
  2: "md:row-span-2",
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 32, stiffness: 320, mass: 0.9 },
  },
};

const CARD_BASE =
  "group relative flex flex-col overflow-hidden rounded-2xl border border-lo bg-sf p-6 tx-md shadow-sm [transition:translate_300ms_cubic-bezier(0.3,0.7,0.4,1),box-shadow_300ms_ease,border-color_300ms_ease] hover:-translate-y-1 hover:shadow-lg hover:border-hi motion-reduce:[transition:none] motion-reduce:hover:translate-y-0";

const CARD_GLOW =
  "pointer-events-none absolute inset-0 opacity-0 [transition:opacity_400ms_ease] group-hover:opacity-100 motion-reduce:[transition:none] [background:radial-gradient(380px_circle_at_var(--x,50%)_var(--y,50%),color-mix(in_oklch,var(--signature)_8%,transparent)_0%,transparent_70%)]";

const BentoGrid = React.forwardRef<HTMLDivElement, BentoGridProps>(
  ({ columns = 3, className, children, ...props }, ref) => (
    <motion.div
      ref={ref}
      data-slot="bento-grid"
      className={`grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 ${GRID_COLS[columns]} ${className ?? ""}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </motion.div>
  )
);
BentoGrid.displayName = "BentoGrid";

const BentoCard = React.forwardRef<HTMLDivElement, BentoCardProps>(
  (
    {
      colSpan = 1,
      rowSpan = 1,
      icon,
      title,
      description,
      cta,
      className,
      children,
      onPointerMove,
      ...props
    },
    forwardedRef
  ) => {
    const ref = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(
      forwardedRef,
      () => ref.current as HTMLDivElement
    );

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--y", `${e.clientY - rect.top}px`);
      }
      onPointerMove?.(e);
    };

    return (
      <motion.div
        ref={ref}
        data-slot="bento-card"
        variants={itemVariants}
        onPointerMove={handlePointerMove}
        className={cn(
          CARD_BASE,
          COL_SPAN[colSpan],
          ROW_SPAN[rowSpan],
          className ?? ""
        )}
        {...(props as React.ComponentProps<typeof motion.div>)}
      >
        <div aria-hidden className={CARD_GLOW} />
        <div className="relative z-10 flex h-full flex-col">
          {icon ? (
            <div className="bg-sf-up tx-md mb-4 inline-flex size-10 items-center justify-center rounded-lg">
              {icon}
            </div>
          ) : null}
          {title ? (
            <h3 className="tx-hi text-base font-semibold">{title}</h3>
          ) : null}
          {description ? (
            <p className="tx-lo mt-1 text-sm">{description}</p>
          ) : null}
          {children}
          {cta ? <div className="mt-auto pt-4">{cta}</div> : null}
        </div>
      </motion.div>
    );
  }
);
BentoCard.displayName = "BentoCard";

export { BentoCard, BentoGrid };
