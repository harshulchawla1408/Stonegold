import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { MotionConfig } from "motion/react";
import { z } from "zod";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import {
  isValidEmail,
  isValidIndianMobile,
  submitEnquiryPayload,
  type SubmissionState,
} from "@/components/forms/enquiryForm";
import { SubmissionResult } from "@/components/forms/SubmissionResult";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import {
  trackContactAction,
  trackFormStart,
  trackFormSubmitError,
  trackFormSubmitSuccess,
} from "@/lib/analytics";
import { mailtoEnquiryLink, whatsappLink } from "@/lib/enquiry";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const enquiryTypes = [
  "Product enquiry",
  "Price or quotation request",
  "Dealer partnership",
  "Technical information",
  "General enquiry",
] as const;

const contactSearchSchema = z.object({
  product: z.string().optional().catch(undefined),
  type: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/contact")({
  validateSearch: contactSearchSchema,
  head: () =>
    pageHead(
      "Contact SG Stonegold | Nabha, Punjab",
      "Contact SG Stonegold (Stonegold Electricals) in Nabha, Punjab, India. Call +91 72720 89000, email stonegold9000@gmail.com, or submit a product or quotation enquiry.",
      {
        path: "/contact",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
        ],
      },
    ),
  component: ContactPage,
});

function matchEnquiryType(value: string | undefined): string {
  if (!value) return enquiryTypes[0];
  const found = enquiryTypes.find((t) => t.toLowerCase() === value.toLowerCase());
  return found ?? enquiryTypes[0];
}

function matchProductInterest(value: string | undefined): string {
  if (!value) return "General / Full Range";
  const found = products.find(
    (p) => p.slug === value || p.title.toLowerCase() === value.toLowerCase(),
  );
  return found ? found.title : "General / Full Range";
}

