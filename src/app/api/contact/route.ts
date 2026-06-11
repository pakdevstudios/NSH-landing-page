import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { sendLeadEmail } from "@/lib/email";

export const runtime = "nodejs";

const objetLabels: Record<string, string> = {
  creation: "Création de société à Dubaï",
  conseil: "Conseil & Management",
  projet: "Gestion de projets",
  commercial: "Développement commercial",
  investissement: "Investissements & Holdings",
  autre: "Autre",
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "validation_error", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot triggered — silently accept to avoid tipping off bots.
  if (data.company_website) {
    return NextResponse.json({ ok: true });
  }

  try {
    await sendLeadEmail({
      subject: "Nouveau message — Formulaire de contact",
      replyTo: data.email,
      intro: "Un nouveau message a été envoyé depuis le formulaire de contact du site NSH Group.",
      rows: [
        { label: "Nom", value: data.nom },
        { label: "Prénom", value: data.prenom },
        { label: "Téléphone", value: data.telephone },
        { label: "Email", value: data.email },
        { label: "Société", value: data.societe ?? "" },
        {
          label: "Objet",
          value: data.objet ? objetLabels[data.objet] ?? data.objet : "",
        },
        { label: "Message", value: data.message ?? "" },
      ],
    });
  } catch (err) {
    console.error("Contact email failed:", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
