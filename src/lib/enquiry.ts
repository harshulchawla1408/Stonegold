import { siteConfig } from "@/config/site";

/** WhatsApp link with a pre-filled message. Without a configured number the visitor picks the chat. */
export function whatsappLink(message: string): string {
  const digits = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const productEnquiryMessage = (title: string) => `Hello Stonegold Electricals, I would like to enquire about the ${title}.`;
