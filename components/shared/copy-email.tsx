"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "motion/react";
import { Copy, Check } from "lucide-react";
import { MotionSpan } from "./motion";

interface Props {
  email: string;
  className?: string;
}

export default function CopyEmail({ email, className = "" }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(() => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }, [email]);

  return (
    <button
      onClick={copy}
      className={`group mono inline-flex items-center gap-2.5 text-[13px] transition-colors duration-300 ${className}`}
      aria-label="Copy email address"
    >
      <span className="tx-lo group-hover:tx-hi transition-colors">{email}</span>
      <AnimatePresence mode="wait">
        {copied ? (
          <MotionSpan
            key="check"
            initial={{ scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <Check size={13} className="text-success" />
          </MotionSpan>
        ) : (
          <MotionSpan
            key="copy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="tx-ghost opacity-0 transition-opacity group-hover:opacity-100"
          >
            <Copy size={13} />
          </MotionSpan>
        )}
      </AnimatePresence>
    </button>
  );
}
