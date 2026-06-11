"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { contactSchema } from "@/lib/validation";
import { Field, inputClass } from "./FormField";

type Status = "idle" | "submitting" | "success" | "error";

const initial = {
  nom: "",
  prenom: "",
  telephone: "",
  email: "",
  societe: "",
  objet: "",
  message: "",
  company_website: "", // honeypot
};

const objetOptions = [
  { value: "", fr: "Sélectionner...", en: "Select..." },
  { value: "creation", fr: "Création de société à Dubaï", en: "Company setup in Dubai" },
  { value: "conseil", fr: "Conseil & Management", en: "Consulting & Management" },
  { value: "projet", fr: "Gestion de projets", en: "Project Management" },
  { value: "commercial", fr: "Développement commercial", en: "Business Development" },
  { value: "investissement", fr: "Investissements & Holdings", en: "Investments & Holdings" },
  { value: "autre", fr: "Autre", en: "Other" },
];

export function Contact() {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");

  const update =
    (key: keyof typeof initial) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      setForm(initial);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-navy-mid px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
      <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[3px] text-gold">
        <span className="h-px w-8 bg-gold" />
        {t({ fr: "Nous Contacter", en: "Contact Us" })}
      </div>
      <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.15]">
        {t({ fr: "Parlons de votre projet", en: "Let's talk about your project" })}
      </h2>
      <div className="mb-12 mt-4 h-0.5 w-16 bg-gold" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        {/* Left: contact info */}
        <div className="flex flex-col gap-8">
          <p className="text-[15px] leading-[1.7] text-white/60">
            {t({ fr: "Notre équipe est disponible pour analyser votre projet et vous proposer un accompagnement personnalisé. Contactez-nous pour un premier échange confidentiel et sans engagement.", en: "Our team is available to analyse your project and offer you a personalised advisory. Contact us for a first confidential, no-commitment exchange." })}
          </p>

          {[
            { icon: "📍", label: { fr: "Siège Social", en: "Registered Office" }, value: <>NSH Consulting F.Z.C<br />Ajman Free Zone – UAE</> },
            { icon: "📞", label: { fr: "Téléphone / WhatsApp", en: "Phone / WhatsApp" }, value: siteConfig.phone },
            { icon: "✉", label: { fr: "Email", en: "Email" }, value: siteConfig.email },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--gold-border)] text-base text-gold">
                {item.icon}
              </div>
              <div>
                <div className="mb-1 text-[10px] uppercase tracking-[2px] text-gold">
                  {t(item.label)}
                </div>
                <div className="text-sm text-white">{item.value}</div>
              </div>
            </div>
          ))}

          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-navy transition hover:-translate-y-0.5 hover:bg-gold-light"
          >
            {t({ fr: "WhatsApp Direct →", en: "Direct WhatsApp →" })}
          </a>
        </div>

        {/* Right: form */}
        <div className="border border-[var(--gold-border)] bg-navy-light p-7 sm:p-12">
          <div className="mb-1.5 font-display text-xl font-bold">
            {t({ fr: "Formulaire de Contact", en: "Contact Form" })}
          </div>
          <div className="mb-7 text-[13px] text-muted">
            {t({ fr: "Nous vous répondons sous 24h ouvrées.", en: "We respond within 24 business hours." })}
          </div>

          <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Honeypot — hidden from real users */}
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

            <Field id="nom" label={t({ fr: "Nom *", en: "Last Name *" })}>
              <input id="nom" type="text" required value={form.nom} onChange={update("nom")} placeholder={t({ fr: "Votre nom", en: "Your last name" })} className={inputClass} />
            </Field>
            <Field id="prenom" label={t({ fr: "Prénom *", en: "First Name *" })}>
              <input id="prenom" type="text" required value={form.prenom} onChange={update("prenom")} placeholder={t({ fr: "Votre prénom", en: "Your first name" })} className={inputClass} />
            </Field>
            <Field id="telephone" label={t({ fr: "Numéro de Téléphone *", en: "Phone Number *" })} full>
              <input id="telephone" type="tel" required value={form.telephone} onChange={update("telephone")} placeholder="+971 / +33 / +212..." className={inputClass} />
            </Field>
            <Field id="email" label={t({ fr: "Adresse Email *", en: "Email Address *" })} full>
              <input id="email" type="email" required value={form.email} onChange={update("email")} placeholder={t({ fr: "votre@email.com", en: "your@email.com" })} className={inputClass} />
            </Field>
            <Field id="societe" label={t({ fr: "Société", en: "Company" })} full>
              <input id="societe" type="text" value={form.societe} onChange={update("societe")} placeholder={t({ fr: "Nom de votre société", en: "Your company name" })} className={inputClass} />
            </Field>
            <Field id="objet" label={t({ fr: "Objet de la Demande", en: "Subject" })} full>
              <select id="objet" value={form.objet} onChange={update("objet")} className={`${inputClass} select-reset cursor-pointer`}>
                {objetOptions.map((o) => (
                  <option key={o.value} value={o.value} className="bg-navy-mid text-white">
                    {t(o)}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="message" label={t({ fr: "Message", en: "Message" })} full>
              <textarea id="message" value={form.message} onChange={update("message")} placeholder={t({ fr: "Décrivez votre projet...", en: "Describe your project..." })} className={`${inputClass} min-h-[120px] resize-y`} />
            </Field>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-2 w-full cursor-pointer border-none bg-gold px-4 py-4 text-xs font-bold uppercase tracking-[2px] text-navy transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
            >
              {status === "submitting"
                ? t({ fr: "Envoi en cours...", en: "Sending..." })
                : t({ fr: "Envoyer ma demande →", en: "Send my request →" })}
            </button>

            {status === "success" && (
              <div className="flex items-center gap-2.5 border border-gold bg-gold/10 px-5 py-4 text-[13px] text-gold sm:col-span-2">
                <span>✓</span>
                <span>{t({ fr: "Message envoyé ! Nous vous répondrons dans les 24h.", en: "Message sent! We will reply within 24 hours." })}</span>
              </div>
            )}
            {status === "error" && (
              <div className="flex items-center gap-2.5 border border-red-500/50 bg-red-500/10 px-5 py-4 text-[13px] text-red-300 sm:col-span-2">
                <span>!</span>
                <span>
                  {lang === "fr"
                    ? "Une erreur est survenue. Vérifiez les champs obligatoires ou réessayez."
                    : "Something went wrong. Please check the required fields or try again."}
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
