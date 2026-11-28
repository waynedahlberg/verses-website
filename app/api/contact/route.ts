import { Resend } from "resend";
import {
  buildContactEmail,
  getContactDestination,
  parseContactPayload,
} from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseContactPayload(body);

  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  if (parsed.ignored) {
    return Response.json({ ok: true });
  }

  const destination = getContactDestination();
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!destination || !apiKey) {
    console.error("Contact form is missing CONTACT_TO_EMAIL or RESEND_API_KEY.");
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  const email = buildContactEmail(parsed.data, destination);
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: email.from,
    to: email.to,
    replyTo: email.replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
    tags: [{ name: "form", value: "verses-contact-form" }],
  });

  if (error) {
    console.error("Resend rejected the contact email:", error);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
