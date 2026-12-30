import type { ReactNode } from "react";
import type { IconName } from "../site";

const paths: Record<IconName | "arrow" | "check" | "cross" | "phone" | "plus" | "menu", string> = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  cross: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M10 17h10",
  phone: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z",
  house: "M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-6h4v6",
  sofa: "M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12.5a1.5 1.5 0 0 1 3 0V14h12v-1.5a1.5 1.5 0 0 1 3 0V18H3ZM5 18v2M19 18v2M12 6v8",
  van: "M2.5 6h11v11h-11ZM13.5 10h4l4 4v3h-8M7 17a2 2 0 1 0 0 .01M17.5 17a2 2 0 1 0 0 .01",
  desk: "M3 14h18M5 14v6M19 14v6M7 4h10v7H7ZM12 11v3",
  box: "M4 8l8-4 8 4v8l-8 4-8-4ZM4 8l8 4 8-4M12 12v8M8 6l8 4",
  store: "M4 20V8l8-4 8 4v12M8 20v-8h8v8M8 15h8M8 17.5h8",
  road: "M8 4 4 20M16 4l4 16M12 5v3M12 11v3M12 17v3",
};

export function Icon({ name, className = "size-5" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

const buttonClass =
  "group/btn relative isolate inline-flex cursor-pointer items-center justify-between gap-5 py-2 pr-2 pl-6 text-[0.8125rem] font-extrabold tracking-[0.1em] text-white uppercase transition-transform duration-300 active:scale-[0.98]";

function ButtonBody({ children, tone, icon = "arrow" }: { children: ReactNode; tone: "blue" | "dark"; icon?: "arrow" | "phone" }) {
  return (
    <>
      <span
        className={`panel cut cut-sm absolute! inset-0 -z-10 transition-[filter] duration-300 group-hover/btn:brightness-125 ${
          tone === "blue"
            ? "[--edge:var(--brand-gradient)] [--fill:var(--button-gradient)]"
            : "[--edge:#5b6476] [--fill:#14161c] group-hover/btn:[--edge:var(--blue)]"
        }`}
      />
      <span>{children}</span>
      <span
        className={`cut cut-sm grid size-10 place-items-center overflow-hidden ${
          tone === "blue" ? "bg-white text-[#0d47a1]" : "[background:var(--button-gradient)] text-white"
        }`}
      >
        <Icon name={icon} className="size-4.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
      </span>
    </>
  );
}

type ButtonProps = { children: ReactNode; tone?: "blue" | "dark"; icon?: "arrow" | "phone"; className?: string };

export function ButtonLink({ href, children, tone = "blue", icon, className = "" }: ButtonProps & { href: string }) {
  return (
    <a href={href} className={`${buttonClass} ${className}`}>
      <ButtonBody tone={tone} icon={icon}>
        {children}
      </ButtonBody>
    </a>
  );
}

export function SubmitButton({ children, className = "" }: ButtonProps) {
  return (
    <button type="submit" className={`${buttonClass} ${className}`}>
      <ButtonBody tone="blue">{children}</ButtonBody>
    </button>
  );
}

/** Gradient word cut in two. Read once by screen readers. */
export function Slice({ children }: { children: string }) {
  return (
    <span className="slice">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="label flex items-center gap-4 text-brand">
      <span className="text-dim">{n}</span>
      <span className="h-px w-9 bg-brand" />
      {children}
    </p>
  );
}

export const h2Class = "display text-[clamp(2.4rem,6.2vw,5rem)] uppercase text-balance";

export function Marquee({ items, className, itemClass, separator }: { items: string[]; className: string; itemClass: string; separator: ReactNode }) {
  const run = [...items, ...items];
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className={`flex w-max ${className}`}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {run.map((item, i) => (
              <span key={i} className={`flex items-center whitespace-nowrap ${itemClass}`}>
                {item}
                {separator}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
