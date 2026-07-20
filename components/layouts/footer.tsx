import { SOCIALS, SITE_CONFIG } from "@/constants";
import { MagneticButton } from "@/components/godui/magnetic-button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="sec-dk border-lo border-t">
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          {/* Logo + tagline */}
          <div>
            <p className="tx-hi mb-1 text-sm font-semibold tracking-tight">
              {SITE_CONFIG.firstName.toLowerCase()}
              <span className="tx-ghost">.</span>
              {SITE_CONFIG.lastName.toLowerCase()}
            </p>
            <p className="mono tx-ghost text-[10px]">
              Designed & built by hand · {new Date().getFullYear()}
            </p>
          </div>

          {/* Socials + top */}
          <nav className="flex items-center gap-6">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <MagneticButton
                key={label}
                strength={0.3}
                className="tx-ghost hover:tx-signature rounded-full transition-colors duration-300"
                size="sm"
              >
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon size={15} />
                </Link>
              </MagneticButton>
            ))}

            <Separator orientation="vertical" className="h-4 bg-border" />

            <Link
              href="#"
              className="mono tx-ghost hover:tx-faint text-[10px] transition-colors duration-300"
            >
              ↑ Top
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
