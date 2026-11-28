import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildContactEmail,
  escapeHtml,
  normalizeFromAddress,
  parseContactPayload,
} from "./contact";

const validBody = {
  type: "Report an Issue",
  name: "Ada Lovelace",
  email: "",
  message: "Hello from Verses.",
  botField: "",
};

describe("parseContactPayload", () => {
  it("accepts a submission without an email", () => {
    expect(parseContactPayload(validBody)).toEqual({
      ok: true,
      ignored: false,
      data: validBody,
    });
  });

  it("accepts and normalizes an optional email", () => {
    const result = parseContactPayload({
      ...validBody,
      email: " Ada@Example.com ",
    });
    expect(result).toEqual({
      ok: true,
      ignored: false,
      data: { ...validBody, email: "ada@example.com" },
    });
  });

  it("ignores honeypot submissions", () => {
    expect(
      parseContactPayload({ ...validBody, botField: "http://spam.test" }),
    ).toEqual({ ok: true, ignored: true });
  });

  it("rejects missing name, empty message, and invalid email", () => {
    expect(parseContactPayload({ ...validBody, name: "  " }).ok).toBe(false);
    expect(parseContactPayload({ ...validBody, message: "" }).ok).toBe(false);
    expect(parseContactPayload({ ...validBody, email: "not-an-email" }).ok).toBe(
      false,
    );
    expect(parseContactPayload(null).ok).toBe(false);
  });
});

describe("buildContactEmail", () => {
  it("omits reply-to when no email is provided", () => {
    const email = buildContactEmail(
      {
        type: "General Feedback",
        name: "Ada",
        email: "",
        message: "Loved the reader.",
        botField: "",
      },
      { to: "inbox@internal.test", from: "Verses <noreply@example.test>" },
    );

    expect(email.to).toBe("inbox@internal.test");
    expect(email.replyTo).toBeUndefined();
    expect(email.text).toContain("Email: (not provided)");
    expect(email.html).not.toContain("inbox@internal.test");
  });

  it("sets reply-to when an email is provided", () => {
    const email = buildContactEmail(
      {
        type: "Request a Feature",
        name: "Ada",
        email: "ada@example.com",
        message: "Night mode please.",
        botField: "",
      },
      { to: "inbox@internal.test", from: "Verses <noreply@example.test>" },
    );

    expect(email.replyTo).toBe("ada@example.com");
    expect(email.text).toContain("Email: ada@example.com");
  });
});

describe("normalizeFromAddress", () => {
  it("always returns a Resend-valid from address", () => {
    expect(normalizeFromAddress(undefined)).toBe("Verses <hello@readverses.app>");
    expect(normalizeFromAddress('"Verses <hello@readverses.app>"')).toBe(
      "Verses <hello@readverses.app>",
    );
    expect(normalizeFromAddress("Verses hello@readverses.app")).toBe(
      "Verses <hello@readverses.app>",
    );
    expect(normalizeFromAddress("not-an-email")).toBe(
      "Verses <hello@readverses.app>",
    );
  });
});

describe("escapeHtml", () => {
  it("escapes markup in user content", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );
  });
});

describe("recipient privacy", () => {
  it("does not ship the destination address in client or page source", () => {
    const root = join(dirname(fileURLToPath(import.meta.url)), "..");
    const clientFiles = [
      "components/contact38.tsx",
      "app/contact/page.tsx",
      "app/page.tsx",
    ];

    for (const relative of clientFiles) {
      const source = readFileSync(join(root, relative), "utf8");
      expect(source).not.toMatch(/waynedahlberg@gmail\.com/i);
    }
  });
});
