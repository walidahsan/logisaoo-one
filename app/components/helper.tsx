"use client";

import { useState } from "react";
import { faqs, site, telHref } from "../site";
import { ButtonLink, Icon } from "./ui";

const questions = [faqs[0], faqs[2], faqs[3], faqs[5]];

function Boxy() {
  return (
    <svg viewBox="0 0 64 64" className="size-11" aria-hidden="true">
      <path d="M10 22 32 12l22 10v24L32 56 10 46Z" fill="#c98a4b" />
      <path d="M10 22 32 32l22-10L32 12Z" fill="#e3ab6c" />
      <path d="M32 32v24l22-10V22Z" fill="#a96f36" />
      <path d="m19 18 22 10v7l5-2v-7L24 15.700Z" fill="#42a5f5" />
      <g className="origin-[20px_38px] animate-[blink_5s_infinite]" fill="#1a0e04">
        <ellipse cx="16.5" cy="36" rx="1.9" ry="2.7" />
        <ellipse cx="25" cy="40" rx="1.9" ry="2.7" />
      </g>
      <path d="M18 43q2.5 3.5 5.5 2.5" stroke="#1a0e04" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Small helper in the corner with ready-made answers. */
export function Helper() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div id="helper" className="swap-in panel cut max-h-[70svh] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto p-5 [--edge:var(--brand-gradient)] [--fill:#080b13]">
          <p className="display text-xl tracking-[-0.02em]!">Hi, I&apos;m Boxy.</p>
          <p className="mt-1 text-sm text-soft">Pick a question, or call us on {site.phone}.</p>
          <ul className="mt-4 space-y-1.5">
            {questions.map(({ q, a }, i) => (
              <li key={q} className="bg-[#141923]">
                <button
                  type="button"
                  aria-expanded={answer === i}
                  onClick={() => setAnswer(answer === i ? null : i)}
                  className="w-full cursor-pointer px-3.5 py-2.5 text-left text-sm font-semibold text-white hover:text-brand focus-visible:outline-offset-[-2px]"
                >
                  {q}
                </button>
                {answer === i && <p className="px-3.5 pb-3 text-sm leading-relaxed text-soft">{a}</p>}
              </li>
            ))}
          </ul>
          <ButtonLink href={telHref} icon="phone" className="mt-4 w-full">
            Call us
          </ButtonLink>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="helper"
        onClick={() => setOpen(!open)}
        className="relative grid size-16 cursor-pointer place-items-center rounded-full border-2 border-brand bg-[#081120] text-white shadow-[0_0_30px_rgb(25_118_210/0.5)] transition-transform hover:scale-105"
      >
        {open ? <Icon name="cross" /> : <Boxy />}
        <span className="sr-only">{open ? "Close help" : "Open help"}</span>
      </button>
    </div>
  );
}
