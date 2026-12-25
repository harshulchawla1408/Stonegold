import { Check, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { SubmissionState } from "./enquiryForm";

export function SubmissionResult({
  state,
  fallbackWhatsapp,
  fallbackMailto,
}: {
  state: SubmissionState;
  fallbackWhatsapp: string;
  fallbackMailto: string;
}) {
  const [copied, setCopied] = useState(false);

  if (state.status === "idle" || state.status === "submitting") return null;

  if (state.status === "submitted") {
    return (
      <div
        role="status"
        className="border border-green-plus/50 bg-green-plus/10 p-5 text-sm text-foreground"
      >
        <p className="flex items-center gap-2 font-bold">
          <Check className="size-4 text-green-plus" />
          Enquiry submitted
        </p>
        <p className="mt-1.5 text-muted-foreground">
          Thank you. Your enquiry has been delivered to our team ({siteConfig.contact.email}).
        </p>
      </div>
    );
  }

  if (state.status === "ready_direct") {
    return (
      <div role="status" className="border border-primary/40 bg-offwhite p-5 text-sm">
        <p className="font-bold text-foreground">Enquiry validated — send via WhatsApp or Email</p>
        <p className="mt-1.5 leading-relaxed text-muted-foreground">
          This static website routes validated enquiries directly through Stonegold's verified
          WhatsApp ({siteConfig.contact.phone}) or your email client to{" "}
          <span className="font-medium text-foreground">{siteConfig.contact.email}</span> so no
          request is lost.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Button asChild variant="brand" size="sm">
            <a href={state.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle /> Send on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" size="sm" className="rounded-none">
            <a href={state.mailtoHref}>
              <Mail /> Open Email App
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-none"
            onClick={() => {
              void navigator.clipboard?.writeText(state.summary).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
              });
            }}
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy Details"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div role="alert" className="border border-destructive/50 bg-destructive/10 p-5 text-sm">
      <p className="font-bold text-destructive">{state.message}</p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <Button asChild variant="brand" size="sm">
          <a href={fallbackWhatsapp} target="_blank" rel="noreferrer">
            <MessageCircle /> WhatsApp {siteConfig.contact.phone}
          </a>
        </Button>
        <Button asChild variant="outline" size="sm" className="rounded-none">
          <a href={fallbackMailto}>
            <Send /> Email {siteConfig.contact.email}
          </a>
        </Button>
      </div>
    </div>
  );
}
