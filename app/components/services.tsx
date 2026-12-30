"use client";

import Image from "next/image";
import { useState } from "react";
import { services, type Group } from "../site";
import { Icon } from "./ui";

const filters: ("All" | Group)[] = ["All", "Home", "Business", "Extras"];

export function Services() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = services.filter((service) => filter === "All" || service.groups.includes(filter));

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className="group relative isolate cursor-pointer px-5 py-3 text-xs font-extrabold tracking-[0.1em] text-white uppercase"
            >
              <span
                className={`cut cut-sm absolute inset-0 -z-10 ${
                  filter === name ? "[background:var(--button-gradient)]" : "bg-[#181b22] group-hover:bg-[#262b36]"
                }`}
              />
              {name}
            </button>
          ))}
        </div>
        <p className="label text-dim" role="status">
          {shown.length} {shown.length === 1 ? "service" : "services"}, one team
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((service, i) => {
          // The first card fills the row out when the count would leave a gap.
          const wide = i === 0 && shown.length % 4 === 3;
          return (
            <li key={service.id} id={service.id} className={`swap-in scroll-mt-28 ${wide ? "sm:col-span-2" : ""}`}>
              <article className="group panel cut cut-lg flex h-full flex-col transition-transform duration-500 ease-out-expo [--edge:#262a35] hover:-translate-y-2 hover:[--edge:var(--brand-gradient)]">
                <div className="relative m-px h-56 overflow-hidden">
                  <div className="absolute inset-0 cut cut-lg [clip-path:polygon(32px_0,100%_0,100%_100%,0_100%,0_32px)]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes={wide ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover object-[50%_60%] transition-transform duration-700 ease-out-expo group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#06070c] to-transparent to-45%" />
                  </div>
                </div>
                <div className="relative flex flex-1 flex-col px-6 pb-7">
                  <span className="cut cut-sm -mt-6 mb-5 grid size-12 place-items-center bg-[#1b202b] text-white transition-colors duration-300 group-hover:bg-brand-mid">
                    <Icon name={service.icon} />
                  </span>
                  <h3 className="display text-[1.6rem] leading-[1.05]! tracking-[-0.025em]!">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-soft">{service.text}</p>
                  <ul className={`mt-5 mb-7 grid gap-2 text-[0.9375rem] ${wide ? "sm:grid-cols-2" : ""}`}>
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <Icon name="check" className="mt-0.5 size-4.5 text-brand" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a href="#quote" className="mt-auto inline-flex items-center gap-2.5 self-start text-xs font-extrabold tracking-[0.12em] text-white uppercase transition-colors hover:text-brand">
                    Get a quote
                    <span className="sr-only">for {service.title}</span>
                    <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </>
  );
}
