"use client";

import { useLanguage, type Bilingual } from "@/lib/i18n";

/** Eyebrow + title + gold rule + optional subtitle, shared by every section. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: Bilingual;
  title: Bilingual;
  subtitle?: Bilingual;
}) {
  const { t } = useLanguage();
  return (
    <>
      <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[3px] text-gold">
        <span className="h-px w-8 bg-gold" />
        {t(eyebrow)}
      </div>
      <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.15]">
        {t(title)}
      </h2>
      <div className="mb-12 mt-4 h-0.5 w-16 bg-gold" />
      {subtitle && (
        <p className="mb-16 max-w-[600px] text-base leading-[1.7] text-white/55">
          {t(subtitle)}
        </p>
      )}
    </>
  );
}
