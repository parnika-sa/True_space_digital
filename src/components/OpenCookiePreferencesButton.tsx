"use client";

import React from "react";
import { useCookieConsent } from "./CookieConsent";

export function OpenCookiePreferencesButton() {
  const { status, preferences, openPreferences } = useCookieConsent();

  const summary =
    status === "set"
      ? `Current setting: Essential active; Analytics ${
          preferences.analytics ? "allowed" : "rejected"
        }; Marketing ${preferences.marketing ? "allowed" : "rejected"}.`
      : "Current setting: No non-essential cookies are active (waiting for your choice).";

  return (
    <div className="border border-[#12302A] border-l-4 border-l-[#E4572E] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
        Live Preference Control
      </p>
      <p className="mt-2 text-sm leading-relaxed text-[#12302A]">{summary}</p>
      <button
        type="button"
        onClick={openPreferences}
        className="mt-4 inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#E4572E] px-6 py-3 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
      >
        Cookie preferences
      </button>
    </div>
  );
}
