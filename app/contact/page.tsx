import type { Metadata } from "next";
import { Contact38 } from "@/components/contact38";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main>
      <Contact38
        heading="Contact"
        description="Questions about Verses, privacy, or the scripture reader? Send a message and we will get back to you."
        image="https://res.cloudinary.com/dewmpixcd/image/upload/v1796029432/verses-website/books-contact_opt_tm6go2.webp"
        imageCaption="Verses is a scripture reader."
        typeLegend="What is this about?"
        partnerTypes={[
          "Report an Issue",
          "Request a Feature",
          "General Feedback",
        ]}
        submitLabel="Send message"
        submittingLabel="Sending…"
        successHeading="Thanks, we've got it."
        successText="If you included an email, we will reply as soon as we can."
        privacyNote="Sent by email. Any address you add is used only to reply, and never shared."
      />
    </main>
  );
}
