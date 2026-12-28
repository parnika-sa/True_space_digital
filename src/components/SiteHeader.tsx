"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./BrandMark";
import { BRAND, PRIMARY_NAV } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#12302A]/18 bg-[#F4F0E8]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex min-h-[44px] items-center gap-3"
        >
          <BrandMark variant="light" size={32} className="shrink-0" />
          <div className="leading-none">
            <span className="block font-serif text-lg font-medium tracking-[-0.015em] text-[#12302A] sm:text-xl">
              {BRAND.name}
            </span>
            <span className="mt-1 hidden text-[11px] font-medium uppercase tracking-[0.14em] text-[#12302A]/75 sm:block">
              India &amp; United States
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 min-[920px]:flex"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-2 text-[15px] font-medium transition-colors ${
                  isActive
                    ? "text-[#12302A]"
                    : "text-[#12302A]/80 hover:text-[#12302A]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0.5 h-[2px] transition-opacity ${
                    isActive
                      ? "bg-[#E4572E] opacity-100"
                      : "bg-[#12302A] opacity-0 hover:opacity-40"
                  }`}
                />
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="ml-2 inline-flex min-h-[44px] items-center gap-2 border border-[#12302A] bg-[#12302A] px-4 py-2 text-[15px] font-semibold text-[#F4F0E8] transition-colors hover:bg-[#12302A]/90"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 bg-[#E4572E]"
            />
            <span>Contact</span>
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-site-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#12302A]/30 px-3.5 text-sm font-semibold text-[#12302A] min-[920px]:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-site-menu"
          className="border-t border-[#12302A]/18 bg-[#F4F0E8] px-5 pb-6 pt-3 sm:px-8 min-[920px]:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {PRIMARY_NAV.map((item, idx) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className="flex min-h-[48px] items-center justify-between border-b border-[#12302A]/15 py-3 text-base font-medium text-[#12302A]"
                >
                  <span>{item.label}</span>
                  <span className="tabular-index text-xs font-semibold tracking-[0.14em] text-[#12302A]/70">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-5 inline-flex min-h-[48px] items-center justify-center bg-[#E4572E] px-5 py-3 text-[19px] font-semibold text-[#12302A]"
            >
              Contact us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
