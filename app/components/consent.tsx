"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { analyticsId } from "../site";
import { Icon } from "./ui";

const KEY = "ghr-consent";
const OPEN_EVENT = "ghr-open-cookie-settings";
const CHANGE_EVENT = "ghr-consent-change";
const MONTHS = 6; // ask again after this long

type Choice = "accepted" | "rejected" | "unset";

// Keeps the choice for this page view when the browser blocks storage.
let fallback: Choice = "unset";

function read(): Choice {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!saved) return fallback;
    const expires = new Date(saved.date);
    expires.setMonth(expires.getMonth() + MONTHS);
    if (!(expires.getTime() > Date.now())) return "unset";
    return saved.analytics === true ? "accepted" : "rejected";
  } catch {
    return fallback;
  }
}

function removeAnalyticsCookies() {
  const host = location.hostname.split(".");
  const domains = ["", ...host.map((_, i) => `; domain=.${host.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

function save(analytics: boolean) {
  fallback = analytics ? "accepted" : "rejected";
  try {
    localStorage.setItem(KEY, JSON.stringify({ analytics, date: new Date().toISOString() }));
  } catch {}
  if (analyticsId) Object.assign(window, { [`ga-disable-${analyticsId}`]: !analytics });
  if (!analytics) removeAnalyticsCookies();
  dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  addEventListener(CHANGE_EVENT, onChange);
  addEventListener("storage", onChange);
  return () => {
    removeEventListener(CHANGE_EVENT, onChange);
    removeEventListener("storage", onChange);
  };
}

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => dispatchEvent(new Event(OPEN_EVENT))} className={`cursor-pointer ${className}`}>
      Cookie settings
    </button>
  );
}

const choiceClass =
  "group/choice relative isolate flex-1 cursor-pointer px-5 py-3.5 text-sm font-bold whitespace-nowrap text-white";

function ChoiceButton({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button type="button" onClick={onClick} className={choiceClass}>
      <span className="cut cut-sm absolute inset-0 -z-10 [background:var(--button-gradient)] transition-[filter] group-hover/choice:brightness-125" />
      {children}
    </button>
  );
}

/** Cookie banner, settings window and, only after consent, Google Analytics. */
export function Consent() {
  const choice = useSyncExternalStore<Choice | null>(subscribe, read, () => null);
  const [analytics, setAnalytics] = useState(false);
  const settings = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      setAnalytics(read() === "accepted");
      settings.current?.showModal();
    };
    addEventListener(OPEN_EVENT, open);
    return () => removeEventListener(OPEN_EVENT, open);
  }, []);

  function decide(accept: boolean) {
    save(accept);
    settings.current?.close();
  }

  return (
    <>
      {analyticsId && choice === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} />
          <Script id="analytics">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${analyticsId}",{allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
        </>
      )}

      {choice === "unset" && (
        <section
          aria-labelledby="cookie-title"
          className="panel cut fixed! inset-x-3 bottom-3 z-55 p-5 [--edge:var(--brand-gradient)] [--fill:#080b13] sm:right-auto sm:bottom-6 sm:left-6 sm:w-[30rem] sm:p-7 lg:right-6 lg:flex lg:w-auto lg:items-center lg:gap-12 lg:px-9 lg:py-6"
        >
          <div className="lg:flex-1">
            <h2 id="cookie-title" className="display text-2xl tracking-[-0.025em]!">
              Cookies on this website
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#d3d6dd]">
              We store your cookie choice so the site works properly. With your consent, we would also use Google Analytics to see
              how the site is used. You can change your mind at any time in Cookie settings.{" "}
              <Link href="/cookies" className="text-white underline underline-offset-4 hover:text-brand">
                Cookie policy
              </Link>
            </p>
          </div>
          <div className="lg:text-center">
            <div className="mt-5 flex flex-wrap gap-2.5 lg:mt-0 lg:w-[25rem]">
              <ChoiceButton onClick={() => decide(true)}>Accept analytics</ChoiceButton>
              <ChoiceButton onClick={() => decide(false)}>Reject analytics</ChoiceButton>
            </div>
            <button
              type="button"
              onClick={() => dispatchEvent(new Event(OPEN_EVENT))}
              className="mt-3.5 cursor-pointer text-sm font-semibold text-white underline underline-offset-4 hover:text-brand"
            >
              Choose
            </button>
          </div>
        </section>
      )}

      <dialog
        ref={settings}
        aria-labelledby="cookie-settings-title"
        className="panel cut cut-lg fixed! m-auto max-h-[90dvh] w-[min(36rem,calc(100vw-1.5rem))] overflow-y-auto p-6 pt-9 text-[#d3d6dd] [--edge:var(--brand-gradient)] [--fill:#080b13] not-open:hidden backdrop:bg-black/75 sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="cookie-settings-title" className="display text-3xl tracking-[-0.025em]!">
            Cookie settings
          </h2>
          <button
            type="button"
            onClick={() => settings.current?.close()}
            className="grid size-11 shrink-0 cursor-pointer place-items-center bg-[#1c1f27] text-white hover:bg-brand-mid"
          >
            <Icon name="cross" />
            <span className="sr-only">Close without saving</span>
          </button>
        </div>
        <div className="mt-6 border-t border-[#2a2f3b] py-5">
          <p className="flex justify-between gap-4 font-bold text-white">
            Necessary <span className="font-medium text-brand">Always on</span>
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed">
            Remembers this choice for 6 months, so we don&apos;t ask on every visit.
          </p>
        </div>
        <label className="flex cursor-pointer items-start justify-between gap-6 border-y border-[#2a2f3b] py-5">
          <span>
            <span className="block font-bold text-white">Analytics</span>
            <span className="mt-1.5 block text-[0.9375rem] leading-relaxed">
              Google Analytics shows us which pages people visit.{!analyticsId && " It isn't switched on at the moment."}
            </span>
          </span>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(event) => setAnalytics(event.target.checked)}
            className="mt-1 size-6 shrink-0 cursor-pointer accent-brand"
          />
        </label>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <ChoiceButton onClick={() => decide(analytics)}>Save my choice</ChoiceButton>
        </div>
      </dialog>
    </>
  );
}
