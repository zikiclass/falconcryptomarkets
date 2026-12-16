"use client";

import { useEffect, useState } from "react";

const COOKIE_KEY = "diaspora-cookie-preferences";

type CookiePreferences = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
};

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] =
    useState<CookiePreferences>(defaultPreferences);

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_KEY);

    if (!saved) {
      setVisible(true);
      return;
    }

    try {
      const parsed = JSON.parse(saved);
      setPreferences(parsed);
    } catch {
      localStorage.removeItem(COOKIE_KEY);
      setVisible(true);
    }
  }, []);

  const savePreferences = (values: CookiePreferences) => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(values));
    setPreferences(values);
    setVisible(false);
    setShowPreferences(false);
  };

  const acceptAll = () => {
    savePreferences({
      necessary: true,
      analytics: true,
      marketing: true,
    });
  };

  const acceptNecessary = () => {
    savePreferences({
      necessary: true,
      analytics: false,
      marketing: false,
    });
  };

  const togglePreference = (key: "analytics" | "marketing") => {
    setPreferences((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  if (!visible) return null;

  return (
    <>
      {/* Cookie banner */}
      <div className="fixed bottom-0 left-0 z-[9998] w-full bg-[#293f4e] px-5 py-5 text-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)] sm:px-8 sm:py-6">
        <div className="mx-auto flex max-w-[1450px] flex-col items-center justify-between gap-5 md:flex-row md:gap-8">
          <p className="max-w-[700px] text-center text-[15px] leading-[1.3] sm:text-[18px] md:text-left md:text-[19px]">
            We use cookies to give you the best possible experience while you
            browse through our website. By pursuing the use of our website you
            implicitly agree to the usage of cookies on this site.{" "}
            <a
              href="https://www.zoho.com/salesiq/cookies-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#31acee]"
            >
              Learn more
            </a>
          </p>

          <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
            <button
              onClick={acceptAll}
              className="rounded-lg bg-white px-6 py-2.5 text-[15px] font-medium text-[#333] transition hover:bg-gray-200 sm:text-[16px]"
            >
              Accept All
            </button>

            <button
              onClick={() => setShowPreferences(true)}
              className="rounded-lg border-2 border-white px-6 py-2 text-[15px] font-medium text-white transition hover:bg-white hover:text-[#293f4e] sm:text-[16px]"
            >
              Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Preferences modal */}
      {showPreferences && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 py-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-preferences-title"
            className="w-full max-w-[480px] rounded-2xl border border-white/10 bg-[#111519] p-6 text-white shadow-2xl"
          >
            <h2 id="cookie-preferences-title" className="text-xl font-semibold">
              Cookie preferences
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/60">
              Choose which cookies you allow. Necessary cookies are always
              enabled because they help the website function properly.
            </p>

            <div className="mt-6 space-y-4">
              {/* Necessary */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-medium">Necessary cookies</h3>
                  <p className="mt-1 text-xs text-white/50">
                    Required for basic website functionality.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={preferences.necessary}
                  disabled
                  aria-label="Necessary cookies"
                  className="h-5 w-5 accent-[#31acee]"
                />
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-medium">Analytics cookies</h3>
                  <p className="mt-1 text-xs text-white/50">
                    Help us understand how visitors use the website.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={() => togglePreference("analytics")}
                  aria-label="Analytics cookies"
                  className="h-5 w-5 cursor-pointer accent-[#31acee]"
                />
              </div>

              {/* Marketing */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Marketing cookies</h3>
                  <p className="mt-1 text-xs text-white/50">
                    Used for relevant marketing and advertising.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={() => togglePreference("marketing")}
                  aria-label="Marketing cookies"
                  className="h-5 w-5 cursor-pointer accent-[#31acee]"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={acceptNecessary}
                className="rounded-lg border border-white/20 px-5 py-2.5 text-sm transition hover:bg-white/10"
              >
                Necessary Only
              </button>

              <button
                onClick={() => savePreferences(preferences)}
                className="rounded-lg bg-[#31acee] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2992ca]"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
