"use client";

import { PROFILE } from "@/lib/profile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="content-footer mt-4 rounded-t-2xl border-t py-8 text-center text-sm">
      <p>
        {PROFILE.name} · {t.footer.line1}
      </p>
      <p className="mt-2 text-xs text-slate-500">
        {t.footer.line2}
        <a
          href={PROFILE.cvPath}
          className="text-ocean-300 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.footer.cv}
        </a>
      </p>
    </footer>
  );
}
