"use client";

import { Github, Instagram, Linkedin } from "lucide-react";
import { PROFILE } from "@/lib/profile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
} as const;

export default function SiteFooter() {
  const { t } = useLanguage();
  const socials = [
    { key: "linkedin" as const, ...PROFILE.socials.linkedin },
    { key: "github" as const, ...PROFILE.socials.github },
    { key: "instagram" as const, ...PROFILE.socials.instagram },
  ];

  return (
    <footer className="content-footer mt-4 rounded-t-2xl border-t py-8 text-center text-sm">
      <p>
        {PROFILE.name} · {t.footer.line1}
      </p>
      <nav
        className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        aria-label={t.footer.socialAria}
      >
        {socials.map(({ key, label, href, color }) => {
          const Icon = SOCIAL_ICONS[key];
          return (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium transition hover:opacity-90"
              style={{ color }}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>
    </footer>
  );
}
