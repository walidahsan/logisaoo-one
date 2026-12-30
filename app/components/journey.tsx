"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { journey } from "../site";
import { Eyebrow, h2Class } from "./ui";

/** Pinned on large screens: scrolling moves through the four stages. Stacked on small ones. */
export function Journey() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = root.current;
      if (!el || !el.offsetHeight) return;
      const travelled = -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight);
      setActive(Math.max(0, Math.min(journey.length - 1, Math.floor(travelled * journey.length))));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  function goTo(i: number) {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((i + 0.5) / journey.length) * (el.offsetHeight - innerHeight) });
  }

  const heading = (
    <h2 className={h2Class}>
      One van. <span className="brand-text pr-[0.08em]">Door to door.</span>
    </h2>
  );
  const stage = journey[active];

  return (
    <section id="journey" className="relative z-10 bg-ground">
      <div ref={root} className="relative h-[380vh] max-lg:hidden">
        <div className="sticky top-0 mx-auto grid h-svh min-h-[40rem] max-w-[90rem] grid-cols-[1fr_1.3fr] items-center gap-14 px-10 pt-16">
          <div>
            <div className="mb-6 flex items-center justify-between">
              <Eyebrow n="03">Door to door</Eyebrow>
              <span className="font-mono text-xs tracking-[0.2em] text-soft">
                0{active + 1} / 0{journey.length}
              </span>
            </div>
            <div className="[&_h2]:text-[clamp(2.4rem,4.6vw,4.4rem)]">{heading}</div>
            <ol className="mt-10 space-y-1">
              {journey.map((item, i) => (
                <li key={item.title}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === active ? "step" : undefined}
                    className={`group flex w-full cursor-pointer items-center gap-4 py-2.5 text-left transition-colors ${i === active ? "text-white" : "text-dim hover:text-white"}`}
                  >
                    <span className={`font-mono text-xs ${i === active ? "text-brand" : ""}`}>0{i + 1}</span>
                    <span className={`h-px transition-[width,background-color] duration-500 ${i === active ? "w-14 bg-brand" : "w-5 bg-white/25"}`} />
                    <span className="font-display text-xl font-bold">{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div key={active} className="swap-in mt-7 min-h-32">
              <p className="max-w-md text-lg leading-relaxed">{stage.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stage.points.map((point) => (
                  <li key={point} className="bg-[#181b22] px-3 py-1.5 text-sm font-medium">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="panel cut cut-lg h-[min(74svh,46rem)] [--edge:#262a35]" aria-hidden="true">
            {journey.map((item, i) => (
              <div
                key={item.title}
                className="absolute inset-px transition-[clip-path] duration-900 ease-out-expo"
                style={{ clipPath: i <= active ? "polygon(0 0, 130% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, -30% 100%, 0 100%)" }}
              >
                <Image src={item.image} alt="" fill sizes="55vw" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-[#040507] to-transparent to-55%" />
                <div className="absolute bottom-9 left-9">
                  <p className="label inline-block bg-black/70 px-3 py-2 text-white">{item.tag}</p>
                  <p className="display mt-3 text-[clamp(3.5rem,6.4vw,6.5rem)] uppercase">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 py-24 sm:px-10 lg:hidden">
        <Eyebrow n="03">Door to door</Eyebrow>
        <div className="mt-6">{heading}</div>
        <ol className="mt-10 space-y-4">
          {journey.map((item, i) => (
            <li key={item.title} className="reveal panel cut cut-lg [--edge:#262a35]">
              <div className="relative m-px h-60 sm:h-80">
                <Image src={item.image} alt="" fill sizes="100vw" className="object-cover [clip-path:polygon(32px_0,100%_0,100%_100%,0_100%,0_32px)]" />
                <div className="absolute inset-0 bg-linear-to-t from-[#06070c] to-transparent to-60%" />
              </div>
              <div className="relative -mt-8 px-6 pb-8">
                <p className="font-mono text-xs text-brand">0{i + 1}</p>
                <h3 className="display mt-1 text-4xl uppercase">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
