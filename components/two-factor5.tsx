"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderIcon } from "lucide-react";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "cn";

import { QRCode } from "@/components/kibo-ui/qr-code";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface Button {
  text: string;
  url: string;
  icon?: React.ReactNode;
}
interface Logo {
  src: string;
  alt: string;
  srcDark?: string;
  className?: string;
}

interface TwoFactorFormProps {
  logo?: Logo & { url?: string };
  heading: string;
  description: string;
  button: Button;
  resendLink?: Button;
  successMessage: string;
  submittingLabel: string;
  className?: string;
}

interface TwoFactor5Props extends TwoFactorFormProps {
  qrData: string;
  qrCaption?: string;
  onSubmit?: (data: OtpFormData) => Promise<void>;
}
type Props = Partial<TwoFactor5Props>;

const defaultProps: TwoFactor5Props = {
  heading: "Two-factor authentication",
  description:
    "Enter the 6-digit code from your authenticator app to continue into the workspace.",
  button: {
    text: "Continue",
    url: "#",
  },
  successMessage: "You're in. This device is verified.",
  submittingLabel: "Verifying…",
  qrCaption: "Scan this code",
  qrData:
    "otpauth://totp/Northlane:maya@northlane.app?secret=JBSWY3DPEHPK3PXP&issuer=Northlane",
};

const otpSchema = z.object({
  code: z.string().min(6, "Enter the 6-digit code"),
});

type OtpFormData = z.infer<typeof otpSchema>;

const TwoFactor5 = (props: Props) => {
  const {
    logo,
    heading,
    description,
    button,
    resendLink,
    qrData,
    qrCaption,
    successMessage,
    submittingLabel,
    className,
    onSubmit,
  } = {
    ...defaultProps,
    ...props,
  };

  const codeId = useId();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [resent, setResent] = useState(false);

  const form = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: { code: "" },
  });

  const handleFormSubmit = async (data: OtpFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        console.log("Two-factor submitted:", data);
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
      setIsSubmitted(true);
      form.reset();
    } catch {
      form.setError("root", {
        message: "Something went wrong. Please try again.",
      });
    }
  };

  const handleResend = () => {
    if (resent) return;
    setTimeout(() => setResent(true), 600);
  };

  return (
    <section
      className={cn(
        "h-svh max-h-[1200px] min-h-[600px] w-full bg-muted",
        className,
      )}
    >
      <div className="h-full overflow-y-auto">
        <div className="flex min-h-full items-center justify-center px-6 py-8">
          <div className="grid w-full max-w-3xl gap-6 rounded-xl border bg-background p-6 shadow-xs md:grid-cols-2 md:gap-8 md:p-8">
            <div className="flex flex-col items-center justify-center gap-4">
              {logo && (
                <a href={logo.url ?? "#"} className="md:hidden">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-7 dark:invert"
                  />
                </a>
              )}
              <div
                role="img"
                aria-label={qrCaption}
                className="flex aspect-square w-full max-w-40 items-center justify-center rounded-lg border bg-background p-3 sm:max-w-56 sm:p-4"
              >
                <QRCode className="size-full" data={qrData} />
              </div>
              <p className="text-center text-sm text-muted-foreground">{qrCaption}</p>
            </div>
            <div className="flex flex-col justify-center gap-5">
              {logo && (
                <a href={logo.url ?? "#"} className="hidden md:block">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-7 dark:invert"
                  />
                </a>
              )}
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
              {isSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg bg-muted px-4 py-3 text-sm font-medium"
                >
                  {successMessage}
                </div>
              ) : (
                <form
                  onSubmit={form.handleSubmit(handleFormSubmit)}
                  className="flex flex-col gap-5"
                >
                  <Controller
                    control={form.control}
                    name="code"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={codeId} className="sr-only">
                          Verification code
                        </FieldLabel>
                        <div className="flex justify-center md:justify-start">
                          <InputOTP
                            maxLength={6}
                            {...field}
                            id={codeId}
                            aria-invalid={fieldState.invalid}
                          >
                            <InputOTPGroup>
                              <InputOTPSlot
                                className="bg-background"
                                index={0}
                              />
                              <InputOTPSlot
                                className="bg-background"
                                index={1}
                              />
                              <InputOTPSlot
                                className="bg-background"
                                index={2}
                              />
                            </InputOTPGroup>
                            <InputOTPSeparator />
                            <InputOTPGroup>
                              <InputOTPSlot
                                className="bg-background"
                                index={3}
                              />
                              <InputOTPSlot
                                className="bg-background"
                                index={4}
                              />
                              <InputOTPSlot
                                className="bg-background"
                                index={5}
                              />
                            </InputOTPGroup>
                          </InputOTP>
                        </div>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  {form.formState.errors.root && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.root.message}
                    </p>
                  )}
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? (
                      <LoaderIcon className="size-4 animate-spin" aria-hidden />
                    ) : null}
                    {form.formState.isSubmitting
                      ? submittingLabel
                      : button.text}
                  </Button>
                </form>
              )}
              {resendLink && (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  {resent ? "Code sent" : resendLink.text}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { TwoFactor5 };
