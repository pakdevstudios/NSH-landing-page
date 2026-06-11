"use client";

import { useLanguage } from "@/lib/i18n";
import { useUI } from "@/lib/ui";
import { SectionHeading } from "./SectionHeading";

const features = [
  {
    icon: "0%",
    title: { fr: "Fiscalité Exceptionnelle", en: "Exceptional Taxation" },
    text: { fr: "0% d'impôt sur le revenu personnel et des avantages fiscaux considérables pour les entreprises en free zone. Un cadre légal parmi les plus favorables au monde pour les entrepreneurs internationaux.", en: "0% personal income tax and significant tax advantages for free zone companies. One of the most favourable legal frameworks in the world for international entrepreneurs." },
  },
  {
    icon: "🌐",
    title: { fr: "Position Géographique Stratégique", en: "Strategic Geographic Position" },
    text: { fr: "Au croisement de l'Afrique, de l'Europe et de l'Asie, Dubaï offre un accès à plus de 3 milliards de consommateurs dans un rayon de 4 heures de vol. La plaque tournante du commerce mondial.", en: "At the crossroads of Africa, Europe and Asia, Dubai offers access to more than 3 billion consumers within a 4-hour flight radius. The hub of global trade." },
  },
  {
    icon: "🏛",
    title: { fr: "Stabilité & Sécurité Juridique", en: "Stability & Legal Security" },
    text: { fr: "Un environnement politique et économique stable, des tribunaux internationaux reconnus et un système de droit des affaires transparent qui inspire confiance aux investisseurs du monde entier.", en: "A stable political and economic environment, recognised international courts and a transparent business law system that inspires confidence in investors worldwide." },
  },
  {
    icon: "💡",
    title: { fr: "Écosystème International", en: "International Ecosystem" },
    text: { fr: "Plus de 200 nationalités coexistent à Dubaï. Un marché de l'emploi mondial, des réseaux d'affaires ultra-connectés et une infrastructure logistique de premier rang mondial.", en: "More than 200 nationalities coexist in Dubai. A global labour market, ultra-connected business networks and world-class logistics infrastructure." },
  },
];

const dubaiStats = [
  { num: "40+", fr: "Free Zones disponibles aux UAE", en: "Free Zones available in the UAE" },
  { num: "72h", fr: "Pour créer votre société avec NSH", en: "To set up your company with NSH" },
  { num: "0%", fr: "Impôt sur le revenu personnel", en: "Personal income tax" },
  { num: "#1", fr: "Hub business du Moyen-Orient", en: "Business hub in the Middle East" },
];

export function WhyDubai() {
  const { t } = useLanguage();
  const { openAppointment } = useUI();
  return (
    <section id="dubai" className="bg-navy px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
      <SectionHeading
        eyebrow={{ fr: "Pourquoi Dubaï ?", en: "Why Dubai?" }}
        title={{ fr: "La plateforme idéale pour votre ambition internationale", en: "The ideal platform for your international ambition" }}
      />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div className="flex flex-col">
          {features.map((f, i) => (
            <div
              key={f.title.en}
              className={`flex items-start gap-6 py-7 ${
                i < features.length - 1
                  ? "border-b border-[var(--gold-border)]"
                  : ""
              } ${i === 0 ? "pt-0" : ""}`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--gold-border)] bg-gold/10 text-lg">
                {f.icon}
              </div>
              <div>
                <div className="mb-1.5 text-sm font-bold text-white">
                  {t(f.title)}
                </div>
                <div className="text-[13px] leading-[1.6] text-muted">
                  {t(f.text)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 border border-[var(--gold-border)] bg-navy-light p-8 lg:p-12">
          {dubaiStats.map((s, i) => (
            <div key={s.en}>
              <div className="flex flex-col gap-1">
                <div className="font-display text-[40px] font-bold text-gold">
                  {s.num}
                </div>
                <div className="text-xs uppercase tracking-[1px] text-muted">
                  {t(s)}
                </div>
              </div>
              {i < dubaiStats.length - 1 && (
                <div className="mt-6 h-px bg-[var(--gold-border)]" />
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={openAppointment}
            className="mt-2 w-full cursor-pointer justify-center bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-navy transition hover:bg-gold-light"
          >
            {t({ fr: "Créer ma société à Dubaï →", en: "Set up my company in Dubai →" })}
          </button>
        </div>
      </div>
    </section>
  );
}
