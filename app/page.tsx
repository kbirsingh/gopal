import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ProductGrid } from "@/components/product/ProductGrid";
import { CategoryCard } from "@/components/ui/CategoryCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ABOUT_SECTION_IMAGE,
  HERO_SLIDES,
  JOURNEY_IMAGE,
  JOURNEY_STEPS,
  WHY_CHOOSE_ITEMS,
} from "@/data/homepage";
import {
  getAllProducts,
  getFeaturedProducts,
  getTestimonials,
  getVisibleCategories,
} from "@/services/catalogService";
import { JourneyStep, WhyChooseItem } from "@/types";

function JourneyIcon({ icon }: { icon: JourneyStep["icon"] }) {
  switch (icon) {
    case "plant":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z" />
          <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z" />
        </svg>
      );
    case "sun":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case "flame":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
      );
    case "package":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
        </svg>
      );
  }
}

function WhyIcon({ icon }: { icon: WhyChooseItem["icon"] }) {
  switch (icon) {
    case "leaf":
      return (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case "scale":
      return (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
        </svg>
      );
    case "handshake":
      return (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
        </svg>
      );
    case "recycle":
      return (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
          <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
          <path d="m14 16-3 3 3 3" />
          <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
          <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
          <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
        </svg>
      );
  }
}

export default function HomePage() {
  const categories = getVisibleCategories();
  const featuredProducts = getFeaturedProducts();
  const totalProducts = getAllProducts().length;
  const testimonials = getTestimonials();

  return (
    <>
      {/* 1. Hero Image Carousel */}
      <HeroCarousel slides={HERO_SLIDES} />

      {/* 2. Brand Introduction (Gopal's Philosophy) */}
      <section className="max-w-5xl mx-auto px-gutter-lg py-gutter-xl text-center">
        <Reveal className="flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-md text-on-tertiary-container uppercase tracking-widest">
            Our Philosophy
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Honest botanicals, prepared without haste
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            At Gopal, Ayurveda is a quiet daily practice rather than a passing trend. We partner directly with Indian growers, dry each harvest in the shade, and prepare classical oils, churnas, and tablets in small batches so every jar arrives fresh, fragrant, and true to its roots.
          </p>
        </Reveal>
      </section>

      {/* 3. Shop by Categories */}
      <section className="bg-surface-container-low border-y border-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <Reveal>
            <SectionHeading
              title="Shop by Categories"
              subtitle="Explore classical forms tailored for your daily routine."
              actionLabel="Browse full catalogue"
              actionHref="/shop"
            />
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-lg items-stretch">
            {categories.map((category, index) => (
              <Reveal key={category.id} delay={index * 70} className="h-full">
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section">
        <Reveal>
          <SectionHeading
            title="Featured Products"
            subtitle="Customer favourites from our apothecary, crafted in small batches."
            actionLabel={`View all ${totalProducts} products`}
            actionHref="/shop"
          />
        </Reveal>
        <ProductGrid products={featuredProducts} columns={4} />
      </section>

      {/* 5. The Gopal Journey / How It Works */}
      <section className="bg-surface-container-low border-y border-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              The Gopal Journey
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              From seasonal harvest to your home, every step respects the natural pace of traditional Ayurvedic preparation.
            </p>
            <div className="relative h-72 rounded-lg overflow-hidden border border-outline-variant">
              <Image
                src={JOURNEY_IMAGE}
                alt="Traditional stone mortar and pestle grinding dried Ayurvedic herbs"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
            {JOURNEY_STEPS.map((step, index) => (
              <Reveal
                key={step.id}
                delay={index * 90}
                className="h-full"
              >
                <article className="h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <JourneyIcon icon={step.icon} />
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Gopal Ayurvedic Center? */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section">
        <Reveal className="max-w-2xl mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
            Why Choose Gopal Ayurvedic Center?
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Everyday transparency in sourcing, ingredients, and small-batch craft.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 80} className="h-full">
              <div className="h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <WhyIcon icon={item.icon} />
                <h3 className="font-title text-title-md text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. About Gopal Ayurvedic Center */}
      <section className="bg-surface-container-low border-y border-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="relative lg:col-span-6 h-[400px] rounded-xl overflow-hidden border border-outline-variant">
            <Image
              src={ABOUT_SECTION_IMAGE}
              alt="Gopal organic Ayurvedic herb farm at golden hour"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="inline-flex items-center rounded-full bg-tertiary-container text-on-tertiary-container px-3 py-1 font-label text-label-md">
              About Gopal
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Rooted in classical Indian wellness, built for today’s home
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              What started as a family apothecary in Indore has grown into a mindful storefront for people who value unhurried craft, clear ingredient lists, and warm, honest service.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-primary-container"
            >
              Read Our Story
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 8. Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section">
        <Reveal className="max-w-2xl mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
            Customer Testimonials
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Notes from households who have made Gopal part of their daily routine.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {testimonials.map((t, index) => (
            <Reveal key={t.id} delay={index * 90} className="h-full">
              <article className="h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <p className="font-body text-body-md text-on-surface text-pretty">
                  “{t.quote}”
                </p>
                <div className="pt-gutter-sm border-t border-outline-variant">
                  <p className="font-title text-title-sm text-on-surface">
                    {t.author}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Verified Buyer · {t.productName}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9. Newsletter Subscription */}
      <Reveal>
        <NewsletterSection />
      </Reveal>
    </>
  );
}
