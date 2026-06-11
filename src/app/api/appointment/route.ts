import { NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/validation";
import { sendLeadEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "validation_error", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const data = parsed.data;

  if (data.company_website) {
    return NextResponse.json({ ok: true });
  }

  try {
    await sendLeadEmail({
      subject: "Nouvelle demande de rendez-vous",
      replyTo: data.email,
      intro:
        "Une nouvelle demande de rendez-vous a été soumise depuis le site NSH Group. Merci de recontacter ce prospect sous 24h.",
      rows: [
        { label: "Nom", value: data.nom },
        { label: "Prénom", value: data.prenom },
        { label: "Téléphone", value: data.telephone },
        { label: "Email", value: data.email },
      ],
    });
  } catch (err) {
    console.error("Appointment email failed:", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
