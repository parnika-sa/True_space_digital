"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CONTACT_CONFIG } from "@/lib/site";

const SERVICE_OPTIONS = [
  { value: "seo", label: "SEO" },
  { value: "social-media-marketing", label: "Social Media Marketing" },
  { value: "google-and-meta-ads", label: "Google and Meta Ads" },
  { value: "content-marketing", label: "Content Marketing" },
  { value: "email-marketing", label: "Email Marketing" },
  {
    value: "website-design-and-landing-pages",
    label: "Website Design and Landing Pages",
  },
  { value: "foundation", label: "Package: Foundation" },
  { value: "growth-direction", label: "Package: Growth Direction" },
  {
    value: "full-funnel-partnership",
    label: "Package: Full-Funnel Partnership",
  },
  { value: "general", label: "Not sure yet / General inquiry" },
];

const VALID_VALUES = new Set(SERVICE_OPTIONS.map((o) => o.value));

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialParam =
    searchParams.get("service") || searchParams.get("package") || "";
  const defaultService = VALID_VALUES.has(initialParam)
    ? initialParam
    : "seo";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [formToken, setFormToken] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/contact", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { token?: string }) => {
        if (!cancelled && typeof data.token === "string") {
          setFormToken(data.token);
        }
      })
      .catch(() => {
        // Token will be requested on retry if initial fetch failed.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: "idle", text: "" });

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBusiness = businessName.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus({
        type: "error",
        text: "Please enter your name (at least 2 characters).",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }
    if (trimmedBusiness.length < 2) {
      setStatus({
        type: "error",
        text: "Please enter your business name.",
      });
      return;
    }
    if (trimmedMessage.length < 15) {
      setStatus({
        type: "error",
        text: "Please add a short description of at least 15 characters.",
      });
      return;
    }

    setSubmitting(true);

    try {
      let tokenToSend = formToken;
      if (!tokenToSend) {
        const tokRes = await fetch("/api/contact", { cache: "no-store" });
        const tokData = (await tokRes.json()) as { token?: string };
        tokenToSend = tokData.token || "";
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          businessName: trimmedBusiness,
          service,
          message: trimmedMessage,
          companyWebsite,
          formToken: tokenToSend,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || payload.ok !== true) {
        setStatus({
          type: "error",
          text:
            payload.error ||
            `We could not send your message. Please email ${CONTACT_CONFIG.email} directly.`,
        });
        return;
      }

      setStatus({
        type: "success",
        text:
          payload.message ||
          `Sent directly to ${CONTACT_CONFIG.email}. Thank you for writing.`,
      });
      setName("");
      setEmail("");
      setBusinessName("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: `Network error while sending. Please try again or email ${CONTACT_CONFIG.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#12302A] bg-[#F4F0E8] p-6 sm:p-8 lg:p-10"
    >
      <h2 className="font-serif text-2xl font-medium text-[#12302A] sm:text-3xl">
        Send an inquiry
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#12302A]/80">
        All fields are required. Your message is sent directly to{" "}
        <a
          href={`mailto:${CONTACT_CONFIG.email}`}
          className="font-semibold text-[#12302A] underline decoration-[#E4572E] underline-offset-4"
        >
          {CONTACT_CONFIG.email}
        </a>
        .
      </p>

      {/* Honeypot spam trap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="companyWebsite">Leave this field blank</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="mt-7 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#12302A]"
            >
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 block min-h-[46px] w-full border border-[#12302A]/45 bg-[#F4F0E8] px-3.5 py-2.5 text-base text-[#12302A] focus:border-[#12302A]"
              placeholder="Ananya Sharma"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#12302A]"
            >
              Work email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 block min-h-[46px] w-full border border-[#12302A]/45 bg-[#F4F0E8] px-3.5 py-2.5 text-base text-[#12302A] focus:border-[#12302A]"
              placeholder="you@company.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-business"
              className="block text-sm font-semibold text-[#12302A]"
            >
              Business name
            </label>
            <input
              id="contact-business"
              name="businessName"
              type="text"
              required
              autoComplete="organization"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="mt-2 block min-h-[46px] w-full border border-[#12302A]/45 bg-[#F4F0E8] px-3.5 py-2.5 text-base text-[#12302A] focus:border-[#12302A]"
              placeholder="Your company or brand"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block text-sm font-semibold text-[#12302A]"
            >
              Service
            </label>
            <select
              id="contact-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-2 block min-h-[46px] w-full border border-[#12302A]/45 bg-[#F4F0E8] px-3.5 py-2.5 text-base text-[#12302A] focus:border-[#12302A]"
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#12302A]"
          >
            What are you stuck on or looking to improve?
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 block w-full border border-[#12302A]/45 bg-[#F4F0E8] px-3.5 py-3 text-base leading-relaxed text-[#12302A] focus:border-[#12302A]"
            placeholder="Share your website URL, whether you serve buyers in India, the US, or both, and what feels unclear right now."
          />
        </div>

        {status.type !== "idle" ? (
          <div
            role={status.type === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`border-l-4 p-4 text-sm leading-relaxed ${
              status.type === "success"
                ? "border-l-[#12302A] border border-[#12302A]/30 bg-[#12302A] text-[#F4F0E8]"
                : "border-l-[#E4572E] border border-[#12302A]/30 bg-[#F4F0E8] text-[#12302A]"
            }`}
          >
            <p className="font-semibold">
              {status.type === "success" ? "Message delivered" : "Not delivered"}
            </p>
            <p className="mt-1">{status.text}</p>
            {status.type === "error" ? (
              <p className="mt-2">
                Direct email fallback:{" "}
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="font-semibold underline decoration-[#E4572E] underline-offset-4"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[52px] cursor-pointer items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Sending..." : "Send message"}
          </button>
          <p className="mt-3 text-xs text-[#12302A]/75">
            Protected against automated spam without intrusive puzzles. See how
            we handle your inquiry in our{" "}
            <Link
              href="/privacy-policy"
              className="underline underline-offset-4 hover:text-[#E4572E]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </form>
  );
}
