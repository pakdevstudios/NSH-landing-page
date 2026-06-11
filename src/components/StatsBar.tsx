"use client";

import { useLanguage } from "@/lib/i18n";

const stats = [
  { icon: "🏢", num: "+150", fr: "Sociétés Accompagnées", en: "Companies Advised" },
  { icon: "🌐", num: "6", fr: "Implantations Internationales", en: "International Offices" },
  { icon: "👥", num: "+20", fr: "Experts à Votre Service", en: "Experts at Your Service" },
  { icon: "📊", num: "10+", fr: "Secteurs d'Activité", en: "Business Sectors" },
];

export function StatsBar() {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-2 gap-y-6 border-y border-[var(--gold-border)] bg-navy-mid px-5 py-8 sm:px-8 md:grid-cols-4 lg:px-20 lg:py-9">
      {stats.map((s, i) => (
        <div
          key={s.en}
          className={`flex items-center gap-5 px-3 sm:px-6 ${
            i < stats.length - 1 ? "md:border-r md:border-[var(--gold-border)]" : ""
          }`}
        >
          <div className="shrink-0 text-[28px] text-gold">{s.icon}</div>
          <div>
            <div className="font-display text-[32px] font-bold leading-none text-gold">
              {s.num}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[2px] text-muted">
              {t(s)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
