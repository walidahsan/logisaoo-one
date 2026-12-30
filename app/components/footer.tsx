import Image from "next/image";
import Link from "next/link";
import { navLinks, services, site, telHref } from "../site";
import { Clock } from "./clock";
import { CookieSettingsButton } from "./consent";

const wrap = "mx-auto w-full max-w-[90rem] px-5 sm:px-10";

const legalLinks = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/terms", label: "Terms and conditions" },
];

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/8 bg-ground">
      <div className={`${wrap} grid gap-12 pt-20 pb-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]`}>
        <div>
          <Image src="/logo.svg" alt={site.name} width={683} height={104} className="h-14 w-auto" />
          <p className="mt-6 max-w-xs leading-relaxed text-soft">House, furniture and office moves across the UK.</p>
          <p className="label mt-8 mb-1 text-dim">UK time</p>
          <Clock />
        </div>
        <div>
          <h2 className="label text-brand">Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.id}>
                <a href={`/#${service.id}`} className="text-[#d3d6dd] hover:text-brand">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="label text-brand">On this page</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[#d3d6dd] hover:text-brand">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="label text-brand">Contact</h2>
          <ul className="mt-5 space-y-3 text-[#d3d6dd]">
            <li>
              <a href={telHref} className="hover:text-brand">
                {site.phone}
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-brand">
                  {site.email}
                </a>
              </li>
            )}
            <li>{site.address}</li>
            {site.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`${wrap} border-t border-white/8 py-6`}>
        <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[#d3d6dd]">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-brand">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <CookieSettingsButton className="hover:text-brand" />
          </li>
        </ul>
      </div>
      <div className={`${wrap} flex flex-wrap justify-between gap-4 border-t border-white/8 py-6 text-sm text-dim max-sm:pb-2`}>
        <p className="max-w-2xl leading-relaxed">
          © 2026 {site.legalName}. Registered in England and Wales, company number {site.companyNumber}. Registered office:{" "}
          {site.address}.
        </p>
        <a href="#top" className="mr-20 text-white hover:text-brand">
          Back to top
        </a>
      </div>
      <p className="display flex justify-center px-4 text-[13.5vw] leading-[0.95]! whitespace-pre select-none" aria-hidden="true">
        {[..."GRAND HOUSE"].map((letter, i) => (
          <span
            key={i}
            className="-mb-[0.1em] text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_#39414f] hover:text-brand-mid hover:duration-0"
          >
            {letter}
          </span>
        ))}
      </p>
    </footer>
  );
}
