import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../components/legal-page";
import { site, telHref } from "../site";

export const metadata: Metadata = {
  title: "Terms and conditions | Grand House Removals",
  description: "The terms that apply to quotes and bookings with Grand House Removals Ltd.",
};

export default function Page() {
  return (
    <LegalPage title="Terms and conditions" updated="Last updated: 29 December 2026">
      <p>
        These terms apply when you ask for a quote from, or book a service with, Grand House Removals Ltd. Your written quote and
        booking confirmation are also part of our agreement. If they say something different from this page, the quote and
        confirmation apply.
      </p>
      <h2>Who we are</h2>
      <p>
        Grand House Removals Ltd is registered in England and Wales, company number 17482531. Our registered office is Flat 2
        Berkeley House, Walmley Road, Sutton Coldfield, B76 1NR. You can call us on <a href={telHref}>{site.phone}</a>.
      </p>
      {site.email && <p>You can also email us: {site.email}</p>}
      <h2>Quotes</h2>
      <p>
        Quotes are free and you do not have to book. We base your quote on what you tell us: the addresses, access, property,
        items, services and moving date.
      </p>
      <p>
        If those details change, or more work is needed, the price may change. We will tell you the new price and get your
        agreement before we do any extra work.
      </p>
      <h2>Booking</h2>
      <p>
        A booking is confirmed when we accept it and send you confirmation. Before you book, we will give you the total price, how
        and when to pay, and any cancellation terms.
      </p>
      <h2>What we need from you</h2>
      <ul>
        <li>Accurate details about both addresses, access and what is being moved.</li>
        <li>Parking and access arranged at both ends, unless we have agreed to do it.</li>
        <li>Advance notice of anything fragile, valuable, very heavy or unusual.</li>
        <li>Everything packed and ready at the agreed time, unless you have booked packing.</li>
      </ul>
      <h2>What we cannot carry</h2>
      <p>We can refuse items that are dangerous, illegal, perishable or unsafe to transport.</p>
      <h2>Changing or cancelling</h2>
      <p>Tell us as soon as you can if you need to change or cancel.</p>
      <p>
        If you are a consumer and book online, by phone or at your home, the law often gives you 14 days to cancel. That right
        does not cover transport of goods booked for a specific date, so it may not apply to a move with an agreed date. It can
        apply to other services, such as packing or storage booked on their own. We will tell you in writing which rights apply
        before you book.
      </p>
      <p>
        If you ask us to start a service within the 14 days and then cancel, you may have to pay for the work already done. Any
        cancellation charge will be in your written quote, and will be fair and no more than the law allows.
      </p>
      <p>If we have to cancel, we will offer you a new date or refund what you have paid for services we have not provided.</p>
      <h2>Delays</h2>
      <p>
        We aim to arrive and finish at the agreed times. Traffic, weather, road closures and access problems can cause delays. If
        we are running late, we will tell you as soon as we can.
      </p>
      <h2>Loss or damage</h2>
      <p>
        We will carry out our services with reasonable care and skill. If something is lost or damaged, tell us as soon as
        possible, with photos if you can, so we can look into it.
      </p>
      {site.insurance && <p>Our insurance cover: {site.insurance}</p>}
      <h2>Complaints</h2>
      <p>
        If something goes wrong, call <a href={telHref}>{site.phone}</a> or write to our registered office with your booking
        details and what happened. We will look into it and reply.
      </p>
      {site.disputeScheme && <p>Trade association or dispute resolution scheme: {site.disputeScheme}</p>}
      <h2>Your legal rights</h2>
      <p>
        Nothing in these terms takes away your legal rights as a consumer, including your rights under the Consumer Rights Act
        2015. We do not limit our liability where the law does not allow it.
      </p>
      <h2>The law that applies</h2>
      <p>
        These terms are governed by the law of England and Wales. If you live in Scotland or Northern Ireland, you can also bring
        a claim in your local courts.
      </p>
      <h2>Your information</h2>
      <p>
        Our <Link href="/privacy">privacy policy</Link> explains how we use your personal information.
      </p>
    </LegalPage>
  );
}
