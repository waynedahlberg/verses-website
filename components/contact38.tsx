"use client";

import { Check } from "lucide-react";
import { type FormEvent, useState } from "react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = Partial<Contact38Props>;

interface Contact38Props {
  heading: string;
  description: string;
  image: string;
  imageCaption: string;
  typeLegend: string;
  partnerTypes: string[];
  submitLabel: string;
  submittingLabel: string;
  successHeading: string;
  successText: string;
  privacyNote: string;
  className?: string;
}

const defaultProps: Contact38Props = {
  heading: "Partner with us",
  description:
    "Agencies, resellers and technology partners. Tell us a little about your team and we'll set up a first conversation.",
  image:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/about-company/6.jpg",
  imageCaption: "Our partnerships team.",
  typeLegend: "Type of partnership",
  partnerTypes: ["Agency", "Reseller", "Technology", "Referral"],
  submitLabel: "Send to partnerships",
  submittingLabel: "Sending…",
  successHeading: "Thanks, we've got it.",
  successText:
    "Someone from the partnerships team will email you within two working days to set up a call.",
  privacyNote: "",
};

const Contact38 = (props: Props) => {
  const {
    heading,
    description,
    image,
    imageCaption,
    typeLegend,
    partnerTypes,
    submitLabel,
    submittingLabel,
    successHeading,
    successText,
    privacyNote,
    className,
  } = {
    ...defaultProps,
    ...props,
  };
  const [type, setType] = useState(partnerTypes[0] ?? "");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = event.currentTarget;
    const fields = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name: fields.get("name"),
          email: fields.get("email"),
          message: fields.get("message"),
          botField: fields.get("botField"),
        }),
      });

      if (!response.ok) {
        setError("Something went wrong. Please try again.");
        return;
      }

      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={cn("py-24 md:py-32", className)}>
      <div className="container mx-auto">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <figure className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl bg-muted">
              <img
                src={image}
                alt=""
                className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              {imageCaption}
            </figcaption>
          </figure>

          <div className="order-1 flex flex-col justify-center lg:order-2">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {heading}
            </h2>
            <p className="mt-4 max-w-md text-base text-pretty text-muted-foreground md:text-lg">
              {description}
            </p>

            {sent ? (
              <div className="mt-12 border-t pt-10" role="status">
                <Check className="size-6" />
                <p className="mt-5 text-2xl font-semibold tracking-tight">
                  {successHeading}
                </p>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  {successText}
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative mt-10 grid gap-6">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact38-bot">Leave blank</label>
                  <input
                    id="contact38-bot"
                    name="botField"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <fieldset>
                  <legend className="text-sm font-medium">{typeLegend}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {partnerTypes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={type === option}
                        onClick={() => setType(option)}
                        className="h-10 rounded-md border px-4 text-sm font-medium transition-colors hover:bg-muted aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-2">
                  <Label htmlFor="contact38-name">Full name</Label>
                  <Input
                    id="contact38-name"
                    name="name"
                    required
                    autoComplete="name"
                    disabled={submitting}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact38-email">
                    Email{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="contact38-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    disabled={submitting}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact38-message">Message</Label>
                  <Textarea
                    id="contact38-message"
                    name="message"
                    rows={4}
                    required
                    disabled={submitting}
                  />
                </div>
                {privacyNote ? (
                  <p className="text-xs leading-snug text-muted-foreground">
                    {privacyNote}
                  </p>
                ) : null}
                {error ? (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                ) : null}
                <Button
                  type="submit"
                  size="lg"
                  className="justify-self-start"
                  disabled={submitting}
                >
                  {submitting ? submittingLabel : submitLabel}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Contact38 };
