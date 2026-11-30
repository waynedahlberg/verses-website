import type { Metadata } from "next";
import { Contact38 } from "@/components/contact38";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main>
      <Contact38
        heading="Get in touch"
        description="Report an issue, request a feature, or give feedback."
        typeLegend="What is this about?"
        partnerTypes={[
          "Report an Issue",
          "Request a Feature",
          "General Feedback",
        ]}
        submitLabel="Send message"
        submittingLabel="Sending…"
        successHeading="Thanks, we've got it."
        successText="If you included your email address, we will reply as soon as we can."
        privacyNote="Any address you add is used only to reply, and never shared."
      />
    </main>
  );
}
