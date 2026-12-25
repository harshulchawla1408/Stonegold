import { siteConfig } from "@/config/site";

/** WhatsApp link with a pre-filled message routed to the verified Stonegold WhatsApp number. */
export function whatsappLink(message: string): string {
  const digits = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Direct mailto link with subject and body pre-filled for stonegold9000@gmail.com. */
export function mailtoEnquiryLink(subject: string, body: string): string {
  return `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const productEnquiryMessage = (title: string) =>
  `Hello ${siteConfig.name}, I would like to enquire about the ${title}.`;
