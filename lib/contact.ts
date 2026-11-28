export type ContactPayload = {
  type: string;
  name: string;
  email: string;
  message: string;
  botField: string;
};

export type ParseResult =
  | { ok: true; ignored: true }
  | { ok: true; ignored: false; data: ContactPayload }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 8000;
const MAX_SHORT_FIELD = 200;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseContactPayload(body: unknown): ParseResult {
  if (body === null || typeof body !== "object") {
    return { ok: false, error: "Invalid request." };
  }

  const record = body as Record<string, unknown>;
  const botField = asString(record.botField);

  if (botField.length > 0) {
    return { ok: true, ignored: true };
  }

  const data: ContactPayload = {
    type: asString(record.type).slice(0, MAX_SHORT_FIELD),
    name: asString(record.name).slice(0, MAX_SHORT_FIELD),
    email: asString(record.email).slice(0, MAX_SHORT_FIELD).toLowerCase(),
    message: asString(record.message).slice(0, MAX_MESSAGE_LENGTH),
    botField: "",
  };

  if (!data.name) {
    return { ok: false, error: "Name is required." };
  }

  if (data.email && !EMAIL_PATTERN.test(data.email)) {
    return { ok: false, error: "Enter a valid email, or leave it blank." };
  }

  if (!data.message) {
    return { ok: false, error: "Message is required." };
  }

  return { ok: true, ignored: false, data };
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export type ContactEmail = {
  to: string;
  from: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
};

export function buildContactEmail(
  data: ContactPayload,
  options: { to: string; from: string },
): ContactEmail {
  const topic = data.type || "Message";
  const subject = `Verses contact: ${topic} from ${data.name}`;
  const text = [
    `Type: ${topic}`,
    `Name: ${data.name}`,
    data.email ? `Email: ${data.email}` : "Email: (not provided)",
    "",
    data.message,
  ].join("\n");

  const html = `
    <p><strong>Type:</strong> ${escapeHtml(topic)}</p>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${data.email ? escapeHtml(data.email) : "(not provided)"}</p>
    <p>${escapeHtml(data.message).replaceAll("\n", "<br />")}</p>
  `;

  return {
    to: options.to,
    from: options.from,
    ...(data.email ? { replyTo: data.email } : {}),
    subject,
    text,
    html,
  };
}

const FROM_ADDRESS = ["hello", "readverses.app"].join("@");

export function normalizeFromAddress(value: string | undefined): string {
  const fallback = `Verses <${FROM_ADDRESS}>`;
  if (!value) {
    return fallback;
  }

  const cleaned = value.trim().replaceAll(/^["']+|["']+$/g, "");
  const match = cleaned.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (!match) {
    return fallback;
  }

  const email = match[0];
  if (!email.toLowerCase().endsWith(`@${["readverses", "app"].join(".")}`)) {
    return fallback;
  }

  return `Verses <${email}>`;
}

export function getContactDestination(): { to: string; from: string } | null {
  const to = process.env.CONTACT_TO_EMAIL?.trim().replaceAll(/^["']+|["']+$/g, "");
  const from = normalizeFromAddress(process.env.CONTACT_FROM_EMAIL);

  if (!to) {
    return null;
  }

  return { to, from };
}
