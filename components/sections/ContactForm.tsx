"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

const PROJECT_TYPES = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Institutional",
  "Landscape only",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // Simulated submission — wire up to an API route or form service.
    await new Promise((r) => setTimeout(r, 1100));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start gap-4 rounded-sm border border-primary/30 bg-primary-tint p-8"
        role="status"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
          <Check className="h-5 w-5" />
        </span>
        <div>
          <p className="font-heading text-xl font-medium text-charcoal">Message sent</p>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
            Thank you — a member of the studio will reply within two
            working days.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Full name" name="name" type="text" required />
        <Field label="Email address" name="email" type="email" required />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" />
        <div>
          <label htmlFor="projectType" className="mb-2 block text-sm font-medium text-charcoal">
            Project type
          </label>
          <select
            id="projectType"
            name="projectType"
            className="w-full rounded-sm border border-line bg-white px-4 py-3 text-sm text-charcoal transition-colors focus:border-primary focus:outline-none"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-charcoal">
          Tell us about the site and brief
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full resize-none rounded-sm border border-line bg-white px-4 py-3 text-sm text-charcoal transition-colors focus:border-primary focus:outline-none"
          placeholder="Location, approximate size, timeline, budget range…"
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:bg-primary-dark disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-charcoal">
        {label}
        {required && <span className="text-primary-dark"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-sm border border-line bg-white px-4 py-3 text-sm text-charcoal transition-colors focus:border-primary focus:outline-none"
      />
    </div>
  );
}
