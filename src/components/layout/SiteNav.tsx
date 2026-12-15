"use client";

import { PROFILE } from "@/lib/profile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";

export default function SiteNav() {
  const { t } = useLanguage();

  return (
    <nav className="pointer-events-none fixed top-0 z-50 w-full">
      <div className="page-axis pointer-events-auto pt-3">
        <div className="nav-bar flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <span className="font-display text-sm font-semibold text-ocean-300">
            {PROFILE.name}
          </span>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="hidden gap-4 text-sm text-slate-300 md:flex">
              <a href="#trayectoria" className="nav-link">
                {t.nav.path}
              </a>
              <a href="#in-the-water" className="nav-link">
                {t.nav.dive}
              </a>
              <a href="#tfm2" className="nav-link">
                {t.nav.bleaching}
              </a>
              <a href="#tfm-utility" className="nav-link">
                {t.nav.utility}
              </a>
              <a href="#tfm1" className="nav-link">
                {t.nav.fisheries}
              </a>
            </div>
            <LanguageToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
