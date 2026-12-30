"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { site } from "../site";
import { SubmitButton } from "./ui";

const fields = [
  { name: "from", label: "Moving from (postcode)", autoComplete: "off" },
  { name: "to", label: "Moving to (postcode)", autoComplete: "off" },
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "date", label: "Moving date (optional)", type: "date", optional: true },
];

export function QuoteForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!site.email) {
      setNotice(`Online requests aren't switched on yet, so nothing was sent. Please call ${site.phone}.`);
      return;
    }
    const data = new FormData(event.currentTarget);
    const body = [...fields.map(({ name, label }) => `${label}: ${data.get(name) || "Not given"}`), "", `${data.get("items")}`].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should now be open. Press send there to reach us.");
  }

  return (
    <form onSubmit={handleSubmit} className="panel cut cut-lg p-6 pt-9 sm:p-10 [--edge:var(--brand-gradient)] [--fill:#06080e]">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(({ name, label, type = "text", autoComplete, optional }) => (
          <label key={name} className="block text-sm font-semibold">
            <span className="mb-2 block">{label}</span>
            <input name={name} type={type} required={!optional} autoComplete={autoComplete} className="field" />
          </label>
        ))}
        <label className="block text-sm font-semibold sm:col-span-2">
          <span className="mb-2 block">What are we moving? (optional)</span>
          <textarea name="items" rows={3} placeholder="Property size, large items, stairs" className="field resize-y placeholder:text-dim" />
        </label>
      </div>
      <SubmitButton className="mt-6 w-full">Get my free quote</SubmitButton>
      <p className="mt-4 text-sm leading-relaxed text-soft">
        We use these details to prepare your quote and reply to you. Read our{" "}
        <Link href="/privacy" className="text-white underline underline-offset-4 hover:text-brand">
          privacy policy
        </Link>
        .
      </p>
      <p role="status" className="mt-5 border-l-2 border-brand pl-4 font-medium text-white empty:hidden">
        {notice}
      </p>
    </form>
  );
}
