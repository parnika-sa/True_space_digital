"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import Script from "next/script";

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

interface StoredConsentState {
  status: "loading" | "unset" | "set";
  preferences: ConsentPreferences;
}

interface CookieConsentContextValue {
  status: StoredConsentState["status"];
  preferences: ConsentPreferences;
  openPreferences: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (analytics: boolean, marketing: boolean) => void;
}

const STORAGE_KEY = "tsd_cookie_consent_v1";

const DEFAULT_PREFERENCES: ConsentPreferences = {
  essential: true,
  analytics: false,
  marketing: false,
  updatedAt: "",
};

const SERVER_SNAPSHOT: StoredConsentState = {
  status: "loading",
  preferences: DEFAULT_PREFERENCES,
};

let cachedRaw: string | null | undefined;
let cachedSnapshot: StoredConsentState = {
  status: "unset",
  preferences: DEFAULT_PREFERENCES,
};

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        cachedRaw = undefined;
        emitChange();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(callback);
      window.removeEventListener("storage", handleStorage);
    };
  }
  return () => {
    listeners.delete(callback);
  };
}

function getClientSnapshot(): StoredConsentState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw && cachedSnapshot) {
      return cachedSnapshot;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = {
        status: "unset",
        preferences: DEFAULT_PREFERENCES,
      };
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    cachedSnapshot = {
      status: "set",
      preferences: {
        essential: true,
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
      },
    };
    return cachedSnapshot;
  } catch {
    cachedSnapshot = {
      status: "unset",
      preferences: DEFAULT_PREFERENCES,
    };
    return cachedSnapshot;
  }
}

function getServerSnapshot(): StoredConsentState {
  return SERVER_SNAPSHOT;
}

function writeConsent(analytics: boolean, marketing: boolean) {
  const payload: ConsentPreferences = {
    essential: true,
    analytics,
    marketing,
    updatedAt: new Date().toISOString(),
  };
  const serialized = JSON.stringify(payload);
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }
  cachedRaw = serialized;
  cachedSnapshot = {
    status: "set",
    preferences: payload,
  };
  emitChange();
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(
  null
);

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error(
      "useCookieConsent must be used within a CookieConsentProvider"
    );
  }
  return ctx;
}

