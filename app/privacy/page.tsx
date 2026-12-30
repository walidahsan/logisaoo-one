import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../components/legal-page";
import { site, telHref } from "../site";

export const metadata: Metadata = {
  title: "Privacy policy | Grand House Removals",
  description: "How Grand House Removals Ltd collects, uses and protects your personal information.",
};

export default function Page() {
  return (
    <LegalPage title="Privacy policy" updated="Last updated: 29 December 2026">
      <p>
        This policy explains what personal information Grand House Removals Ltd collects, why we use it and what rights you have.
        It covers this website, quote requests, calls, messages and bookings.
      </p>
      <h2>Who we are</h2>
      <p>
        Grand House Removals Ltd is the controller of your personal information. That means we decide how it is used and are
        responsible for looking after it.
      </p>
      <ul>
        <li>Company number: 17482531, registered in England and Wales</li>
        <li>Registered office: Flat 2 Berkeley House, Walmley Road, Sutton Coldfield, B76 1NR</li>
        <li>
          Phone: <a href={telHref}>{site.phone}</a>
        </li>
        {site.email && <li>Email: {site.email}</li>}
        {site.icoNumber && <li>ICO registration number: {site.icoNumber}</li>}
      </ul>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Contact details:</strong> your name, phone number and email address.
        </li>
        <li>
          <strong>Move details:</strong> collection and delivery addresses or postcodes, your moving date, property size, access
          and a list of items.
        </li>
        <li>
          <strong>Messages and calls:</strong> what you tell us when you contact us.
        </li>
        <li>
          <strong>Booking and payment records:</strong> what you booked, what you paid and when.
        </li>
        <li>
          <strong>Technical information:</strong> the company that hosts this website may record your IP address, browser type and
          the pages requested, to keep the site running and secure.
        </li>
      </ul>
      <p>
        Most of this comes from you. Sometimes it comes from someone arranging a move on your behalf. We need the details marked
        as required on the quote form to prepare a quote. Without them we may not be able to help.
      </p>
      <p>
        The quote form on this website does not store your details. It opens your own email app with the details filled in, and
        nothing reaches us until you press send there.
      </p>
      <h2>Why we use it, and our lawful basis</h2>
      <ul>
        <li>
          <strong>To prepare quotes and answer enquiries about a move:</strong> you have asked us to take steps before entering a
          contract.
        </li>
        <li>
          <strong>To carry out your move and take payment:</strong> we need to do this to perform our contract with you.
        </li>
        <li>
          <strong>To keep accounting and tax records:</strong> the law requires it.
        </li>
        <li>
          <strong>To answer other questions, keep the website secure and deal with complaints or claims:</strong> we have a
          legitimate interest in running the business properly.
        </li>
        <li>
          <strong>To understand how the website is used:</strong> only with your consent, which you can withdraw at any time.
        </li>
      </ul>
      <p>We do not make decisions about you by automated means alone.</p>
      <h2>Who we share it with</h2>
      <p>We do not sell personal information. We share it only where needed, with:</p>
      <ul>
        <li>companies that host our website, email and phone services</li>
        <li>payment providers and banks</li>
        <li>our accountants, insurers and professional advisers</li>
        <li>other businesses that help with your move, if your booking needs them</li>
        <li>public authorities, where the law requires it</li>
      </ul>
      <p>
        Some of these companies may process information outside the UK. Where that happens, UK law requires an approved safeguard,
        such as a UK adequacy decision or the UK&apos;s international data transfer agreement. You can ask us for details.
      </p>
      <h2>How long we keep it</h2>
      <ul>
        <li>
          <strong>Enquiries that do not become bookings:</strong> for as long as we need to deal with the enquiry and any
          follow-up, and then we delete them.
        </li>
        <li>
          <strong>Bookings and payments:</strong> 6 years from the end of the financial year they relate to, because company
          records must be kept that long.
        </li>
        <li>
          <strong>Complaints and claims:</strong> until the matter is settled and any legal time limit has passed.
        </li>
      </ul>
      <h2>Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>give you a copy of your personal information</li>
        <li>correct anything that is wrong or incomplete</li>
        <li>delete it, or limit how we use it</li>
        <li>stop using it where we rely on legitimate interests</li>
        <li>send it to you or another organisation in a reusable format</li>
      </ul>
      <p>
        You can also withdraw consent at any time. These rights do not apply in every situation, and we will explain if one does
        not. Requests are free, and we normally reply within one month. Call us or write to our registered office.
      </p>
      <h2>Complaints about your information</h2>
      <p>
        If you are unhappy with how we have used your personal information, tell us. Call <a href={telHref}>{site.phone}</a> or
        write to our registered office, and say that it is a data protection complaint.
      </p>
      {site.email && <p>You can also complain by email: {site.email}</p>}
      <p>We will acknowledge your complaint within 30 days, look into it and tell you the outcome without undue delay.</p>
      <p>
        You can also complain to the Information Commission, the UK data protection regulator, which took over from the
        Information Commissioner&apos;s Office (ICO) in September 2026:
      </p>
      <ul>
        <li>
          Website:{" "}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint
          </a>
        </li>
        <li>Helpline: 0303 123 1113</li>
        <li>Address: 4th Floor, No.3 Circle Square, 5 Hawkshaw Street, Manchester, M1 7BL</li>
      </ul>
      <h2>Cookies</h2>
      <p>
        Our <Link href="/cookies">cookie policy</Link> lists what this website stores on your device and how to change your
        choice.
      </p>
      <h2>Changes to this policy</h2>
      <p>If we change this policy, we will publish the new version here and update the date at the top.</p>
    </LegalPage>
  );
}
