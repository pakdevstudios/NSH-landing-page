"use client";

import { useLanguage } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const offices = [
  {
    flag: "🇦🇪",
    country: { fr: "Émirats Arabes Unis", en: "United Arab Emirates" },
    city: "AJMAN FREE ZONE – SIÈGE SOCIAL",
    desc: { fr: "Notre siège international. Hub opérationnel pour l'ensemble du groupe, gestion des structures UAE, conseil en création de société et développement régional Moyen-Orient.", en: "Our international headquarters. Operational hub for the entire group, UAE structures management, company setup advisory and Middle East regional development." },
  },
  {
    flag: "🇲🇦",
    country: { fr: "Maroc", en: "Morocco" },
    city: "CASABLANCA & MARRAKECH",
    desc: { fr: "Bureau régional Afrique du Nord. Développement des marchés marocain et africain, coordination des projets régionaux et accompagnement des entrepreneurs du Maghreb vers Dubaï.", en: "North Africa regional office. Development of the Moroccan and African markets, coordination of regional projects and support for Maghreb entrepreneurs expanding to Dubai." },
  },
  {
    flag: "🇫🇷",
    country: { fr: "France", en: "France" },
    city: "PARIS – ILE-DE-FRANCE",
    desc: { fr: "Antenne Europe. Coordination des projets franco-émiratis, accompagnement des entreprises françaises et européennes souhaitant s'implanter à Dubaï ou développer leur présence internationale.", en: "European branch. Coordination of Franco-Emirati projects, support for French and European companies wishing to establish in Dubai or develop their international presence." },
  },
];

export function Offices() {
  const { t } = useLanguage();
  return (
    <section id="implantations" className="bg-navy-mid px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
      <SectionHeading
        eyebrow={{ fr: "Nos Implantations", en: "Our Offices" }}
        title={{ fr: "Présents là où se créent les opportunités", en: "Present where opportunities are created" }}
        subtitle={{ fr: "NSH Group opère depuis des hubs stratégiques pour couvrir les marchés africains, européens et moyen-orientaux avec une réactivité et une expertise locales.", en: "NSH Group operates from strategic hubs to cover African, European and Middle Eastern markets with local responsiveness and expertise." }}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {offices.map((o) => (
          <Reveal
            key={o.city}
            className="border border-[var(--gold-border)] bg-navy-light p-9 transition hover:border-gold"
          >
            <div className="mb-4 text-[32px]">{o.flag}</div>
            <div className="mb-2 font-display text-[22px] font-bold">
              {t(o.country)}
            </div>
            <div className="mb-4 text-xs uppercase tracking-[2px] text-gold">
              {o.city}
            </div>
            <div className="text-[13px] leading-[1.6] text-muted">
              {t(o.desc)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
