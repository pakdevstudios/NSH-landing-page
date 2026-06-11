"use client";

import { useLanguage } from "@/lib/i18n";
import { useUI } from "@/lib/ui";
import { siteConfig } from "@/lib/site";

export function FloatingActions() {
  const { t } = useLanguage();
  const { openAppointment } = useUI();

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-10 right-0 z-[999] flex flex-col gap-0.5">
      <a
        href={siteConfig.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 whitespace-nowrap border border-[var(--gold-border)] bg-navy-mid px-4 py-3 text-[11px] font-semibold uppercase tracking-[1px] text-white transition hover:border-[#25D366] hover:bg-[#075E54] hover:text-[#25D366]"
      >
        <span className="text-sm">💬</span>
        <span className="hidden sm:inline">{t({ fr: "WhatsApp", en: "WhatsApp" })}</span>
      </a>
      <button
        type="button"
        onClick={openAppointment}
        className="flex cursor-pointer items-center gap-2 whitespace-nowrap border border-[var(--gold-border)] bg-navy-mid px-4 py-3 text-[11px] font-semibold uppercase tracking-[1px] text-white transition hover:border-gold hover:bg-navy-light hover:text-gold"
      >
        <span className="text-sm">📅</span>
        <span className="hidden sm:inline">{t({ fr: "Rendez-vous", en: "Meeting" })}</span>
      </button>
      <button
        type="button"
        onClick={scrollToContact}
        className="flex cursor-pointer items-center gap-2 whitespace-nowrap border border-[var(--gold-border)] bg-navy-mid px-4 py-3 text-[11px] font-semibold uppercase tracking-[1px] text-white transition hover:border-gold hover:bg-navy-light hover:text-gold"
      >
        <span className="text-sm">✉</span>
        <span className="hidden sm:inline">{t({ fr: "Contact", en: "Contact" })}</span>
      </button>
    </div>
  );
}