export function CookieConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const state = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const [modalOpen, setModalOpen] = useState(false);

  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const analyticsAllowed =
    state.status === "set" &&
    state.preferences.analytics &&
    Boolean(gaMeasurementId);

  const value: CookieConsentContextValue = {
    status: state.status,
    preferences: state.preferences,
    openPreferences: () => setModalOpen(true),
    acceptAll: () => {
      writeConsent(true, true);
      setModalOpen(false);
    },
    rejectNonEssential: () => {
      writeConsent(false, false);
      setModalOpen(false);
    },
    savePreferences: (analytics, marketing) => {
      writeConsent(analytics, marketing);
      setModalOpen(false);
    },
  };

  return (
    <CookieConsentContext.Provider value={value}>
      {children}

      {analyticsAllowed && gaMeasurementId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
            strategy="afterInteractive"
          />
          <Script id="tsd-ga-consent" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaMeasurementId.replace(/'/g, "")}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {state.status === "unset" && !modalOpen ? (
        <aside
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[#12302A] bg-[#F4F0E8] px-4 py-4 shadow-sm sm:px-6"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]">
                Cookie Notice
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#12302A]/85">
                Essential storage keeps this site working and protects our
                contact form from spam. Non-essential analytics and marketing
                cookies stay off unless you allow them.{" "}
                <Link
                  href="/cookie-policy"
                  className="font-medium text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
                >
                  Read our Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={value.rejectNonEssential}
                className="min-h-[44px] cursor-pointer border border-[#12302A] bg-[#F4F0E8] px-4 py-2 text-sm font-semibold text-[#12302A] transition-colors hover:bg-[#12302A]/8"
              >
                Reject non-essential
              </button>
              <button
                type="button"
                onClick={value.acceptAll}
                className="min-h-[44px] cursor-pointer border border-[#12302A] bg-[#12302A] px-4 py-2 text-sm font-semibold text-[#F4F0E8] transition-colors hover:bg-[#12302A]/90"
              >
                Accept all
              </button>
              <button
                type="button"
                onClick={value.openPreferences}
                className="min-h-[44px] cursor-pointer px-2 py-2 text-sm font-medium text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
              >
                Manage choices
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {modalOpen ? (
        <CookiePreferencesDialog
          initialAnalytics={state.preferences.analytics}
          initialMarketing={state.preferences.marketing}
          onClose={() => setModalOpen(false)}
          onRejectAll={value.rejectNonEssential}
          onAcceptAll={value.acceptAll}
          onSave={value.savePreferences}
        />
      ) : null}
    </CookieConsentContext.Provider>
  );
}

function CookiePreferencesDialog({
  initialAnalytics,
  initialMarketing,
  onClose,
  onRejectAll,
  onAcceptAll,
  onSave,
}: {
  initialAnalytics: boolean;
  initialMarketing: boolean;
  onClose: () => void;
  onRejectAll: () => void;
  onAcceptAll: () => void;
  onSave: (analytics: boolean, marketing: boolean) => void;
}) {
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [marketing, setMarketing] = useState(initialMarketing);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#12302A]/65 p-0 sm:items-center sm:p-6"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto border-2 border-[#12302A] bg-[#F4F0E8] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#12302A]/20 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
              Privacy Controls
            </p>
            <h2
              id="cookie-preferences-title"
              className="mt-1 font-serif text-2xl font-medium text-[#12302A]"
            >
              Cookie preferences
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close cookie preferences"
            className="min-h-[44px] min-w-[44px] cursor-pointer border border-[#12302A]/30 px-3 text-sm font-medium text-[#12302A] hover:border-[#12302A]"
          >
            Close
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#12302A]/85">
          Choose which non-essential cookies may run in your browser. Essential
          storage remains active to remember your choice and protect form
          submissions.
        </p>

        <div className="mt-6 divide-y divide-[#12302A]/20 border-y border-[#12302A]/20">
          <div className="flex items-start justify-between gap-4 py-4">
            <div>
              <p className="font-semibold text-[#12302A]">Essential</p>
              <p className="mt-1 text-sm text-[#12302A]/80">
                Required for consent memory and anti-spam verification on our
                contact page. Always active.
              </p>
            </div>
            <span className="shrink-0 border border-[#12302A]/30 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#12302A]">
              Active
            </span>
          </div>

          <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
            <div>
              <span className="block font-semibold text-[#12302A]">
                Analytics
              </span>
              <span className="mt-1 block text-sm text-[#12302A]/80">
                Measures aggregate page visits and navigation paths. Disabled
                until you opt in.
              </span>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#12302A]"
            />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
            <div>
              <span className="block font-semibold text-[#12302A]">
                Marketing
              </span>
              <span className="mt-1 block text-sm text-[#12302A]/80">
                Reserved for advertising measurement pixels if ever enabled.
                Disabled until you opt in.
              </span>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(event) => setMarketing(event.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#12302A]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onRejectAll}
              className="min-h-[44px] cursor-pointer border border-[#12302A] bg-[#F4F0E8] px-4 py-2 text-sm font-semibold text-[#12302A] hover:bg-[#12302A]/8"
            >
              Reject non-essential
            </button>
            <button
              type="button"
              onClick={onAcceptAll}
              className="min-h-[44px] cursor-pointer border border-[#12302A] bg-[#F4F0E8] px-4 py-2 text-sm font-semibold text-[#12302A] hover:bg-[#12302A]/8"
            >
              Accept all
            </button>
          </div>
          <button
            type="button"
            onClick={() => onSave(analytics, marketing)}
            className="min-h-[44px] cursor-pointer border border-[#12302A] bg-[#12302A] px-5 py-2 text-sm font-semibold text-[#F4F0E8] hover:bg-[#12302A]/90"
          >
            Save choices
          </button>
        </div>
      </div>
    </div>
  );
}
