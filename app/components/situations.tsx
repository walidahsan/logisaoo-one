"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { services, situations } from "../site";
import { Icon } from "./ui";

const serviceById = (id: string) => services.find((service) => service.id === id)!;

/** Pick a situation on the left, see the answer on the right. Cycles until someone picks. */
export function Situations() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const running = auto && visible;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % situations.length), 6000);
    return () => clearTimeout(timer);
  }, [running, active]);

  const current = situations[active];
  const main = serviceById(current.services[0]);

  return (
    <div
      ref={root}
      onPointerEnter={(event) => event.pointerType === "mouse" && setAuto(false)}
      onFocus={() => setAuto(false)}
      className="grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-10"
    >
      <ul className="flex flex-col gap-2">
        {situations.map(({ problem }, i) => {
          const on = i === active;
          return (
            <li key={problem}>
              <button
                type="button"
                aria-pressed={on}
                aria-controls="situation-answer"
                onClick={() => {
                  setAuto(false);
                  setActive(i);
                }}
                className="group relative isolate flex w-full cursor-pointer items-baseline gap-5 px-5 py-5 text-left text-lg leading-snug font-semibold"
              >
                <span className={`cut absolute inset-0 -z-10 transition-colors duration-300 ${on ? "bg-[#1b212d]" : "bg-[#0b0d13] group-hover:bg-[#141821]"}`}>
                  {on && (
                    <span
                      key={`${active}-${running}`}
                      className={`absolute bottom-0 left-0 h-0.5 w-full origin-left [background:var(--brand-gradient)] ${running ? "animate-[grow-x_6s_linear]" : ""}`}
                    />
                  )}
                </span>
                <span className={`font-mono text-xs ${on ? "text-brand" : "text-dim"}`}>0{i + 1}</span>
                <span className={on ? "text-white" : "text-soft group-hover:text-white"}>{problem}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div id="situation-answer" className="panel cut cut-lg flex min-h-[40rem] flex-col justify-end overflow-hidden [--edge:#2a3040]">
        <div className="absolute inset-x-px top-px h-72 sm:h-[62%]" key={main.id}>
          <Image src={main.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="wipe-in object-cover object-[50%_70%]" />
          <div className="absolute inset-0 bg-linear-to-t from-[#06070c] from-5% via-[#06070c]/45 via-40% to-transparent" />
        </div>
        <div key={active} className="swap-in relative p-6 pt-52 sm:p-9">
          <p className="label inline-block bg-black/75 px-3 py-2 text-brand">How we help</p>
          <h3 className="display mt-3 max-w-lg text-3xl tracking-[-0.025em]! sm:text-[2.5rem]">{current.fix}</h3>
          <ol className="mt-7 grid gap-3 sm:grid-cols-3">
            {current.steps.map((step, i) => (
              <li key={step} className="border-t-2 border-brand-mid bg-[#0b0f18]/90 px-4 py-3.5 text-[0.9375rem] leading-snug">
                <span className="mb-1.5 block font-mono text-xs text-brand">Step {i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {current.services.map((id) => (
              <a key={id} href={`#${id}`} className="flex items-center gap-3 border border-white/20 bg-black/60 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand">
                {serviceById(id).title}
                <Icon name="arrow" className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
