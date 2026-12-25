import { mailtoEnquiryLink, whatsappLink } from "@/lib/enquiry";

const INDIAN_MOBILE_RE = /^(?:\+?91|0)?[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidIndianMobile(value: string): boolean {
  const normalized = value.replace(/[\s()-]/g, "");
  return INDIAN_MOBILE_RE.test(normalized);
}

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function getFormEndpoint(): string {
  const endpoint = import.meta.env["VITE_FORM_ENDPOINT"];
  return typeof endpoint === "string" ? endpoint.trim() : "";
}

export type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "submitted"; mode: "endpoint" }
  | { status: "ready_direct"; whatsappHref: string; mailtoHref: string; summary: string }
  | { status: "error"; message: string };

export async function submitEnquiryPayload(
  subject: string,
  lines: string[],
  payload: Record<string, unknown>,
  honeypot: string,
): Promise<SubmissionState> {
  if (honeypot.trim() !== "") {
    return { status: "error", message: "Submission could not be processed. Please try again." };
  }

  const summary = lines.join("\n");
  const whatsappHref = whatsappLink(summary);
  const mailtoHref = mailtoEnquiryLink(subject, summary);
  const endpoint = getFormEndpoint();

  if (!endpoint) {
    return {
      status: "ready_direct",
      whatsappHref,
      mailtoHref,
      summary,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        subject,
        ...payload,
      }),
    });

    if (!response.ok) {
      return {
        status: "error",
        message:
          "The submission service returned an error. You can send your enquiry directly via WhatsApp or email below.",
      };
    }

    return { status: "submitted", mode: "endpoint" };
  } catch {
    return {
      status: "error",
      message:
        "Network error while sending your enquiry. Please use WhatsApp or email directly below.",
    };
  }
}
