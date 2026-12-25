import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Mail, MapPin, Phone, Send } from "lucide-react";
import { MotionConfig } from "motion/react";
import cableDrums from "@/assets/home/cable-drums.jpg";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { RevealText } from "@/components/common/RevealText";
import {
  isValidEmail,
  isValidIndianMobile,
  submitEnquiryPayload,
  type SubmissionState,
} from "@/components/forms/enquiryForm";
import { SubmissionResult } from "@/components/forms/SubmissionResult";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/products";
import {
  trackContactAction,
  trackFormStart,
  trackFormSubmitError,
  trackFormSubmitSuccess,
} from "@/lib/analytics";
import { mailtoEnquiryLink, whatsappLink } from "@/lib/enquiry";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/become-a-dealer")({
  head: () =>
    pageHead(
      "Become an Electrical Products Dealer | SG Stonegold",
      "Enquire about dealership, retail, wholesale, or distribution opportunities with SG Stonegold across wires, voltage stabilizers, and LED lighting.",
      {
        path: "/become-a-dealer",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Become a Dealer", path: "/become-a-dealer" },
          ]),
        ],
      },
    ),
  component: BecomeADealerPage,
});

const eligiblePartners = [
  "Electrical Retailers",
  "Electrical Wholesalers",
  "Distributors",
  "Contractors",
  "Existing Electrical Businesses",
];

const businessTypes = [
  "Electrical Retailer",
  "Electrical Wholesaler",
  "Distributor",
  "Electrical Contractor",
  "Existing Electrical Business",
] as const;

