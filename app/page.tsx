import Image from "next/image";
import { HeroStage } from "./components/hero-stage";
import { Journey } from "./components/journey";
import { Preloader } from "./components/preloader";
import { QuoteForm } from "./components/quote-form";
import { Services } from "./components/services";
import { Situations } from "./components/situations";
import { ButtonLink, Eyebrow, h2Class, Icon, Marquee, Slice } from "./components/ui";
import { faqs, moveSizes, services, site, steps, telHref } from "./site";

const wrap = "mx-auto w-full max-w-[90rem] px-5 sm:px-10";
const sectionClass = `${wrap} relative z-10 scroll-mt-16 py-24 md:py-36`;

const weMove = ["Houses", "Flats", "Offices", "Student rooms", "Single items"];

const facts = [
  { value: "7", label: "Services, one team" },
  { value: "1", label: "Item is enough to book" },
  { value: "3", label: "Steps from quote to delivery" },
  { value: "£0", label: "For a quote, with no obligation" },
];

const alone = ["Hiring a van", "Finding boxes", "Asking friends", "Lifting the sofa", "Several trips"];
const aloneCosts = [
  "You drive a van you don't know",
  "You carry every heavy item",
  "Nobody has planned the access",
  "Moving day takes all weekend",
];
const withUs = [
  "One team from collection to delivery",
  "A plan for your property and schedule",
  "Bulky furniture handled for you",
  "Clear pricing before you book",
];

