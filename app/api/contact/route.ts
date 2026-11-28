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

  if (!destination) {
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  const email = buildContactEmail(parsed.data, destination);
  const sent = await sendContactEmail(email);

  if (!sent) {
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}

async function sendContactEmail(email: ReturnType<typeof buildContactEmail>) {
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (apiKey) {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: email.from,
      to: email.to,
      replyTo: email.replyTo,
      subject: email.subject,
      text: email.text,
      html: email.html,
    });
    return !error;
  }

  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(email.to)}`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: email.subject,
        email: email.replyTo,
        _subject: email.subject,
        message: email.text,
      }),
    },
  );

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as { success?: string | boolean };
  return Boolean(result.success);
}