function ContactPage() {
  const search = Route.useSearch();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [enquiryType, setEnquiryType] = useState(() => matchEnquiryType(search.type));
  const [productInterest, setProductInterest] = useState(() =>
    matchProductInterest(search.product),
  );
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });
  const formStarted = useRef(false);

  const noteFormStart = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    trackContactFormStart();
  };

  const trackContactFormStart = () => {
    const matched = products.find((p) => p.title === productInterest);
    trackFormStart("contact_enquiry", matched?.slug);
  };

  const buildSummaryLines = () => [
    `${siteConfig.name} — Website Enquiry`,
    `Name: ${name.trim()}`,
    `Mobile: ${mobile.trim()}`,
    `Email: ${email.trim()}`,
    ...(city.trim() ? [`City: ${city.trim()}`] : []),
    `Enquiry Type: ${enquiryType}`,
    `Product Interest: ${productInterest}`,
    ...(quantity.trim() ? [`Quantity / Project Requirement: ${quantity.trim()}`] : []),
    `Message: ${message.trim()}`,
  ];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors["name"] = "Please enter your full name.";
    if (!isValidIndianMobile(mobile)) {
      nextErrors["mobile"] = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!isValidEmail(email)) nextErrors["email"] = "Enter a valid email address.";
    if (message.trim().length < 10) {
      nextErrors["message"] = "Please share at least a brief message (10+ characters).";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      trackFormSubmitError("contact_enquiry", "validation");
      return;
    }

    const matchedSlug = products.find((p) => p.title === productInterest)?.slug;
    setSubmission({ status: "submitting" });
    const result = await submitEnquiryPayload(
      `${siteConfig.name} Enquiry: ${enquiryType} — ${productInterest}`,
      buildSummaryLines(),
      {
        formType: "contact",
        name: name.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        city: city.trim(),
        enquiryType,
        productInterest,
        quantity: quantity.trim(),
        message: message.trim(),
      },
      website,
    );
    setSubmission(result);
    if (result.status === "submitted") {
      trackFormSubmitSuccess("contact_enquiry", "endpoint", matchedSlug);
      setName("");
      setMobile("");
      setEmail("");
      setCity("");
      setQuantity("");
      setMessage("");
    } else if (result.status === "ready_direct") {
      trackFormSubmitSuccess("contact_enquiry", "direct_handoff", matchedSlug);
    } else if (result.status === "error") {
      trackFormSubmitError("contact_enquiry", website.trim() ? "honeypot" : "network");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <PageHero
        eyebrow="Get in touch"
        title="Contact SG Stonegold"
        description="Speak with SG Stonegold (Stonegold Electricals) for product enquiries, pricing quotations, technical details, or dealership discussions."
      >
        <Breadcrumbs tone="dark" className="mt-8" items={[{ label: "Home", to: "/" }, { label: "Contact Us" }]} />
      </PageHero>

      <section className="bg-offwhite py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            <a
              href={siteConfig.contact.phoneHref}
              onClick={() => trackContactAction("phone", "contact_card")}
              className="group border bg-card p-7 transition hover:border-primary/60 hover:shadow-card focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Phone className="size-6 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Call Us
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold group-hover:text-primary">
                {siteConfig.contact.phone}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Tap to call SG Stonegold directly</p>
            </a>

            <a
              href={siteConfig.contact.emailHref}
              onClick={() => trackContactAction("email", "contact_card")}
              className="group border bg-card p-7 transition hover:border-primary/60 hover:shadow-card focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Mail className="size-6 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Email Us
              </p>
              <p className="mt-2 break-all font-display text-xl font-extrabold group-hover:text-primary sm:text-2xl">
                {siteConfig.contact.email}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Direct email enquiries</p>
            </a>

            <div className="border bg-card p-7">
              <MapPin className="size-6 text-primary" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Location
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold">
                {siteConfig.contact.address}
              </p>
              <a
                href="https://www.openstreetmap.org/search?query=Nabha%2C%20Punjab%2C%20India"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary"
              >
                View Nabha area map <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-muted-foreground">Structured enquiry</p>
            <h2 className="display-heading mt-5 text-3xl font-extrabold sm:text-5xl">
              Send your requirement.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Share the products, quantities, or technical details you need. Required fields are
              marked with an asterisk (<span className="text-primary">*</span>).
            </p>

            <div className="mt-8 space-y-5">
              <div className="border bg-carbon p-7 text-primary-foreground">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                  WhatsApp
                </p>
                <h3 className="mt-2 text-xl font-bold">Chat on {siteConfig.contact.phone}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">
                  Message our team directly on WhatsApp for quick product guidance or quotation
                  requests.
                </p>
                <Button asChild variant="brand" size="lg" className="mt-6">
                  <a
                    href={whatsappLink(
                      `Hello ${siteConfig.name}, I would like to enquire about ${productInterest}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactAction("whatsapp", "contact_whatsapp_card")}
                  >
                    <MessageCircle /> Chat on WhatsApp
                  </a>
                </Button>
              </div>

              <div className="border bg-offwhite p-7 text-foreground">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                  <Instagram className="size-4 text-primary" />
                  <span>Instagram</span>
                </div>
                <h3 className="mt-2 text-xl font-bold">Follow {siteConfig.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Explore our products, discover new launches and stay connected with{" "}
                  {siteConfig.name}.
                </p>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactAction("instagram", "contact_instagram_card")}
                  className="group mt-5 inline-flex items-center gap-2 font-display text-sm font-bold text-primary transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Instagram className="size-4 shrink-0" />
                  <span className="link-underline">Follow on Instagram</span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              onFocus={noteFormStart}
              noValidate
              className="space-y-6 border bg-card p-6 sm:p-10"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold">
                    Full name <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["name"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["name"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-mobile" className="block text-sm font-semibold">
                    Mobile number <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="contact-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="e.g. 9876543210 or +91 9876543210"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["mobile"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["mobile"]}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold">
                    Email address <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["email"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["email"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-type" className="block text-sm font-semibold">
                    Enquiry type <span className="text-primary">*</span>
                  </label>
                  <select
                    id="contact-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="mt-2 flex h-11 w-full border border-input bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-city" className="block text-sm font-semibold">
                    City
                  </label>
                  <Input
                    id="contact-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Nabha, Patiala, Ludhiana"
                    className="mt-2 h-11 rounded-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-quantity" className="block text-sm font-semibold">
                    Quantity / project requirement
                  </label>
                  <Input
                    id="contact-quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 50 coils, 20 units, or project estimate"
                    className="mt-2 h-11 rounded-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-product" className="block text-sm font-semibold">
                  Product of interest
                </label>
                <select
                  id="contact-product"
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  className="mt-2 flex h-11 w-full border border-input bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="General / Full Range">General / Full Range</option>
                  {products.map((p) => (
                    <option key={p.slug} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share product quantities, location, or questions..."
                  className="mt-2 w-full border border-input bg-background p-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                />
                {errors["message"] && (
                  <p className="mt-1.5 text-xs text-destructive">{errors["message"]}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="brand"
                size="lg"
                disabled={submission.status === "submitting"}
                className="w-full sm:w-auto"
              >
                <Send />
                {submission.status === "submitting" ? "Sending..." : "Prepare & Send Enquiry"}
              </Button>

              <SubmissionResult
                state={submission}
                fallbackWhatsapp={whatsappLink(buildSummaryLines().join("\n"))}
                fallbackMailto={mailtoEnquiryLink(
                  `Stonegold Enquiry: ${enquiryType}`,
                  buildSummaryLines().join("\n"),
                )}
              />
            </form>
          </Reveal>
        </Container>
      </section>
    </MotionConfig>
  );
}
