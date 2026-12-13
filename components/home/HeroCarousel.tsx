"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HeroSlide } from "@/types";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

function BadgeIcon({ icon }: { icon: HeroSlide["badgeIcon"] }) {
  if (icon === "droplet") {
    return (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    );
  }
  if (icon === "grain") {
    return (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M12 3v18M8 7l4 4 4-4M8 13l4 4 4-4" />
      </svg>
    );
  }
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeSlide = slides[currentIndex];

  const goTo = (idx: number) => {
    setCurrentIndex((idx + slides.length) % slides.length);
  };

  return (
    <section
      aria-label="Promotional hero carousel"
      className="max-w-7xl mx-auto px-gutter-lg pt-gutter-lg pb-gutter-xl"
    >
      <div className="relative rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant">
        <article className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px]">
          <div className="lg:col-span-6 p-gutter-xl lg:p-12 flex flex-col items-start gap-gutter-lg">
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-tertiary-container text-on-tertiary-container px-3 py-1 font-label text-label-md">
              <BadgeIcon icon={activeSlide.badgeIcon} />
              {activeSlide.badge}
            </span>

            {currentIndex === 0 ? (
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {activeSlide.headline}
              </h1>
            ) : (
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {activeSlide.headline}
              </h2>
            )}

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {activeSlide.description}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                href={activeSlide.primaryCtaHref}
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-primary-container"
              >
                {activeSlide.primaryCtaLabel}
              </Link>
              {activeSlide.secondaryCtaLabel && activeSlide.secondaryCtaHref && (
                <Link
                  href={activeSlide.secondaryCtaHref}
                  className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-primary border border-outline-variant px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container-low"
                >
                  {activeSlide.secondaryCtaLabel}
                </Link>
              )}
            </div>
          </div>

          <div className="relative lg:col-span-6 h-72 lg:h-[500px] w-full">
            <Image
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority={currentIndex === 0}
            />
          </div>
        </article>

        {/* Carousel Controls */}
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md bg-surface-container-lowest border-t border-outline-variant">
          <div className="flex items-center gap-gutter-sm" role="tablist" aria-label="Hero slides">
            {slides.map((slide, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  aria-selected={active}
                  role="tab"
                  className={`h-2.5 rounded-full transition-all duration-state-change cursor-pointer ${
                    active ? "w-8 bg-primary" : "w-2.5 bg-outline-variant hover:bg-outline"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => goTo(currentIndex - 1)}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-primary border border-outline-variant transition-colors duration-state-change hover:bg-surface-container-low cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => goTo(currentIndex + 1)}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-primary border border-outline-variant transition-colors duration-state-change hover:bg-surface-container-low cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
