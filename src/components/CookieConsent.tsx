"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

type CookieChoice = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

const storageKey = "hpc_cookie_preferences";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [choice, setChoice] = useState<CookieChoice>({
    necessary: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setVisible(!window.localStorage.getItem(storageKey));
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  function save(nextChoice: CookieChoice) {
    window.localStorage.setItem(storageKey, JSON.stringify(nextChoice));
    setChoice(nextChoice);
    setVisible(false);
    setModalOpen(false);
  }

  if (!visible) return null;

  return (
    <>
      <section
        className="fixed inset-x-4 bottom-20 z-50 rounded-lg border border-[#dbe4df] bg-white p-4 shadow-2xl lg:bottom-6 lg:left-auto lg:max-w-xl"
        aria-label="Cookie consent"
      >
        <p className="text-sm leading-6 text-[#30475e]">
          We use cookies to improve your browsing experience, analyze website traffic, and
          personalize content. By clicking Accept, you agree to our use of cookies.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => save({ necessary: true, analytics: true, marketing: true })}
            className="rounded-md bg-[#0f6b4f] px-4 py-2 text-sm font-bold text-white"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => save({ necessary: true, analytics: false, marketing: false })}
            className="rounded-md border border-[#c9d3cf] px-4 py-2 text-sm font-bold text-[#102a43]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-md border border-[#c9d3cf] px-4 py-2 text-sm font-bold text-[#102a43]"
          >
            Manage Preferences
          </button>
        </div>
      </section>

      {modalOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#102a43]/60 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-5 shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="cookie-preferences-title">
            <div className="flex items-center justify-between">
              <h2 id="cookie-preferences-title" className="text-xl font-bold text-[#102a43]">
                Cookie Preferences
              </h2>
              <button type="button" aria-label="Close cookie preferences" onClick={() => setModalOpen(false)} className="rounded-md p-2 text-[#102a43] hover:bg-[#f6f8f6]">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-5 space-y-4">
              <div className="rounded-md border border-[#dbe4df] p-4">
                <p className="font-semibold text-[#102a43]">Necessary cookies</p>
                <p className="mt-1 text-sm text-[#52616b]">Always enabled for core website functionality.</p>
              </div>
              <label className="flex items-center justify-between rounded-md border border-[#dbe4df] p-4 text-[#102a43]">
                <span>
                  <span className="block font-semibold">Analytics cookies</span>
                  <span className="block text-sm text-[#52616b]">Help us understand website traffic.</span>
                </span>
                <input
                  type="checkbox"
                  checked={choice.analytics}
                  onChange={(event) => setChoice((current) => ({ ...current, analytics: event.target.checked }))}
                  className="h-5 w-5 accent-[#0f6b4f]"
                />
              </label>
              <label className="flex items-center justify-between rounded-md border border-[#dbe4df] p-4 text-[#102a43]">
                <span>
                  <span className="block font-semibold">Marketing cookies</span>
                  <span className="block text-sm text-[#52616b]">Support personalized content and follow-up.</span>
                </span>
                <input
                  type="checkbox"
                  checked={choice.marketing}
                  onChange={(event) => setChoice((current) => ({ ...current, marketing: event.target.checked }))}
                  className="h-5 w-5 accent-[#0f6b4f]"
                />
              </label>
            </div>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              <button type="button" onClick={() => save(choice)} className="rounded-md bg-[#0f6b4f] px-4 py-3 text-sm font-bold text-white">
                Save Preferences
              </button>
              <button type="button" onClick={() => save({ necessary: true, analytics: true, marketing: true })} className="rounded-md border border-[#c9d3cf] px-4 py-3 text-sm font-bold text-[#102a43]">
                Accept All
              </button>
              <button type="button" onClick={() => save({ necessary: true, analytics: false, marketing: false })} className="rounded-md border border-[#c9d3cf] px-4 py-3 text-sm font-bold text-[#102a43]">
                Reject All
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
