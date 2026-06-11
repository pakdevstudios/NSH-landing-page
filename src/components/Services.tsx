"use client";

import { useLanguage } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const services = [
  {
    num: "01", icon: "♟",
    name: { fr: "Conseil & Management", en: "Consulting & Management" },
    desc: { fr: "Diagnostic stratégique, réorganisation opérationnelle et pilotage de la performance. Nos consultants senior analysent votre organisation et définissent les leviers de croissance durable.", en: "Strategic diagnosis, operational reorganisation and performance management. Our senior consultants analyse your organisation and identify levers for sustainable growth." },
    tags: [{ fr: "Organisation", en: "Organisation" }, { fr: "Stratégie", en: "Strategy" }, { fr: "Pilotage", en: "Governance" }],
  },
  {
    num: "02", icon: "⚙",
    name: { fr: "Gestion de Projets", en: "Project Management" },
    desc: { fr: "Mise en œuvre rigoureuse de vos projets complexes : planification, coordination des équipes, suivi des indicateurs et reporting exécutif. De la conception à la livraison.", en: "Rigorous implementation of your complex projects: planning, team coordination, KPI monitoring and executive reporting. From concept to delivery." },
    tags: [{ fr: "PMO", en: "PMO" }, { fr: "Coordination", en: "Coordination" }, { fr: "Reporting", en: "Reporting" }],
  },
  {
    num: "03", icon: "↗",
    name: { fr: "Développement Commercial", en: "Business Development" },
    desc: { fr: "Structuration et externalisation de votre force commerciale. Identification de partenaires stratégiques, ouverture de marchés et déploiement de réseaux de distribution à l'international.", en: "Structuring and outsourcing of your commercial operations. Identification of strategic partners, market entry and deployment of international distribution networks." },
    tags: [{ fr: "Partenariats", en: "Partnerships" }, { fr: "Externalisation", en: "Outsourcing" }, { fr: "Croissance", en: "Growth" }],
  },
  {
    num: "04", icon: "🏙",
    name: { fr: "Création de Société à Dubaï", en: "Company Setup in Dubai" },
    desc: { fr: "Accompagnement complet pour créer votre structure aux Émirats : choix de la free zone, obtention de licence, ouverture de compte bancaire, visa de résidence et domiciliation.", en: "Complete support to create your entity in the UAE: free zone selection, licence procurement, bank account opening, residency visa and registered address." },
    tags: [{ fr: "Licence", en: "Licence" }, { fr: "Visa", en: "Visa" }, { fr: "Banking", en: "Banking" }],
  },
  {
    num: "05", icon: "🌍",
    name: { fr: "Développement International", en: "International Expansion" },
    desc: { fr: "Études de marché ciblées, stratégies d'implantation et recherche de partenaires locaux en Afrique, Europe et Moyen-Orient. Nous ouvrons vos marchés de demain.", en: "Targeted market studies, establishment strategies and search for local partners in Africa, Europe and the Middle East. We open your markets of tomorrow." },
    tags: [{ fr: "Afrique", en: "Africa" }, { fr: "Europe", en: "Europe" }, { fr: "MENA", en: "MENA" }],
  },
  {
    num: "06", icon: "◈",
    name: { fr: "Investissements & Holdings", en: "Investments & Holdings" },
    desc: { fr: "Structuration de groupes et de holdings internationaux, gestion d'actifs diversifiés, pilotage de participations et développement de marques à fort potentiel.", en: "Structuring of international groups and holdings, diversified asset management, portfolio governance and development of high-potential brands." },
    tags: [{ fr: "Holdings", en: "Holdings" }, { fr: "Actifs", en: "Assets" }, { fr: "M&A", en: "M&A" }],
  },
];

export function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="bg-navy px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
      <SectionHeading
        eyebrow={{ fr: "Nos Services", en: "Our Services" }}
        title={{ fr: "Un accompagnement sur mesure", en: "Tailored advisory services" }}
        subtitle={{ fr: "De la création de votre structure à Dubaï jusqu'au pilotage de votre expansion internationale, NSH Consulting prend en charge l'intégralité de votre parcours de croissance.", en: "From setting up your structure in Dubai to managing your international expansion, NSH Consulting handles your entire growth journey." }}
      />

      <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Reveal
            key={s.num}
            className="group relative cursor-default overflow-hidden border border-[var(--gold-border)] bg-navy-light p-9 transition-colors duration-300 hover:border-gold hover:bg-navy-mid lg:p-12"
          >
            <div className="absolute right-6 top-4 font-display text-6xl font-black leading-none text-gold/[0.06]">
              {s.num}
            </div>
            <div className="mb-6 text-[32px] text-gold transition-colors duration-300 group-hover:text-gold-light">
              {s.icon}
            </div>
            <h3 className="mb-4 font-display text-xl font-bold text-white">
              {t(s.name)}
            </h3>
            <p className="mb-6 text-[13px] leading-[1.7] text-muted">{t(s.desc)}</p>
            <div className="flex flex-wrap gap-2">
              {s.tags.map((tag) => (
                <span
                  key={tag.en}
                  className="border border-[var(--gold-border)] px-2.5 py-1 text-[10px] uppercase tracking-[1.5px] text-gold"
                >
                  {t(tag)}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
