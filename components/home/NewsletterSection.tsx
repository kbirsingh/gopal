"use client";

import { FormEvent, useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="max-w-7xl mx-auto px-gutter-lg pb-section">
      <div className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-xl lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
        <div className="max-w-xl flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md text-on-surface">
            Seasonal notes from our apothecary
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Receive harvest updates, new small-batch releases, and seasonal offers.
          </p>
        </div>

        {subscribed ? (
          <p className="font-label text-label-lg text-primary bg-secondary-container px-5 py-3 rounded-full">
            Thank you for subscribing to Gopal seasonal notes.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-gutter-sm w-full lg:w-auto"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="rounded-full bg-surface-container-lowest border border-outline-variant px-5 py-3 font-body text-body-md text-on-surface min-w-[260px] focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
