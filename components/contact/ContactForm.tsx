"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order & shipping support");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="lg:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-xl flex flex-col gap-gutter-lg"
    >
      <h2 className="font-headline text-title-lg text-on-surface">
        Send an Enquiry
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="contact-name"
            className="font-label text-label-md text-on-surface"
          >
            Full name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Meera Iyer"
            className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="contact-email"
            className="font-label text-label-md text-on-surface"
          >
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="meera@example.com"
            className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor="contact-topic"
          className="font-label text-label-md text-on-surface"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
        >
          <option value="Order & shipping support">Order &amp; shipping support</option>
          <option value="Product & ingredient question">Product &amp; ingredient question</option>
          <option value="Wholesale & retail partnership">Wholesale &amp; retail partnership</option>
        </select>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor="contact-msg"
          className="font-label text-label-md text-on-surface"
        >
          Message
        </label>
        <textarea
          id="contact-msg"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="submit"
          className="rounded-full bg-primary text-on-primary px-8 py-3 font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
        >
          Send Message
        </button>
        {sent && (
          <span className="font-label text-label-md text-primary bg-secondary-container px-4 py-2 rounded-full">
            Thank you — message received.
          </span>
        )}
      </div>
    </form>
  );
}
