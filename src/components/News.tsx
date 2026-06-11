"use client";

import { useLanguage } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const articles = [
  {
    cat: { fr: "Création de Société", en: "Company Setup" },
    title: { fr: "Créer sa société en Free Zone à Dubaï : guide complet 2025", en: "Setting up a Free Zone company in Dubai: complete 2025 guide" },
    excerpt: { fr: "Ajman, RAKEZ, DMCC, IFZA… Quelles sont les meilleures free zones pour votre activité ? Coûts, délais, avantages fiscaux : tout ce qu'il faut savoir avant de vous lancer.", en: "Ajman, RAKEZ, DMCC, IFZA… Which are the best free zones for your business? Costs, timelines, tax benefits: everything you need to know before getting started." },
  },
  {
    cat: { fr: "Investissement", en: "Investment" },
    title: { fr: "Investir à Dubaï en 2025 : opportunités et secteurs porteurs", en: "Investing in Dubai in 2025: opportunities and growth sectors" },
    excerpt: { fr: "Immobilier, tech, e-commerce, tourisme : Dubaï concentre les opportunités d'investissement les plus attractives de la région MENA. Décryptage des tendances et des secteurs à fort potentiel.", en: "Real estate, tech, e-commerce, tourism: Dubai concentrates the most attractive investment opportunities in the MENA region. Analysis of trends and high-potential sectors." },
  },
  {
    cat: { fr: "Développement International", en: "International Development" },
    title: { fr: "Afrique – Moyen-Orient : les axes de croissance à ne pas manquer", en: "Africa – Middle East: growth opportunities not to miss" },
    excerpt: { fr: "Le corridor Afrique–Golfe est l'un des axes commerciaux les plus dynamiques de la décennie. Comment positionner votre entreprise pour en capter la valeur ?", en: "The Africa–Gulf corridor is one of the most dynamic trade routes of the decade. How to position your company to capture its value?" },
  },
];

export function News() {
  const { t } = useLanguage();
  return (
    <section id="actualites" className="bg-navy px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
      <SectionHeading
        eyebrow={{ fr: "Actualités & Insights", en: "News & Insights" }}
        title={{ fr: "Investir, créer, développer à Dubaï", en: "Invest, create, develop in Dubai" }}
        subtitle={{ fr: "Nos experts partagent leurs analyses du marché émirati et leurs conseils pour réussir votre implantation et votre développement international.", en: "Our experts share their analyses of the Emirati market and their advice for a successful establishment and international expansion." }}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <Reveal
            key={a.title.en}
            as="article"
            className="overflow-hidden border border-[var(--gold-border)] bg-navy-light transition hover:border-gold"
          >
            <div className="border-b border-[var(--gold-border)] bg-[linear-gradient(135deg,#131929,#1C2438)] px-7 pb-6 pt-8">
              <div className="mb-3 text-[10px] uppercase tracking-[2px] text-gold">
                {t(a.cat)}
              </div>
              <h3 className="font-display text-lg font-bold leading-[1.3] text-white">
                {t(a.title)}
              </h3>
            </div>
            <div className="px-7 py-6">
              <p className="mb-5 text-[13px] leading-[1.6] text-muted">
                {t(a.excerpt)}
              </p>
              <a
                href="#contact"
                className="flex items-center gap-2 text-[11px] uppercase tracking-[2px] text-gold hover:text-gold-light"
              >
                {t({ fr: "Lire l'article →", en: "Read article →" })}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
