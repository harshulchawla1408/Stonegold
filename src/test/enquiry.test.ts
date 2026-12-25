import { describe, expect, it } from "vitest";
import { isValidEmail, isValidIndianMobile } from "@/components/forms/enquiryForm";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import {
  resetLastTrackedPageForTests,
  resolvePageType,
  sanitizeLocation,
  sanitizePath,
  trackPageView,
} from "@/lib/analytics";
import { productEnquiryMessage, whatsappLink } from "@/lib/enquiry";
import { absoluteUrl, organizationJsonLd, productJsonLd, websiteJsonLd } from "@/lib/seo";

describe("site contact, SEO, analytics, and WhatsApp lead links", () => {
  it("stores the verified SG Stonegold contact details", () => {
    expect(siteConfig.name).toBe("SG Stonegold");
    expect(siteConfig.alternateName).toBe("Stonegold Electricals");
    expect(siteConfig.url).toBe("https://stonegold.in");
    expect(siteConfig.contact.phone).toBe("+91 72720 89000");
    expect(siteConfig.contact.phoneHref).toBe("tel:+917272089000");
    expect(siteConfig.contact.email).toBe("stonegold9000@gmail.com");
    expect(siteConfig.contact.emailHref).toBe("mailto:stonegold9000@gmail.com");
    expect(siteConfig.contact.address).toBe("Nabha, Punjab, India");
    expect(siteConfig.contact.whatsapp).toBe("917272089000");
  });

  it("routes all WhatsApp lead messages to 917272089000", () => {
    const general = whatsappLink("Hello SG Stonegold, I would like to make an enquiry.");
    const product = whatsappLink(productEnquiryMessage("FR Multistrand Wire"));

    expect(general).toMatch(/^https:\/\/wa\.me\/917272089000\?text=/);
    expect(product).toMatch(/^https:\/\/wa\.me\/917272089000\?text=/);
    expect(general).not.toContain("7814272742");
    expect(product).not.toContain("7814272742");
  });

  it("builds canonical URLs and valid Organization, WebSite, and Product schema", () => {
    expect(absoluteUrl("/")).toBe("https://stonegold.in/");
    expect(absoluteUrl("/products/fr-multistrand-wire")).toBe(
      "https://stonegold.in/products/fr-multistrand-wire",
    );

    const org = organizationJsonLd();
    expect(org["name"]).toBe("SG Stonegold");
    expect(org["alternateName"]).toBe("Stonegold Electricals");
    expect(org["url"]).toBe("https://stonegold.in/");
    expect(org["telephone"]).toBe("+91 72720 89000");
    expect(org["email"]).toBe("stonegold9000@gmail.com");

    const web = websiteJsonLd();
    expect(web["name"]).toBe("SG Stonegold");
    expect(web["alternateName"]).toBe("Stonegold Electricals");
    expect(web["url"]).toBe("https://stonegold.in/");

    const frWire = products[0];
    if (!frWire) throw new Error("Expected first product.");
    const schema = productJsonLd(frWire);
    expect(schema["@type"]).toBe("Product");
    expect(schema["offers"]).toBeUndefined();
    expect(schema["aggregateRating"]).toBeUndefined();
  });

  it("sanitizes analytics URLs and prevents duplicate consecutive page_view events", () => {
    expect(sanitizePath("/contact?product=fr-multistrand-wire&email=test@x.com")).toBe("/contact");
    expect(sanitizeLocation("/products/glanz-flood-light-50w?utm_source=ig")).toBe(
      "https://stonegold.in/products/glanz-flood-light-50w",
    );
    expect(resolvePageType("/products/glanz-flood-light-50w")).toBe("product");

    window.dataLayer = [];
    resetLastTrackedPageForTests();
    trackPageView("/about", "About SG Stonegold");
    trackPageView("/about", "About SG Stonegold");
    expect(
      window.dataLayer.filter(
        (e) => typeof e === "object" && e !== null && "event" in e && e.event === "page_view",
      ),
    ).toHaveLength(1);
  });

  it("validates Indian mobile numbers and email addresses accurately", () => {
    expect(isValidIndianMobile("7272089000")).toBe(true);
    expect(isValidIndianMobile("+91 72720 89000")).toBe(true);
    expect(isValidIndianMobile("1234567890")).toBe(false);
    expect(isValidIndianMobile("98765")).toBe(false);
    expect(isValidEmail("stonegold9000@gmail.com")).toBe(true);
    expect(isValidEmail("invalid-email")).toBe(false);
  });
});
