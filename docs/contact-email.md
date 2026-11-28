# Contact form and email pipeline

Public page: `/contact` (`https://www.readverses.app/contact`).

The visitor never sees the inbox address. The browser posts JSON to our API. The API sends mail through Resend. The destination lives only in environment variables.

## Flow

```
Browser  →  POST /api/contact  →  Resend  →  CONTACT_TO_EMAIL inbox
                │
                ├─ from:      Verses <hello@readverses.app>
                ├─ to:        CONTACT_TO_EMAIL  (env only)
                └─ replyTo:   visitor email, if they filled it in
```

1. `app/contact/page.tsx` renders `Contact38`.
2. The client form (`components/contact38.tsx`) `POST`s `/api/contact`.
3. `app/api/contact/route.ts` validates, then `resend.emails.send()`.
4. Shared parsing/normalization is in `lib/contact.ts`.
5. Resend delivers from the verified domain `readverses.app`.

## Form (what the user sees)

| Field | Required | Notes |
|---|---|---|
| Topic | yes | Report an Issue, Request a Feature, General Feedback |
| Full name | yes | |
| Email | no | Labeled “(recommended)”. Used only as `replyTo` so you can hit Reply. |
| Message | yes | |
| Honeypot `botField` | hidden | If filled, we return success and do not send. |

The recipient address is not in the page, the JS bundle, or the API response.

## Env vars

`.env.local` is for your laptop. Git ignores `.env*`. Vercel does **not** read that file. The same names must be set on the Vercel project (Production / Preview / Development) or production sends fail.

| Name | Purpose | Production value |
|---|---|---|
| `RESEND_API_KEY` | Auth for Resend. Dashboard key is named `verses-contact-form`. | Secret on Vercel |
| `CONTACT_TO_EMAIL` | Where messages land (your inbox). Never `NEXT_PUBLIC_`. | Secret on Vercel |
| `CONTACT_FROM_EMAIL` | Sending identity. Must be on `readverses.app`. | `hello@readverses.app` |

Use a **plain** from address in Vercel (`hello@readverses.app`). No quotes. Avoid `Name <email>` in the dashboard — the `<...>` part often gets stripped and Resend returns `Invalid from field`. The app normalizes whatever is there into `Verses <hello@readverses.app>`.

`hello@readverses.app` does **not** need a mailbox. It is a send-only from-address on a verified domain. Replies go to the visitor via `replyTo`, not to `hello@`.

## Services

**Resend** (`https://resend.com`)

- Domain `readverses.app` is verified (Cloudflare DNS, region US East). Status must stay Verified.
- Until a domain is verified, Resend only allows `onboarding@resend.dev` and only to the account email.
- Sends are tagged `form=verses-contact-form` for the Resend logs.
- After changing env vars, **redeploy**. Existing deployments keep the old env.

**Vercel**

- Project: `wayne-dahlbergs-projects/verses-website`
- Production host: `https://www.readverses.app`
- Server logs: Vercel → project → Logs. Look for `POST /api/contact`.
  - `Contact form is missing CONTACT_TO_EMAIL or RESEND_API_KEY.` → env not set on that deployment.
  - `Invalid from field` → `CONTACT_FROM_EMAIL` format.
  - Domain not verified → Resend DNS.

## Local vs production

| | Local | Production |
|---|---|---|
| Env file | `.env.local` | Vercel Environment Variables |
| Dev server | `npm run dev` (restart after env edits) | Redeploy after env edits |
| Test | `curl` `http://localhost:3000/api/contact` | `curl` `https://www.readverses.app/api/contact` |

## What is not in this pipeline

FormSubmit, `mailto:`, and any client-side destination URL were tried and dropped. They either expose the inbox or fail from a server route.

## Quick debug

1. Submit the form. If you see “Something went wrong”, the API returned non-2xx. The UI always uses that generic copy.
2. Check Vercel function logs for the Resend error.
3. Confirm the three env vars exist for **Production** and that you redeployed after adding them.
4. Confirm Resend → Domains → `readverses.app` is still Verified.
5. Confirm the Resend API key is still valid (`verses-contact-form`).
