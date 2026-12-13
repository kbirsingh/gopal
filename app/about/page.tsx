import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ABOUT_SECTION_IMAGE, JOURNEY_IMAGE } from "@/data/homepage";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us — Gopal Ayurvedic Center",
  description:
    "Classical Ayurveda crafted without shortcuts. Learn about our traceable harvests, unhurried preparation, and honest labels.",
};

const PRINCIPLES = [
  {
    id: "traceable",
    title: "Traceable Harvests",
    description:
      "We work directly with smallholder farms in Madhya Pradesh and Uttarakhand, harvesting roots and leaves at peak season.",
    icon: "agriculture",
  },
  {
    id: "unhurried",
    title: "Unhurried Preparation",
    description:
      "Oils are simmered slowly over 48 hours and churnas are stone-milled at low temperatures to protect natural aroma.",
    icon: "hourglass",
  },
  {
    id: "honest",
    title: "Honest Labels",
    description:
      "Every ingredient is listed plainly in its classical proportion—zero mineral oils, synthetic fragrances, or hidden fillers.",
    icon: "eye",
  },
];

function PrincipleIcon({ name }: { name: string }) {
  if (name === "agriculture") {
    return (
      <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 22V8M5 12H2a10 10 0 0 0 20 0h-3" />
        <path d="M12 8a4 4 0 0 0 4-4H8a4 4 0 0 0 4 4Z" />
      </svg>
    );
  }
  if (name === "hourglass") {
    return (
      <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
      </svg>
    );
  }
  return (
    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Story Header */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <Reveal className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
          <span className="inline-flex items-center rounded-full bg-tertiary-container text-on-tertiary-container px-3 py-1 font-label text-label-md">
            Our Story
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            Classical Ayurveda, crafted without shortcuts
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Gopal Ayurvedic Center was founded in Indore with a simple conviction: everyday Ayurvedic oils, churnas, and herbs should be as pure and unhurried as the kitchens and apothecaries they came from.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change"
          >
            Explore the Apothecary
          </Link>
        </Reveal>

        <Reveal className="relative lg:col-span-6 h-[420px] rounded-xl overflow-hidden border border-outline-variant">
          <Image
            src={ABOUT_SECTION_IMAGE}
            alt="Gopal organic Ayurvedic herb farm at golden hour"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </Reveal>
      </section>

      {/* Core Values */}
      <section className="bg-surface-container-low border-y border-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <Reveal className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
              Our Guiding Principles
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Three commitments that shape every bottle and jar we prepare.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PRINCIPLES.map((item, index) => (
              <Reveal key={item.id} delay={index * 100} className="h-full">
                <article className="h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-xl flex flex-col gap-gutter-sm">
                  <PrincipleIcon name={item.icon} />
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Split */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <Reveal className="relative lg:col-span-6 h-[380px] rounded-xl overflow-hidden border border-outline-variant">
          <Image
            src={JOURNEY_IMAGE}
            alt="Stone mortar and pestle grinding dried Ayurvedic herbs"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal className="lg:col-span-6 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Small batches, sealed in amber glass
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Light and plastic degrade delicate botanical oils and powders. Every Gopal product is packed in recyclable amber glass or kraft-lined apothecary pouches, dispatched fresh from our Indore workshop.
          </p>
          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-outline-variant">
            <div>
              <p className="font-headline text-headline-md text-primary tabular-nums">
                100%
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Whole botanicals
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-primary tabular-nums">
                48 hrs
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Taila pak infusion
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-primary tabular-nums">
                Zero
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Synthetic fillers
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
