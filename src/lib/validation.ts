import { z } from "zod";

/**
 * Shared validation schemas for the two dynamic forms.
 * Imported by both the client components and the API routes so the
 * rules stay in sync between browser and server.
 */

const name = z.string().trim().min(1).max(80);
const phone = z
  .string()
  .trim()
  .min(6)
  .max(30)
  .regex(/^[+0-9 ().-]+$/, "invalid phone");
const email = z.string().trim().email().max(120);

export const contactSchema = z.object({
  nom: name,
  prenom: name,
  telephone: phone,
  email,
  societe: z.string().trim().max(120).optional().or(z.literal("")),
  objet: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(3000).optional().or(z.literal("")),
  // Honeypot — must stay empty. Bots tend to fill every field.
  company_website: z.string().max(0).optional().or(z.literal("")),
});

export const appointmentSchema = z.object({
  nom: name,
  prenom: name,
  telephone: phone,
  email,
  company_website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type AppointmentInput = z.infer<typeof appointmentSchema>;
