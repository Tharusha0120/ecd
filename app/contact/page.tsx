import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import { CONTACT_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Eco Design Consultancy to discuss your next architecture, landscape or interiors project in Sri Lanka.",
};

const DETAILS = [
  { icon: MapPin, label: "Studio", value: CONTACT_INFO.address },
  { icon: Mail, label: "Email", value: CONTACT_INFO.email },
  { icon: Phone, label: "Phone", value: CONTACT_INFO.phone },
  { icon: Clock, label: "Hours", value: CONTACT_INFO.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us about the site."
        description="Whether it's an early idea or a surveyed plot, we're happy to take a first look and tell you honestly what's possible."
        seed="contact-header"
      />

      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-16">
          <Reveal>
            <p className="eyebrow mb-4 text-primary-dark">Get in touch</p>
            <h2 className="font-heading text-3xl font-medium leading-tight text-charcoal sm:text-4xl text-balance">
              We reply to every enquiry within two working days.
            </h2>
            <dl className="mt-10 space-y-7">
              {DETAILS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary-dark">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs uppercase tracking-widest2 text-charcoal-soft">
                      {label}
                    </dt>
                    <dd className="mt-1 text-base text-charcoal">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-sm border border-line bg-white p-8 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="h-[380px] w-full border-t border-line bg-charcoal">
        <iframe
          title="Studio location map"
          src="https://www.google.com/maps?q=Colombo,Sri+Lanka&output=embed"
          className="h-full w-full grayscale contrast-125"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
