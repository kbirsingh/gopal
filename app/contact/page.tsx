import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { STORE_INFO } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Contact Us — Gopal Ayurvedic Center",
  description:
    "Questions about an order, product ingredients, or wholesale enquiries? Reach our Indore apothecary team directly.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl w-full mx-auto px-gutter-lg py-section">
      <Reveal className="max-w-2xl mb-gutter-xl">
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
          Contact Us
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Questions about an order, product ingredients, or wholesale enquiries? Reach our Indore apothecary team directly.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <Reveal className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg flex items-start gap-gutter-md">
            <svg
              className="w-6 h-6 text-primary mt-0.5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <div>
              <h2 className="font-title text-title-sm text-on-surface">Phone</h2>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                {STORE_INFO.phone}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                {STORE_INFO.hours}
              </p>
            </div>
          </Reveal>

          <Reveal delay={90} className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg flex items-start gap-gutter-md">
            <svg
              className="w-6 h-6 text-primary mt-0.5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <div>
              <h2 className="font-title text-title-sm text-on-surface">Email</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {STORE_INFO.email}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                We reply within 1 business day
              </p>
            </div>
          </Reveal>

          <Reveal delay={180} className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg flex items-start gap-gutter-md">
            <svg
              className="w-6 h-6 text-primary mt-0.5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <div>
              <h2 className="font-title text-title-sm text-on-surface">
                Apothecary Address
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {STORE_INFO.address}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Enquiry Form */}
        <Reveal delay={120} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
