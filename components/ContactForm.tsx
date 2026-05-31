"use client";

import { useState } from "react";
import { siteConfig } from "@/content/site-config";

/**
 * Contact form. No backend is wired in this build — submitting opens the
 * visitor's mail client with a pre-filled message to the sales address, so
 * the primary CTA ("Talk to sales") works end-to-end without a server.
 */
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const company = String(data.get("company") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`Sales enquiry from ${name || "website"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${siteConfig.company.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  const fieldClass =
    "w-full rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/35 focus:border-primary focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-white/70">
            Name
          </label>
          <input id="name" name="name" required className={fieldClass} placeholder="Jane Operator" />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-sm text-white/70">
            Company
          </label>
          <input id="company" name="company" className={fieldClass} placeholder="Acme Industrial" />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-white/70">
          Email
        </label>
        <input id="email" name="email" type="email" required className={fieldClass} placeholder="jane@acme.com" />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-white/70">
          What do you need built or fixed?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={fieldClass}
          placeholder="Asset, tolerance, deadline — tell us the situation."
        />
      </div>
      <button
        type="submit"
        className="min-h-[48px] rounded-full bg-primary px-8 py-3.5 font-display font-medium text-bg transition-all hover:brightness-110"
      >
        {siteConfig.cta.primary}
      </button>
      {submitted && (
        <p className="text-sm text-primary">
          Opening your mail client — if nothing happens, email us directly at{" "}
          <a className="underline" href={`mailto:${siteConfig.company.email}`}>
            {siteConfig.company.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
