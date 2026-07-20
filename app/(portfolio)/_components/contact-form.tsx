"use client";

import { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Check, Send, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MagneticButton } from "@/components/godui/magnetic-button";
import {
  MotionButton,
  MotionDiv,
  MotionSpan,
} from "@/components/shared/motion";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      project: (form.elements.namedItem("project") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error ?? "Something went wrong");
      }

      setStatus("success");
      formRef.current?.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const isLoading = status === "loading";

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      {/* Name + Email */}
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          {
            label: "Name",
            type: "text",
            placeholder: "Your name",
            name: "name",
          },
          {
            label: "Email",
            type: "email",
            placeholder: "you@company.com",
            name: "email",
          },
        ].map(({ label, type, placeholder, name }) => (
          <div key={label} className="space-y-2">
            <Label className="mono tx-ghost text-[9px] tracking-[0.18em] uppercase">
              {label}
            </Label>
            <Input
              name={name}
              type={type}
              required
              placeholder={placeholder}
              disabled={isLoading}
              className="border-lo bg-sf tx-hi placeholder:tx-ghost focus:border-hi h-11 rounded-xl text-[13px] transition-colors focus:ring-0 disabled:opacity-50"
            />
          </div>
        ))}
      </div>

      {/* Project */}
      <div className="space-y-2">
        <Label className="mono tx-ghost text-[9px] tracking-[0.18em] uppercase">
          What are you building?
        </Label>
        <Input
          name="project"
          type="text"
          placeholder="Brief description (optional)"
          disabled={isLoading}
          className="border-lo bg-sf tx-hi placeholder:tx-ghost focus:border-hi h-11 rounded-xl text-[13px] transition-colors focus:ring-0 disabled:opacity-50"
        />
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label className="mono tx-ghost text-[9px] tracking-[0.18em] uppercase">
          Message
        </Label>
        <Textarea
          name="message"
          required
          rows={5}
          placeholder="What would you like to discuss?"
          disabled={isLoading}
          className="border-lo bg-sf tx-hi placeholder:tx-ghost focus:border-hi resize-none rounded-xl text-[13px] transition-colors focus:ring-0 disabled:opacity-50"
        />
      </div>

      {/* Submit / feedback */}
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <MotionDiv
            key="success"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2.5 text-[13px] font-medium text-success"
          >
            <Check size={15} />
            Message sent — I'll be in touch soon.
          </MotionDiv>
        ) : status === "error" ? (
          <MotionDiv
            key="error"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2.5 text-[13px] font-medium text-danger"
          >
            <AlertCircle size={15} />
            {errorMsg || "Failed to send. Please try again."}
          </MotionDiv>
        ) : (
          <MotionDiv
            key="btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MagneticButton
              type="submit"
              disabled={isLoading}
              className="shimmer-btn h-12 gap-2.5 rounded-full bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-all duration-300 hover:opacity-90 disabled:opacity-60"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {isLoading ? (
                <>
                  <MotionSpan
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="h-3.5 w-3.5 rounded-full border border-current/30 border-t-current"
                  />
                  Sending…
                </>
              ) : (
                <>
                  <Send size={13} />
                  Send message
                </>
              )}
            </MagneticButton>
          </MotionDiv>
        )}
      </AnimatePresence>
    </form>
  );
}
