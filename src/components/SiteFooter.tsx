"use client";

import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { useCookieConsent } from "./CookieConsent";
import { BRAND, CONTACT_CONFIG, SERVICES_OVERVIEW } from "@/lib/site";

const PRACTICE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/insights" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Refund & Cancellation", href: "/refund-and-cancellation-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Accessibility Statement", href: "/accessibility-statement" },
  { label: "HTML Sitemap", href: "/sitemap" },
];

export function SiteFooter() {
  const { openPreferences } = useCookieConsent();

  return (
    <footer
      data-surface="dark"
      className="border-t border-[#12302A] bg-[#12302A] text-[#F4F0E8]"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <BrandMark variant="dark" size={34} />
              <div>
                <p className="font-serif text-xl font-medium tracking-[-0.015em] text-[#F4F0E8]">
                  {BRAND.name}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[#F4F0E8]/75">
                  {BRAND.domain}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F4F0E8]/82">
              A remote-first digital marketing team working online with
              businesses across India and the United States.
            </p>

            <div className="mt-6 space-y-2 border-t border-[#F4F0E8]/20 pt-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
                Direct Contact
              </p>
              <p>
                Email:{" "}
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="font-medium text-[#F4F0E8] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#F4F0E8]/85"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </p>
              <p className="text-[#F4F0E8]/85">
                India:{" "}
                <span className="tabular-index">{CONTACT_CONFIG.indiaPhone}</span>
              </p>
              <p className="text-[#F4F0E8]/85">
                US:{" "}
                <span className="tabular-index">{CONTACT_CONFIG.usPhone}</span>
              </p>
              <p className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F4F0E8] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#F4F0E8]/85"
                >
                  Open contact form &rarr;
                </Link>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/services"
                    className="inline-block py-1 text-[#F4F0E8] underline-offset-4 hover:underline"
                  >
                    Services Overview
                  </Link>
                </li>
                {SERVICES_OVERVIEW.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="inline-block py-1 text-[#F4F0E8]/82 underline-offset-4 hover:text-[#F4F0E8] hover:underline"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
                Practice
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PRACTICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-1 text-[#F4F0E8]/82 underline-offset-4 hover:text-[#F4F0E8] hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
                Governance
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {POLICY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-1 text-[#F4F0E8]/82 underline-offset-4 hover:text-[#F4F0E8] hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={openPreferences}
                    className="min-h-[44px] cursor-pointer py-1 text-left text-sm text-[#F4F0E8] underline decoration-[#E4572E] underline-offset-4 hover:text-[#F4F0E8]/85"
                  >
                    Cookie preferences
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F4F0E8]/20 pt-6 text-xs text-[#F4F0E8]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {BRAND.name}. Online agency operating from India.</p>
          <p>Policies effective {BRAND.effectiveDate}.</p>
        </div>
      </div>
    </footer>
  );
}