export default function Home() {
  return (
    <>
      <Preloader />

      <main id="top">
        <section className="relative isolate overflow-hidden bg-ground">
          <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
          <div className={`${wrap} grid min-h-svh items-center gap-x-6 gap-y-10 pt-32 pb-14 lg:grid-cols-[1fr_1.08fr]`}>
            <div>
              <p className="label flex items-center gap-3 text-white">
                <span className="size-1.5 rotate-45 bg-brand" />
                UK removals and moving services
              </p>
              <h1 className="display mt-7 text-[clamp(2.6rem,11.4vw,4.6rem)] whitespace-nowrap uppercase lg:text-[min(5.3vw,5.6rem)]">
                <span className="block">Your whole</span>
                <span className="block">house, moved</span>
                <Slice>with care.</Slice>
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#d3d6dd]">{site.description}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <ButtonLink href="#quote">Get a free quote</ButtonLink>
                <ButtonLink href="#services" tone="dark">
                  See our services
                </ButtonLink>
              </div>
              <div className="mt-12 border-t border-white/10 pt-5">
                <p className="label text-dim">We move</p>
                <ul className="font-display mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-lg font-bold text-[#d3d6dd]">
                  {weMove.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <HeroStage />
          </div>
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-ground to-transparent" />
        </section>

        <div className="relative z-10 space-y-5 border-y border-white/8 bg-black/50 py-14 md:py-20">
          <Marquee
            items={services.map((s) => s.title)}
            className="marquee"
            itemClass="display text-5xl uppercase md:text-7xl"
            separator={<span className="mx-8 size-4 rotate-45 [background:var(--brand-gradient)]" />}
          />
          <Marquee
            items={["Sofas", "Wardrobes", "Beds", "Fridges", "Desks", "Boxes", "Tables", "Files", "Appliances"]}
            className="marquee-reverse"
            itemClass="display text-5xl uppercase text-transparent! [-webkit-text-stroke:1px_#4a5263] md:text-7xl"
            separator={<span className="mx-8 size-4 rotate-45 [background:var(--brand-gradient)]" />}
          />
        </div>

        <dl className={`${wrap} relative z-10 grid grid-cols-2 gap-x-6 gap-y-12 py-20 md:py-28 lg:grid-cols-4`}>
          {facts.map(({ value, label }) => (
            <div key={label} className="reveal flex flex-col-reverse justify-end border-l border-white/15 pl-6">
              <dt className="mt-3 text-soft">{label}</dt>
              <dd className="display text-7xl md:text-8xl">
                <span className="brand-text pr-[0.1em]">{value}</span>
              </dd>
            </div>
          ))}
        </dl>

        <section id="start" className={sectionClass}>
          <Eyebrow n="01">Where to start</Eyebrow>
          <div className="mt-6 mb-14 grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 className={h2Class}>
              What are you <Slice>moving?</Slice>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-soft lg:justify-self-end">
              You don&apos;t need to know which service to ask for. Pick the one that sounds like you.
            </p>
          </div>
          <Situations />
        </section>

        <section id="services" className={sectionClass}>
          <Eyebrow n="02">Services</Eyebrow>
          <div className="mt-6 mb-14 grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 className={h2Class}>
              Every type of move. <Slice>One team.</Slice>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-soft lg:justify-self-end">
              From single-item collections to complete house moves, for homeowners, tenants, students and businesses.
            </p>
          </div>
          <Services />
        </section>

        <section className={sectionClass}>
          <h2 className={`${h2Class} max-w-5xl`}>
            Don&apos;t spend your weekend <Slice>lifting.</Slice>
          </h2>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <div className="reveal cut cut-lg bg-[#12151c] p-8 sm:p-11">
              <h3 className="label text-soft">Doing it yourself</h3>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {alone.map((item) => (
                  <li key={item} className="border border-dashed border-[#4a5263] px-4 py-2 text-soft">
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="mt-9 space-y-4 text-lg text-soft">
                {aloneCosts.map((item) => (
                  <li key={item} className="flex gap-4">
                    <Icon name="cross" className="mt-1 size-5 text-dim" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal panel cut cut-lg p-8 sm:p-11 [--edge:var(--brand-gradient)] [--fill:radial-gradient(circle_at_85%_10%,#0c2a4d,#05070c_60%)]">
              <h3 className="label text-brand">With Grand House</h3>
              <p className="display mt-5 text-6xl uppercase sm:text-7xl">
                <span className="brand-text pr-[0.1em]">1</span> van.
              </p>
              <ul className="mt-9 space-y-4 text-lg font-medium text-white">
                {withUs.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="cut mt-0.5 grid size-6 shrink-0 place-items-center [--c:6px] [background:var(--button-gradient)]">
                      <Icon name="check" className="size-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Journey />

        <section id="process" className={`${sectionClass} grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow n="04">How it works</Eyebrow>
            <h2 className={`${h2Class} mt-6`}>
              Three steps. No <Slice>surprises.</Slice>
            </h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-soft">
              Moving should feel organised, reliable and straightforward. That is the idea we were built around.
            </p>
          </div>
          <ol className="relative space-y-6 pl-14 before:absolute before:inset-y-4 before:left-4 before:w-px before:bg-linear-to-b before:from-brand before:to-brand-mid/20">
            {steps.map((step, i) => (
              <li key={step.title} className="reveal relative">
                <span className="cut absolute top-7 -left-14 grid size-8 place-items-center bg-[#0b1a30] font-mono text-xs text-brand [--c:7px]">
                  {i + 1}
                </span>
                <div className="cut relative overflow-hidden bg-[#14171e] p-7 sm:p-9">
                  <span className="display absolute right-4 -bottom-5 text-[9rem] text-white/5!" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <p className="label text-brand">{step.result}</p>
                  <h3 className="display mt-3 text-3xl uppercase sm:text-4xl">{step.title}</h3>
                  <p className="relative mt-4 max-w-md text-lg leading-relaxed text-[#d3d6dd]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="quotes" className={sectionClass}>
          <Eyebrow n="05">Quotes</Eyebrow>
          <div className="mt-6 mb-16 grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 className={h2Class}>
              Priced for <Slice>your move.</Slice>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-soft lg:justify-self-end">
              Every quote depends on size, distance, access and extras, and it&apos;s clear before you book.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3 lg:items-center">
            {moveSizes.map((size) => (
              <article
                key={size.name}
                className={`reveal panel cut cut-lg flex flex-col p-8 pt-10 ${
                  size.tag
                    ? "lg:min-h-[41rem] [--edge:var(--brand-gradient)] [--fill:linear-gradient(170deg,#0a1f3a,#05070c_45%)]"
                    : "lg:min-h-[37rem] [--edge:#2a2f3b]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="display text-3xl uppercase">{size.name}</h3>
                  {size.tag && (
                    <p className="cut cut-sm label px-3.5 py-2 text-white [background:var(--button-gradient)]">{size.tag}</p>
                  )}
                </div>
                <p className="mt-4 leading-relaxed text-soft">{size.text}</p>
                <p className={`display mt-7 text-5xl ${size.tag ? "brand-text" : ""}`}>Free quote</p>
                <p className="label mt-3 text-brand">{size.scope}</p>
                <ul className="mt-7 mb-9 space-y-3.5">
                  {size.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Icon name="check" className="mt-0.5 size-5 text-brand" />
                      {item}
                    </li>
                  ))}
                  {size.excludes.map((item) => (
                    <li key={item} className="flex gap-3 text-dim">
                      <span className="mt-3 h-px w-5 shrink-0 bg-dim" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="#quote" tone={size.tag ? "blue" : "dark"} className="mt-auto w-full">
                  Get a quote
                </ButtonLink>
              </article>
            ))}
          </div>

          <div className="mt-28 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <h2 className="display text-4xl uppercase sm:text-5xl">Common questions</h2>
            <div className="space-y-2.5">
              {faqs.map(({ q, a }) => (
                <details key={q} name="faq" className="group bg-[#101319] open:bg-[#161b25]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-lg font-semibold text-white transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {q}
                    <Icon name="plus" className="size-5 text-brand transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="max-w-2xl px-6 pb-6 leading-relaxed text-soft">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="relative z-20 overflow-x-clip">
          <div className="-mx-2 -rotate-1 py-4 [background:var(--button-gradient)]">
            <Marquee
              items={["Let's pack", "Let's load", "Let's drive", "Let's unload", "Let's move"]}
              className="marquee-fast"
              itemClass="display text-3xl uppercase md:text-4xl"
              separator={<span className="mx-7 size-3 rotate-45 bg-white" />}
            />
          </div>
        </div>

        <section id="quote" className="relative isolate z-10 -mt-6 scroll-mt-10 overflow-hidden bg-ground">
          <Image src="/images/cta.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[20%_50%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ground via-ground/70 to-ground/80" />
          <div className={`${wrap} grid gap-14 pt-36 pb-28 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20`}>
            <div>
              <p className="label text-white">Free, with no obligation</p>
              <h2 className={`${h2Class} mt-6`}>
                Let&apos;s get you <Slice>moving.</Slice>
              </h2>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-[#d3d6dd]">
                Tell us where you&apos;re moving and what you need transported. We&apos;ll prepare a quote based on your move.
              </p>
              <div className="mt-9">
                <ButtonLink href={telHref} tone="dark" icon="phone">
                  Call {site.phone}
                </ButtonLink>
              </div>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
    </>
  );
}
