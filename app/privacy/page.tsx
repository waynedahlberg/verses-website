import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

const h2 = "mt-9 mb-2 text-[1.15rem] font-semibold tracking-tight";
const p = "mb-4";
const link = "text-link underline underline-offset-2";

export default function Privacy() {
  return (
    <main className="mx-auto w-full max-w-[38rem] px-6 pt-16 pb-20">
      <Link href="/" className={`mb-8 inline-block ${link}`}>
        Back
      </Link>
      <h1 className="mb-1 text-[2rem] leading-tight font-semibold tracking-tight">
        Verses Privacy Policy
      </h1>
      <p className="mb-8 text-quiet">Effective November 28, 2026</p>

      <p className="mb-4 rounded-2xl bg-primary px-6 py-5 font-semibold text-primary-foreground">
        Verses does not collect, store, or share any personal information about you. It has no
        accounts, no ads, and no tracking. Feedback is optional and anonymous.
      </p>

      <h2 className={h2}>What stays on your device</h2>
      <p className={p}>
        Your favorites, reading progress and goals, bookmarks, recent searches, and settings are
        saved on your device so the app can work. They never leave it, and the developer cannot see
        them. If you back up your device, they may be included in that backup, which Apple manages
        under its own terms. Deleting the app deletes this data.
      </p>

      <h2 className={h2}>What Verses connects to</h2>
      <p className={p}>
        The scripture text is built into the app. Verses uses the internet only when you choose to
        download Scripture Audio or send feedback. Audio files come from a server hosted by
        Cloudflare. As with any website or download, the server receives your device’s IP address
        and the name of the file you asked for, so it can send it to you. The developer does not
        receive or keep this information. Cloudflare’s privacy policy describes how it handles such
        requests.
      </p>

      <h2 className={h2}>Feedback</h2>
      <p className={p}>
        In Settings, you can choose to send feedback to the developer. Nothing is sent until you tap
        Submit. Each message includes the type of feedback you chose, what you wrote, and the app
        version, build, and iOS version. It does not include your name, email address, device
        identifiers, location, or anything else about you or your device.
      </p>
      <p className={p}>
        The message goes to a server hosted by Cloudflare, which delivers it to the developer as an
        email. As with any request over the internet, Cloudflare receives your device’s IP address.
        It is used only to limit repeated submissions, is not stored by Verses, and is not included
        in the email the developer receives. The email is kept in the developer’s inbox for as long
        as it is useful, and is not shared. Email is not end-to-end encrypted, so please do not
        include personal or sensitive information in your message.
      </p>
      <p className={p}>Because feedback is anonymous, the developer cannot reply to it.</p>

      <h2 className={h2}>What Verses does not do</h2>
      <ul className="mb-4 list-disc space-y-1.5 pl-5">
        <li>It has no accounts or sign-in.</li>
        <li>It has no analytics, crash reporting, or advertising.</li>
        <li>It uses no third-party tracking tools.</li>
        <li>It does not use your contacts, photos, location, microphone, or camera.</li>
        <li>It does not sell or share your data. There is none to share.</li>
      </ul>

      <h2 className={h2}>Links</h2>
      <p className={p}>
        Some links in Verses, including this policy and the credits in Acknowledgements, open in
        your browser. Those sites are separate from Verses and have their own policies.
      </p>

      <h2 className={h2}>Apple</h2>
      <p className={p}>
        If you have chosen to share analytics with app developers in your device settings, Apple may
        give the developer anonymous, combined reports about app usage and crashes. Verses does not
        control this and cannot identify you from it.
      </p>

      <h2 className={h2}>Children</h2>
      <p className={p}>
        Verses collects nothing from anyone, including children. It is not directed at children
        under 13.
      </p>

      <h2 className={h2}>Changes</h2>
      <p className={p}>
        If this policy changes, the new version will be posted here with a new effective date.
      </p>

      <h2 className={h2}>Contact</h2>
      <p className={p}>
        Questions about this policy: {" "}
        <a href="https://readverses.app/contact" className={link}>
          https://readverses.app/contact
        </a>
      </p>
      <p className={p}>
        Your message is sent to the developer by email through Resend. If you add an email address,
        it is used only to reply to you. Nothing is shared or used for anything else. Email is not
        end-to-end encrypted, so please leave out anything sensitive. Without an email address, the
        developer can&apos;t reply.
      </p>

      <hr className="mt-10 mb-6 border-rule" />
      <p className="text-[0.95rem] text-quiet">
        Verses is an independent app. It isn’t affiliated with, endorsed by, or sponsored by The
        Church of Jesus Christ of Latter-day Saints.
      </p>
    </main>
  );
}