function BecomeADealerPage() {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [businessType, setBusinessType] = useState<string>(businessTypes[0]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "FR Wires & Cables",
  ]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });
  const formStarted = useRef(false);

  const noteFormStart = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    trackFormStart("dealer_enquiry");
  };

  const toggleCategory = (name: string) => {
    setSelectedCategories((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  const buildSummaryLines = () => [
    `${siteConfig.name} — Dealer Partnership Enquiry`,
    `Full Name: ${fullName.trim()}`,
    `Business Name: ${businessName.trim()}`,
    `Mobile: ${mobile.trim()}`,
    `Email: ${email.trim()}`,
    `City / State: ${city.trim()}, ${stateName.trim()}`,
    `Business Type: ${businessType}`,
    `Categories of Interest: ${selectedCategories.join(", ")}`,
    ...(message.trim() ? [`Additional Message: ${message.trim()}`] : []),
  ];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors["fullName"] = "Please enter your full name.";
    if (businessName.trim().length < 2) {
      nextErrors["businessName"] = "Please enter your business or firm name.";
    }
    if (!isValidIndianMobile(mobile)) {
      nextErrors["mobile"] = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!isValidEmail(email)) nextErrors["email"] = "Enter a valid email address.";
    if (city.trim().length < 2) nextErrors["city"] = "Please enter your city.";
    if (stateName.trim().length < 2) nextErrors["stateName"] = "Please enter your state.";
    if (selectedCategories.length === 0) {
      nextErrors["categories"] = "Select at least one product category of interest.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      trackFormSubmitError("dealer_enquiry", "validation");
      return;
    }

    setSubmission({ status: "submitting" });
    const result = await submitEnquiryPayload(
      `Dealer Enquiry: ${businessName.trim()} (${city.trim()})`,
      buildSummaryLines(),
      {
        formType: "dealer",
        fullName: fullName.trim(),
        businessName: businessName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        city: city.trim(),
        state: stateName.trim(),
        businessType,
        categories: selectedCategories,
        message: message.trim(),
      },
      website,
    );
    setSubmission(result);
    if (result.status === "submitted") {
      trackFormSubmitSuccess("dealer_enquiry", "endpoint");
      setFullName("");
      setBusinessName("");
      setMobile("");
      setEmail("");
      setCity("");
      setStateName("");
      setMessage("");
    } else if (result.status === "ready_direct") {
      trackFormSubmitSuccess("dealer_enquiry", "direct_handoff");
    } else if (result.status === "error") {
      trackFormSubmitError("dealer_enquiry", website.trim() ? "honeypot" : "network");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-carbon text-primary-foreground">
        <img
          src={cableDrums}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-carbon via-carbon/90 to-carbon/50" />
        <Container className="py-20 sm:py-32">
          <Breadcrumbs tone="dark" items={[{ label: "Home", to: "/" }, { label: "Become a Dealer" }]} />
          <p className="eyebrow mt-10 text-silver">Trade partnership</p>
          <h1 className="display-heading mt-5 max-w-4xl text-5xl font-extrabold sm:text-7xl">
            Bring Stonegold to Your Market.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
            We invite electrical retailers, dealers, wholesalers, and distributors to enquire about
            stocking Stonegold FR and Green+ FR-LSH wires, digital voltage stabilizers, and LED
            lighting.
          </p>
          <div className="copper-line mt-8 w-24" />
        </Container>
      </section>

      <section className="bg-offwhite py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-muted-foreground">Who can enquire</p>
            <h2 className="display-heading mt-5 text-3xl font-extrabold sm:text-4xl">
              <RevealText text="Built for electrical trade counters." />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Discuss product availability, minimum order quantities, and supply options directly
              with our team in Nabha, Punjab. Commercial terms are reviewed directly with each
              partner upon enquiry.
            </p>
            <ul className="mt-6 space-y-2.5">
              {eligiblePartners.map((item) => (
                <li key={item} className="flex items-center gap-3 border bg-card px-4 py-3 text-sm font-medium">
                  <Check className="size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 border bg-carbon p-6 text-primary-foreground">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Direct trade contact
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() => trackContactAction("phone", "dealer_sidebar")}
                  className="flex items-center gap-2.5 text-silver hover:text-primary-foreground"
                >
                  <Phone className="size-4 shrink-0 text-copper" />
                  Call: {siteConfig.contact.phone}
                </a>
                <a
                  href={siteConfig.contact.emailHref}
                  onClick={() => trackContactAction("email", "dealer_sidebar")}
                  className="flex items-center gap-2.5 break-all text-silver hover:text-primary-foreground"
                >
                  <Mail className="size-4 shrink-0 text-copper" />
                  Email: {siteConfig.contact.email}
                </a>
                <p className="flex items-center gap-2.5 text-silver">
                  <MapPin className="size-4 shrink-0 text-copper" />
                  Location: Nabha, Punjab
                </p>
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
              <div>
                <h2 className="text-2xl font-bold">Dealer Enquiry Form</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fields marked <span className="text-primary">*</span> are required.
                </p>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="dealer-website">Website</label>
                <input
                  id="dealer-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="dealer-name" className="block text-sm font-semibold">
                    Full name <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="dealer-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["fullName"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["fullName"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="dealer-business" className="block text-sm font-semibold">
                    Business name <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="dealer-business"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Store or firm name"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["businessName"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["businessName"]}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="dealer-mobile" className="block text-sm font-semibold">
                    Mobile number <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="dealer-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit Indian mobile"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["mobile"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["mobile"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="dealer-email" className="block text-sm font-semibold">
                    Email address <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="dealer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="business@example.com"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["email"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["email"]}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="dealer-city" className="block text-sm font-semibold">
                    City <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="dealer-city"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Town"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["city"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["city"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="dealer-state" className="block text-sm font-semibold">
                    State <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="dealer-state"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="State"
                    className="mt-2 h-11 rounded-none"
                  />
                  {errors["stateName"] && (
                    <p className="mt-1.5 text-xs text-destructive">{errors["stateName"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="dealer-type" className="block text-sm font-semibold">
                    Business type <span className="text-primary">*</span>
                  </label>
                  <select
                    id="dealer-type"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="mt-2 flex h-11 w-full border border-input bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="text-sm font-semibold">
                  Product categories of interest <span className="text-primary">*</span>
                </legend>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {categories.map((cat) => {
                    const checked = selectedCategories.includes(cat.name);
                    return (
                      <label
                        key={cat.id}
                        className="flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-sm transition-colors hover:border-primary/60"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat.name)}
                          className="size-4 accent-primary"
                        />
                        <span>{cat.name}</span>
                      </label>
                    );
                  })}
                </div>
                {errors["categories"] && (
                  <p className="mt-1.5 text-xs text-destructive">{errors["categories"]}</p>
                )}
              </fieldset>

              <div>
                <label htmlFor="dealer-message" className="block text-sm font-semibold">
                  Additional message
                </label>
                <textarea
                  id="dealer-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your market area, current electrical brands, or enquiry notes..."
                  className="mt-2 w-full border border-input bg-background p-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>

              <Button
                type="submit"
                variant="brand"
                size="lg"
                disabled={submission.status === "submitting"}
                className="w-full sm:w-auto"
              >
                <Send />
                {submission.status === "submitting" ? "Submitting..." : "Submit Dealer Enquiry"}
              </Button>

              <SubmissionResult
                state={submission}
                fallbackWhatsapp={whatsappLink(buildSummaryLines().join("\n"))}
                fallbackMailto={mailtoEnquiryLink(
                  `Dealer Enquiry: ${businessName.trim() || "Stonegold"}`,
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
