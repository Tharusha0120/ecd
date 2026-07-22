import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Facebook, Linkedin, Instagram } from "lucide-react";
import { NAV_LINKS, CONTACT_INFO, SITE_NAME } from "@/lib/constants";
import { SERVICES } from "@/lib/data";
import NewsletterForm from "@/components/layout/NewsletterForm";

const SOCIAL_ICONS = [
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-deep text-white">
      <div className="mx-auto max-w-content px-6 pb-10 pt-20 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-14 border-b border-white/10 pb-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr_0.9fr_1fr]">
          <div>
            <Link href="/" className="relative block h-9 w-[178px]" aria-label={SITE_NAME}>
              <Image
                src="/images/logo-light.png"
                alt={SITE_NAME}
                fill
                sizes="180px"
                className="object-contain object-left"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Creating sustainable, functional and beautiful spaces for a
              better tomorrow.
            </p>
            <ul className="mt-7 flex items-center gap-3">
              {SOCIAL_ICONS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5 text-white/40">Quick links</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5 text-white/40">Services</p>
            <ul className="space-y-3">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link href="/services" className="text-sm text-white/70 transition-colors hover:text-primary">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5 text-white/40">Contact us</p>
            <address className="not-italic text-sm leading-relaxed text-white/70">
              {CONTACT_INFO.address}
              <br />
              <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="hover:text-primary">
                {CONTACT_INFO.phone}
              </a>
              <br />
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary">
                {CONTACT_INFO.email}
              </a>
              <br />
              {CONTACT_INFO.hours}
            </address>
          </div>

          <div>
            <p className="eyebrow mb-5 text-white/40">Newsletter</p>
            <p className="text-sm leading-relaxed text-white/60">
              Subscribe to get the latest updates and insights.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Eco Design Consultancy (Pvt) Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-primary">
              Terms &amp; Conditions
            </Link>
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
