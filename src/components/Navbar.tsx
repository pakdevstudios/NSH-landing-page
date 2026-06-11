"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { useUI } from "@/lib/ui";
import { navSections } from "@/lib/site";

function Logo() {
  return (
    <a href="#accueil" className="flex items-center gap-3 no-underline">
      <div className="flex flex-col items-center border-2 border-gold px-2.5 py-1">
        <span className="font-display text-[22px] font-black tracking-[4px] text-gold">
          NSH
        </span>
        <span className="text-[8px] uppercase tracking-[3px] text-gold">
          GROUP
        </span>
      </div>
      <span className="hidden text-[9px] uppercase tracking-[2px] text-muted sm:block">
        Building International Businesses
      </span>
    </a>
  );
}

export function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const { openAppointment } = useUI();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the mobile menu when the user scrolls.
  useEffect(() => {
    if (!mobileOpen) return;
    const onScroll = () => setMobileOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-[1000] flex h-[72px] items-center justify-between border-b border-[var(--gold-border)] bg-navy/95 px-6 backdrop-blur-md lg:px-10">
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          {navSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="nav-underline pb-1 text-xs font-medium uppercase tracking-[1.5px] text-offwhite transition-colors hover:text-gold"
            >
              {t(s)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang("fr")}
              aria-pressed={lang === "fr"}
              className={`px-2 py-1 text-xs font-semibold tracking-[1px] transition-colors ${
                lang === "fr" ? "text-gold" : "text-muted hover:text-offwhite"
              }`}
            >
              FR
            </button>
            <span className="text-[var(--gold-border)]">|</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-2 py-1 text-xs font-semibold tracking-[1px] transition-colors ${
                lang === "en" ? "text-gold" : "text-muted hover:text-offwhite"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={openAppointment}
            className="hidden cursor-pointer border-none bg-gold px-5 py-2.5 text-[11px] font-bold uppercase tracking-[1.5px] text-navy transition hover:-translate-y-px hover:bg-gold-light sm:inline-block"
          >
            {t({ fr: "Prendre Rendez-vous", en: "Book a Meeting" })}
          </button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="cursor-pointer border-none bg-transparent text-[22px] text-white lg:hidden"
          >
            ☰
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-[72px] z-[999] flex flex-col gap-5 border-b border-[var(--gold-border)] bg-navy-mid px-8 py-6 lg:hidden">
          {navSections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-medium uppercase tracking-[1px] text-offwhite ${
                i < navSections.length - 1
                  ? "border-b border-[var(--gold-border)] pb-4"
                  : ""
              }`}
            >
              {t(s)}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openAppointment();
            }}
            className="mt-2 cursor-pointer border-none bg-gold px-5 py-3 text-[11px] font-bold uppercase tracking-[1.5px] text-navy"
          >
            {t({ fr: "Prendre Rendez-vous", en: "Book a Meeting" })}
          </button>
        </div>
      )}
    </>
  );
}
