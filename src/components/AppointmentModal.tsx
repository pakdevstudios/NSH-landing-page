"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { useUI } from "@/lib/ui";
import { appointmentSchema } from "@/lib/validation";
import { Field, inputClass } from "./FormField";

type Status = "idle" | "submitting" | "success" | "error";

const initial = {
  nom: "",
  prenom: "",
  telephone: "",
  email: "",
  company_website: "",
};

export function AppointmentModal() {
  const { t, lang } = useLanguage();
  const { appointmentOpen, closeAppointment } = useUI();
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");

  // Reset the form whenever the modal is reopened.
  useEffect(() => {
    if (appointmentOpen) {
      setForm(initial);
      setStatus("idle");
    }
  }, [appointmentOpen]);

  if (!appointmentOpen) return null;

  const update =
    (key: keyof typeof initial) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = appointmentSchema.safeParse(form);
    if (!parsed.success) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      setForm(initial);
      window.setTimeout(closeAppointment, 2500);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t({ fr: "Prendre Rendez-vous", en: "Book a Meeting" })}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAppointment();
      }}
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-[rgba(5,8,18,0.9)] p-5 backdrop-blur-md"
    >
      <div className="relative max-h-[90vh] w-full max-w-[520px] overflow-y-auto border border-[var(--gold-border)] bg-navy-mid p-8 sm:p-12">
        <button
          type="button"
          onClick={closeAppointment}
          aria-label="Close"
          className="absolute right-5 top-5 cursor-pointer border-none bg-transparent text-xl text-muted transition-colors hover:text-gold"
        >
          ✕
        </button>

        <div className="mb-2 font-display text-[28px] font-bold">
          {t({ fr: "Prendre Rendez-vous", en: "Book a Meeting" })}
        </div>
        <div className="mb-8 text-[13px] text-muted">
          {t({ fr: "Notre équipe vous contacte sous 24h pour organiser un échange confidentiel.", en: "Our team will contact you within 24 hours to arrange a confidential meeting." })}
        </div>

        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={form.company_website}
            onChange={update("company_website")}
            className="hidden"
            aria-hidden
          />

          <Field id="m-nom" label={t({ fr: "Nom *", en: "Last Name *" })}>
            <input id="m-nom" type="text" required value={form.nom} onChange={update("nom")} placeholder={t({ fr: "Votre nom", en: "Your last name" })} className={inputClass} />
          </Field>
          <Field id="m-prenom" label={t({ fr: "Prénom *", en: "First Name *" })}>
            <input id="m-prenom" type="text" required value={form.prenom} onChange={update("prenom")} placeholder={t({ fr: "Votre prénom", en: "Your first name" })} className={inputClass} />
          </Field>
          <Field id="m-tel" label={t({ fr: "Numéro de Téléphone *", en: "Phone Number *" })}>
            <input id="m-tel" type="tel" required value={form.telephone} onChange={update("telephone")} placeholder="+971 / +33 / +212..." className={inputClass} />
          </Field>
          <Field id="m-email" label={t({ fr: "Adresse Email *", en: "Email Address *" })}>
            <input id="m-email" type="email" required value={form.email} onChange={update("email")} placeholder={t({ fr: "votre@email.com", en: "your@email.com" })} className={inputClass} />
          </Field>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-2 w-full cursor-pointer border-none bg-gold px-4 py-4 text-xs font-bold uppercase tracking-[2px] text-navy transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting"
              ? t({ fr: "Envoi en cours...", en: "Sending..." })
              : t({ fr: "Confirmer ma demande →", en: "Confirm my request →" })}
          </button>

          {status === "success" && (
            <div className="flex items-center gap-2.5 border border-gold bg-gold/10 px-5 py-4 text-[13px] text-gold">
              <span>✓</span>
              <span>{t({ fr: "Demande enregistrée ! Nous vous contactons très rapidement.", en: "Request recorded! We will contact you very shortly." })}</span>
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2.5 border border-red-500/50 bg-red-500/10 px-5 py-4 text-[13px] text-red-300">
              <span>!</span>
              <span>
                {lang === "fr"
                  ? "Une erreur est survenue. Vérifiez vos informations ou réessayez."
                  : "Something went wrong. Please check your details or try again."}
              </span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
