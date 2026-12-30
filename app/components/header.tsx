"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navLinks, site, telHref } from "../site";
import { ButtonLink, Icon } from "./ui";

const barLinks = [
  { id: "services", label: "Services" },
  { id: "journey", label: "Door to door" },
  { id: "process", label: "How it works" },
  { id: "quotes", label: "Quotes and FAQs" },
];

export function Header() {
  const [current, setCurrent] = useState("");
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setSolid(scrollY > 40);
      const inView = barLinks.find(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= innerHeight * 0.4 && box.bottom > innerHeight * 0.4;
      });
      setCurrent(inView?.id ?? "");
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-500 ${
          solid ? "border-white/10 bg-ground/80 py-2.5 backdrop-blur-lg" : "border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-4 sm:px-10">
          <Link href="/#top" className="shrink-0">
            <Image src="/logo.svg" alt={site.name} width={683} height={104} priority className="h-7 w-auto sm:h-9 xl:h-11" />
          </Link>
          <nav aria-label="Main" className="max-lg:hidden">
            <ul className="flex items-center gap-7 xl:gap-10">
              {barLinks.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    aria-current={current === id ? "true" : undefined}
                    className={`group relative block py-3 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors hover:text-white ${current === id ? "text-white" : "text-[#d3d6dd]"}`}
                  >
                    {label}
                    <span
                      className={`absolute inset-x-0 bottom-1.5 h-0.5 origin-left -skew-x-[30deg] transition-transform duration-300 [background:var(--brand-gradient)] group-hover:scale-x-100 ${current === id ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <ButtonLink href="/#quote" className="max-md:hidden">
              Get a quote
            </ButtonLink>
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              className="group relative isolate flex cursor-pointer lg:hidden items-center gap-4 py-2 pr-2 pl-5 text-[0.8125rem] font-extrabold tracking-[0.1em] text-white uppercase max-sm:gap-0 max-sm:pl-2"
            >
              <span className="cut cut-sm absolute inset-0 -z-10 bg-[#1c1f27] transition-colors group-hover:bg-[#2a2f3b]" />
              <span className="max-sm:sr-only">Menu</span>
              <span className="cut cut-sm grid size-10 place-items-center [background:var(--button-gradient)]">
                <Icon name="menu" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[#040507] text-white backdrop:bg-black open:animate-[swap-in_0.5s_var(--ease-out-expo)]"
      >
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-full max-w-[90rem] flex-col px-4 py-5 sm:px-10">
          <div className="flex items-center justify-between">
            <Image src="/logo.svg" alt="" width={683} height={104} className="h-7 w-auto sm:h-9 xl:h-11" />
            <button
              type="button"
              onClick={() => menu.current?.close()}
              className="cut cut-sm grid size-14 cursor-pointer place-items-center bg-[#1c1f27] hover:bg-brand-mid focus-visible:bg-brand-mid"
            >
              <Icon name="cross" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav className="my-auto py-10" aria-label="Main">
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.href} className="border-b border-white/10">
                  <a
                    href={link.href}
                    onClick={() => menu.current?.close()}
                    className="display group flex items-baseline gap-5 py-3 text-[clamp(1.7rem,5.6vh,3.6rem)] uppercase transition-[padding,color] duration-300 hover:pl-6 hover:text-brand"
                  >
                    <span className="font-mono text-xs font-normal tracking-widest text-dim not-italic">0{i + 1}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={telHref} className="flex items-center gap-3 self-start text-lg font-semibold hover:text-brand">
            <Icon name="phone" className="size-5 text-brand" />
            {site.phone}
          </a>
        </div>
      </dialog>
    </>
  );
}
