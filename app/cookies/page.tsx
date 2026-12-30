import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../components/legal-page";
import { analyticsId, site, telHref } from "../site";

export const metadata: Metadata = {
  title: "Cookie policy | Grand House Removals",
  description: "What this website stores on your device and how to change your choice.",
};

export default function Page() {
  return (
    <LegalPage title="Cookie policy" updated="Last updated: 29 December 2026">
      <p>
        Cookies are small files that a website saves on your device. Browser storage does a similar job. This page lists what
        Grand House Removals Ltd uses on this website and how to change your choice.
      </p>
      <h2>What we use</h2>
      <h3>Necessary</h3>
      <p>This is always on. It does not need your consent because it only remembers the choice you made.</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Type</th>
            <th scope="col">What it does</th>
            <th scope="col">How long it lasts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Name">ghr-consent</td>
            <td data-label="Type">Browser storage, set by us</td>
            <td data-label="What it does">Remembers your cookie choice, so we do not ask on every visit</td>
            <td data-label="How long it lasts">We ask again after 6 months</td>
          </tr>
        </tbody>
      </table>
      <h3>Analytics</h3>
      <p>This is optional and off unless you accept it.</p>
      {!analyticsId && (
        <p>
          Analytics is not switched on at the moment, so no analytics cookies are set, even if you accept. If we switch it on, we
          will use Google Analytics, and only for visitors who have accepted. It would set these cookies:
        </p>
      )}
      {analyticsId && (
        <p>
          We use Google Analytics to see which pages people visit, so we can improve the website. It loads only if you accept, and
          sets these cookies:
        </p>
      )}
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Set by</th>
            <th scope="col">What it does</th>
            <th scope="col">How long it lasts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Name">_ga</td>
            <td data-label="Set by">Google Analytics</td>
            <td data-label="What it does">Tells one visitor from another</td>
            <td data-label="How long it lasts">Up to 2 years</td>
          </tr>
          <tr>
            <td data-label="Name">_ga_ followed by an ID</td>
            <td data-label="Set by">Google Analytics</td>
            <td data-label="What it does">Keeps track of a visit</td>
            <td data-label="How long it lasts">Up to 2 years</td>
          </tr>
        </tbody>
      </table>
      <p>
        Google provides this service and receives the information it collects, including your approximate location and device
        type. It may process it outside the UK. Read{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          how Google uses information from sites that use its services
        </a>
        .
      </p>
      <p>We do not use advertising cookies.</p>
      <h2>Changing your choice</h2>
      <p>
        You can accept or reject optional cookies when you first visit. To change your mind later, use the &quot;Cookie
        settings&quot; button at the bottom of any page. If you withdraw consent, we stop analytics and delete its cookies from
        this website.
      </p>
      <p>You can also block or delete cookies in your browser settings.</p>
      <h2>Links to other websites</h2>
      <p>
        We link to our pages on Facebook, Instagram and X. They set nothing on this website, but they use their own cookies once
        you visit them.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about cookies? Call <a href={telHref}>{site.phone}</a>. Our <Link href="/privacy">privacy policy</Link> explains
        how we handle personal information.
      </p>
    </LegalPage>
  );
}
