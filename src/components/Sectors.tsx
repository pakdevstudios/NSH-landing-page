"use client";

import { useLanguage } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const sectors = [
  { icon: "📈", fr: "Business Development", en: "Business Development" },
  { icon: "♟", fr: "Conseil & Stratégie", en: "Consulting & Strategy" },
  { icon: "🏗", fr: "Immobilier", en: "Real Estate" },
  { icon: "🛒", fr: "E-commerce", en: "E-commerce" },
  { icon: "⚡", fr: "Services aux Entreprises", en: "Business Services" },
  { icon: "🎓", fr: "Formation", en: "Training" },
  { icon: "📞", fr: "Centres d'Appels", en: "Call Centres" },
  { icon: "📦", fr: "Import-Export", en: "Import-Export" },
  { icon: "✈", fr: "Mobilité & Transport", en: "Mobility & Transport" },
  { icon: "🌴", fr: "Tourisme & Hôtellerie", en: "Tourism & Hospitality" },
  { icon: "🔑", fr: "Conciergerie", en: "Concierge Services" },
  { icon: "💊", fr: "Santé & Bien-être", en: "Health & Wellness" },
];

export function Sectors() {
  const { t } = useLanguage();
  return (
    <section id="secteurs" className="bg-navy-mid px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
      <SectionHeading
        eyebrow={{ fr: "Secteurs d'Activité", en: "Business Sectors" }}
        title={{ fr: "Une expertise transversale", en: "Cross-sector expertise" }}
        subtitle={{ fr: "NSH Consulting intervient dans plus de 10 secteurs d'activité, apportant une expertise opérationnelle dans des environnements variés et internationaux.", en: "NSH Consulting operates across more than 10 business sectors, bringing operational expertise in diverse international environments." }}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {sectors.map((s) => (
          <Reveal
            key={s.en}
            className="flex cursor-default items-center gap-3.5 border border-[var(--gold-border)] px-5 py-6 transition hover:border-gold hover:bg-gold/[0.04]"
          >
            <span className="shrink-0 text-[22px] text-gold">{s.icon}</span>
            <span className="text-[13px] font-semibold text-white">{t(s)}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
