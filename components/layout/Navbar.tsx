"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-studio ${
        solid ? "bg-paper/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(62,62,64,0.08)]" : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-content items-center justify-between px-6 py-5 sm:px-10 lg:px-16"
        aria-label="Primary"
      >
        <Link href="/" className="relative block h-8 w-[152px] shrink-0 sm:h-9 sm:w-[171px]" aria-label={SITE_NAME}>
          <Image
            src={solid ? "/images/logo.png" : "/images/logo-light.png"}
            alt={SITE_NAME}
            fill
            priority
            sizes="180px"
            className="object-contain object-left transition-opacity duration-300"
          />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`eyebrow relative pb-2 transition-colors duration-300 ${
                    solid ? "text-charcoal" : "text-white"
                  } ${active ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-0 left-0 h-[2px] w-4 bg-primary" aria-hidden="true" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className={`hidden items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold tracking-widest2 transition-all duration-300 lg:inline-flex ${
            solid
              ? "bg-primary text-white hover:bg-primary-dark"
              : "bg-primary text-white hover:bg-primary-dark"
          }`}
        >
          GET IN TOUCH
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`lg:hidden ${solid ? "text-charcoal" : "text-white"}`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-paper lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-3 text-lg font-heading font-medium text-charcoal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-white"
                >
                  Get in touch
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
