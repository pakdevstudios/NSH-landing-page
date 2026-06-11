"use client";

import { useLanguage } from "@/lib/i18n";
import { useUI } from "@/lib/ui";
import { siteConfig } from "@/lib/site";

const serviceLinks = [
  { fr: "Conseil & Management", en: "Consulting & Management" },
  { fr: "Gestion de Projets", en: "Project Management" },
  { fr: "Développement Commercial", en: "Business Development" },
  { fr: "Création de Société à Dubaï", en: "Company Setup in Dubai" },
  { fr: "Investissements & Holdings", en: "Investments & Holdings" },
];

const marketLinks = [
  { fr: "Émirats Arabes Unis", en: "United Arab Emirates" },
  { fr: "Maroc", en: "Morocco" },
  { fr: "France", en: "France" },
  { fr: "Afrique", en: "Africa" },
  { fr: "Moyen-Orient", en: "Middle East" },
];

export function Footer() {
  const { t } = useLanguage();
  const { openAppointment } = useUI();

  return (
    <footer className="border-t border-[var(--gold-border)] bg-navy px-5 pb-10 pt-14 sm:px-8 lg:px-20 lg:pb-10 lg:pt-16">
      <div className="mb-12 grid grid-cols-1 gap-12 border-b border-[var(--gold-border)] pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex flex-col items-center self-start border-2 border-gold px-2.5 py-1 [width:fit-content]">
            <span className="font-display text-[22px] font-black tracking-[4px] text-gold">
              NSH
            </span>
            <span className="text-[8px] uppercase tracking-[3px] text-gold">
              GROUP
            </span>
          </div>
          <p className="mb-7 mt-5 text-[13px] leading-[1.7] text-muted">
            {t({ fr: "NSH Consulting F.Z.C – Ajman Free Zone, UAE. Votre partenaire de confiance pour la création de société, le développement commercial et l'expansion internationale depuis Dubaï.", en: "NSH Consulting F.Z.C – Ajman Free Zone, UAE. Your trusted partner for company setup, business development and international expansion from Dubai." })}
          </p>
          <div className="text-[13px] text-muted">
            {siteConfig.phone}
            <br />
            {siteConfig.email}
          </div>
        </div>

        <div>
          <div className="mb-5 text-[11px] uppercase tracking-[2px] text-gold">
            {t({ fr: "Services", en: "Services" })}
          </div>
          <div className="flex flex-col gap-2.5">
            {serviceLinks.map((l) => (
              <a key={l.en} href="#services" className="text-[13px] text-muted transition-colors hover:text-white">
                {t(l)}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-5 text-[11px] uppercase tracking-[2px] text-gold">
            {t({ fr: "Marchés", en: "Markets" })}
          </div>
          <div className="flex flex-col gap-2.5">
            {marketLinks.map((l) => (
              <a key={l.en} href="#implantations" className="text-[13px] text-muted transition-colors hover:text-white">
                {t(l)}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-5 text-[11px] uppercase tracking-[2px] text-gold">
            {t({ fr: "Contact", en: "Contact" })}
          </div>
          <div className="flex flex-col gap-2.5">
            <a href="#contact" className="text-[13px] text-muted transition-colors hover:text-white">
              {t({ fr: "Nous Contacter", en: "Contact Us" })}
            </a>
            <button
              type="button"
              onClick={openAppointment}
              className="cursor-pointer text-left text-[13px] text-muted transition-colors hover:text-white"
            >
              {t({ fr: "Prendre Rendez-vous", en: "Book a Meeting" })}
            </button>
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[13px] text-muted transition-colors hover:text-white">
              {t({ fr: "WhatsApp", en: "WhatsApp" })}
            </a>
            <a href="#actualites" className="text-[13px] text-muted transition-colors hover:text-white">
              {t({ fr: "Actualités", en: "News" })}
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="text-xs text-muted">
          {t({ fr: "© 2025 NSH Consulting F.Z.C – Tous droits réservés. Ajman Free Zone, UAE.", en: "© 2025 NSH Consulting F.Z.C – All rights reserved. Ajman Free Zone, UAE." })}
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-muted transition-colors hover:text-gold">
            {t({ fr: "Mentions Légales", en: "Legal Notice" })}
          </a>
          <a href="#" className="text-xs text-muted transition-colors hover:text-gold">
            {t({ fr: "Confidentialité", en: "Privacy Policy" })}
          </a>
        </div>
      </div>
    </footer>
  );
}
