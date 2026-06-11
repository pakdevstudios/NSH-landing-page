"use client";

import { useLanguage } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const values = [
  { icon: "✦", name: { fr: "Excellence", en: "Excellence" }, desc: { fr: "Standards premium dans chaque mission", en: "Premium standards in every engagement" } },
  { icon: "⟳", name: { fr: "Vision Long Terme", en: "Long-Term Vision" }, desc: { fr: "Partenariats durables et stratégiques", en: "Lasting and strategic partnerships" } },
  { icon: "◈", name: { fr: "Confidentialité", en: "Confidentiality" }, desc: { fr: "Discrétion absolue garantie", en: "Absolute discretion guaranteed" } },
  { icon: "↑", name: { fr: "Performance", en: "Performance" }, desc: { fr: "Résultats mesurables et concrets", en: "Measurable and concrete results" } },
];

const cards = [
  {
    num: "01",
    title: { fr: "Expertise Dubaï", en: "Dubai Expertise" },
    text: { fr: "Une connaissance approfondie du marché émirati, des free zones et des réglementations locales pour garantir votre implantation dans les meilleures conditions.", en: "In-depth knowledge of the Emirati market, free zones and local regulations to ensure your establishment under the best conditions." },
  },
  {
    num: "02",
    title: { fr: "Réseau International", en: "International Network" },
    text: { fr: "Un réseau dense de partenaires, d'investisseurs et d'experts couvrant l'Afrique francophone, l'Europe et le Moyen-Orient, activable immédiatement.", en: "A dense network of partners, investors and experts covering French-speaking Africa, Europe and the Middle East, immediately actionable." },
  },
  {
    num: "03",
    title: { fr: "Accompagnement 360°", en: "360° Advisory" },
    text: { fr: "De la stratégie à l'exécution : création de société, visa, compte bancaire, recrutement, développement commercial. Un seul interlocuteur pour toute votre expansion.", en: "From strategy to execution: company creation, visa, bank account, recruitment, business development. A single point of contact for your entire expansion." },
  },
];

export function About() {
  const { t } = useLanguage();
  return (
    <section id="apropos" className="bg-navy-mid px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
      <SectionHeading
        eyebrow={{ fr: "À propos de NSH", en: "About NSH" }}
        title={{ fr: "Un groupe international au service de votre ambition", en: "An international group serving your ambition" }}
      />

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-5 text-[15px] leading-[1.8] text-white/70">
            {t({ fr: "NSH Consulting F.Z.C est un cabinet de conseil international implanté à Ajman Free Zone, aux Émirats Arabes Unis. Depuis Dubaï, nous accompagnons entrepreneurs, PME et grands groupes dans leur développement stratégique et opérationnel à travers l'Afrique, l'Europe et le Moyen-Orient.", en: "NSH Consulting F.Z.C is an international consulting firm established in Ajman Free Zone, United Arab Emirates. From Dubai, we support entrepreneurs, SMEs and large corporations in their strategic and operational development across Africa, Europe and the Middle East." })}
          </p>
          <p className="mb-5 text-[15px] leading-[1.8] text-white/70">
            {t({ fr: "Notre mission : être le partenaire stratégique de référence pour toute entreprise souhaitant s'implanter à Dubaï, structurer sa croissance ou accélérer son développement international. Nous combinons expertise locale, réseau mondial et approche personnalisée pour transformer vos ambitions en résultats concrets.", en: "Our mission: to be the strategic partner of choice for any company wishing to establish in Dubai, structure its growth or accelerate its international development. We combine local expertise, global network and a tailored approach to turn your ambitions into concrete results." })}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <Reveal
                key={v.name.en}
                className="border border-[var(--gold-border)] p-5 transition hover:border-gold hover:bg-gold/[0.04]"
              >
                <div className="mb-2.5 text-xl">{v.icon}</div>
                <div className="text-[11px] font-bold uppercase tracking-[2px] text-gold">
                  {t(v.name)}
                </div>
                <div className="mt-1.5 text-[13px] text-muted">{t(v.desc)}</div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {cards.map((c) => (
            <Reveal
              key={c.num}
              className="relative overflow-hidden border border-[var(--gold-border)] bg-navy-light p-8 before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-gold before:content-['']"
            >
              <div className="absolute right-6 top-4 font-display text-5xl font-black text-gold opacity-30">
                {c.num}
              </div>
              <div className="mb-2 text-[13px] font-bold uppercase tracking-[2px] text-white">
                {t(c.title)}
              </div>
              <div className="text-[13px] leading-[1.6] text-muted">
                {t(c.text)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
