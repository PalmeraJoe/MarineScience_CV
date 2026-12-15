import type { Metadata } from "next";
import { PROFILE } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Raúl Acuña Ruiz · Links",
  description: "Portfolio, CV and social links — Raúl Acuña Ruiz",
};

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const LINKS: { label: string; href: string; primary?: boolean }[] = [
  {
    label: "Portfolio",
    href: `${base}/`,
    primary: true,
  },
  {
    label: "CV (PDF)",
    href: PROFILE.cvPath,
  },
  {
    label: "LinkedIn",
    href: PROFILE.socials.linkedin.href,
  },
  {
    label: "GitHub",
    href: PROFILE.socials.github.href,
  },
  {
    label: "Instagram",
    href: PROFILE.socials.instagram.href,
  },
  {
    label: "Contact",
    href: `mailto:${PROFILE.email}`,
  },
];

export default function LinksPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-16">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(52,198,244,0.18), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(14,116,144,0.2), transparent 50%), linear-gradient(180deg, #021018 0%, #000 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md text-center">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-ocean-400">
          Marine biologist · Reef data & field
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {PROFILE.name}
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          One tap to the work — portfolio, CV and contacts.
        </p>

        <nav className="mt-10 flex flex-col gap-3" aria-label="Profile links">
          {LINKS.map((link) => {
            const external =
              link.href.startsWith("http") || link.href.startsWith("mailto:");
            return (
              <a
                key={link.label}
                href={link.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={
                  link.primary
                    ? "btn-imr w-full !py-3.5 text-base"
                    : "btn-imr-outline w-full !py-3.5 text-base"
                }
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </main>
  );
}
