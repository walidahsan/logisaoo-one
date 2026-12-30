import type { ReactNode } from "react";
import { h2Class } from "./ui";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main id="top" className="relative z-10 mx-auto w-full max-w-[90rem] px-5 pt-36 pb-28 sm:px-10 md:pt-48">
      <p className="label text-brand">{updated}</p>
      <h1 className={`${h2Class} mt-5 mb-12`}>{title}</h1>
      <div className="legal">{children}</div>
    </main>
  );
}
