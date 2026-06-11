"use client";

import { useLanguage } from "@/lib/i18n";
import { useUI } from "@/lib/ui";

const SKYLINE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 600'%3E%3Cpolygon fill='%23C9A84C' points='450,50 460,300 440,300'/%3E%3Crect fill='%23C9A84C' x='430' y='300' width='40' height='300'/%3E%3Crect fill='%23C9A84C' x='350' y='200' width='60' height='400'/%3E%3Crect fill='%23C9A84C' x='530' y='220' width='55' height='380'/%3E%3Crect fill='%23C9A84C' x='260' y='280' width='70' height='320'/%3E%3Crect fill='%23C9A84C' x='620' y='260' width='65' height='340'/%3E%3Crect fill='%23C9A84C' x='160' y='320' width='80' height='280'/%3E%3Crect fill='%23C9A84C' x='710' y='300' width='80' height='300'/%3E%3Crect fill='%23C9A84C' x='50' y='360' width='90' height='240'/%3E%3Crect fill='%23C9A84C' x='810' y='340' width='90' height='260'/%3E%3C/svg%3E";

const sidebarItems = [
  { icon: "◆", fr: "Stratégie", en: "Strategy" },
  { icon: "↗", fr: "Développement", en: "Development" },
  { icon: "⊕", fr: "Accompagnement", en: "Advisory" },
  { icon: "⊗", fr: "International", en: "International" },
];

export function Hero() {
  const { t } = useLanguage();
  const { openAppointment } = useUI();

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden bg-[linear-gradient(135deg,#0A0E1A_0%,#0D1525_50%,#162035_100%)]"
    >
      {/* radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 70% 50%, rgba(201,168,76,0.06) 0%, transparent 70%), radial-gradient(ellipse 40% 80% at 85% 50%, rgba(28,36,56,0.8) 0%, transparent 60%)",
        }}
      />
      {/* skyline */}
      <div
        aria-hidden
        className="absolute bottom-0 right-0 h-[90%] w-[65%] opacity-[0.18]"
        style={{
          background: `url("${SKYLINE}") no-repeat right bottom / contain`,
        }}
      />

      <div className="relative z-[2] max-w-[680px] px-5 pb-12 pt-[100px] sm:px-8 lg:px-20 lg:pb-20 lg:pt-[140px]">
        <div className="fade-up mb-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[3px] text-gold before:h-px before:w-10 before:bg-gold before:content-['']">
          NSH Consulting F.Z.C – Ajman Free Zone, UAE
        </div>

        <h1 className="fade-up mb-6 font-display text-[clamp(42px,6vw,80px)] font-black leading-[1.05]">
          BUILDING
          <br />
          <span className="block text-gold">INTERNATIONAL</span>
          BUSINESSES
        </h1>

        <p className="fade-up mb-12 max-w-[500px] text-base leading-[1.7] text-white/65">
          {t({
            fr: "Conseil, Stratégie, Développement et Gestion de Projets à l'international. Nous accompagnons entrepreneurs et entreprises dans leur expansion mondiale depuis Dubaï.",
            en: "Management consulting, strategy, development and international project management. We guide entrepreneurs and companies in their global expansion from Dubai.",
          })}
        </p>

        <div className="fade-up flex flex-wrap gap-4">
          <a
            href="#apropos"
            className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-navy transition hover:-translate-y-0.5 hover:bg-gold-light"
          >
            {t({ fr: "Découvrir NSH →", en: "Discover NSH →" })}
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 border border-white/30 px-8 py-[15px] text-xs font-bold uppercase tracking-[2px] text-white transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
          >
            {t({ fr: "Nos Services", en: "Our Services" })}
          </a>
          <button
            type="button"
            onClick={openAppointment}
            className="inline-flex cursor-pointer items-center gap-2 border border-white/30 bg-transparent px-8 py-[15px] text-xs font-bold uppercase tracking-[2px] text-white transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
          >
            {t({ fr: "Nous Contacter", en: "Contact Us" })}
          </button>
        </div>
      </div>

      <div className="absolute right-[60px] top-1/2 z-[2] hidden -translate-y-1/2 flex-col gap-7 xl:flex">
        {sidebarItems.map((item) => (
          <div
            key={item.en}
            className="flex cursor-default flex-col items-center gap-2 opacity-50 transition-opacity hover:opacity-100"
          >
            <div className="flex h-9 w-9 items-center justify-center border border-gold text-sm text-gold">
              {item.icon}
            </div>
            <div
              className="text-[9px] uppercase tracking-[2px] text-gold"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              {t(item)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
