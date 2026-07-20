import { Mail, MapPin, Clock } from "lucide-react";
import CopyEmail from "@/components/shared/copy-email";
import ScrollReveal from "@/components/shared/scroll-reveal";
import { Terminal } from "@/components/godui/terminal";
import { siteData } from "@/data/site";
import { CONTACT_EMAIL } from "@/constants";
import { ContactForm } from "./contact-form";

export default function ContactSection() {
  const INFO = [
    {
      icon: Mail,
      label: "Email",
      node: <CopyEmail email={CONTACT_EMAIL} />,
    },
    {
      icon: MapPin,
      label: "Location",
      node: <p className="tx-md text-[13px]">{siteData.contact.location}</p>,
    },
    {
      icon: Clock,
      label: "Response",
      node: (
        <p className="tx-md text-[13px]">{siteData.contact.responseTime}</p>
      ),
    },
  ] as const;

  return (
    <section
      id="contact"
      className="sec-lt dot-bg relative overflow-hidden py-32"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-black/8 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-24 lg:grid-cols-2">
          {/* ── LEFT ── */}
          <div>
            <ScrollReveal>
              <p className="label-eyebrow mb-4">Contact</p>
              <h2 className="tx-hi mb-5 text-4xl font-bold tracking-tight md:text-5xl">
                {siteData.contact.heading}
              </h2>
              <p className="tx-md mb-14 max-w-sm text-[14px] leading-relaxed">
                {siteData.contact.body}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="mb-14 space-y-7">
                {INFO.map(({ icon: Icon, label, node }) => (
                  <div key={label} className="flex gap-4">
                    <Icon size={13} className="tx-ghost mt-1 shrink-0" />
                    <div>
                      <p className="mono tx-ghost mb-1.5 text-[9px] tracking-[0.18em] uppercase">
                        {label}
                      </p>
                      {node}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* ── RIGHT: Form ── */}
          <ScrollReveal delay={0.15} direction="right">
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
