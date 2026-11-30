import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <PublicPage eyebrow="Partners" title="Three kinds of sign-in. One offer underneath." intro={<p>Accounts are created on the floor. There is no public registration.</p>}>
      <h2>The floor</h2>
      <p>Admins create advertisers, offers, and publishers, approve access, set caps and fraud rules, and build payouts. The navigation starts with offers, then the traffic on them, then the money.</p>
      <h2>The publisher</h2>
      <p>Affiliates see offers open to them, their conversions, flagged traffic, balance, statements, and the URL where Offerix should send their postback.</p>
      <h2>The advertiser</h2>
      <p>Advertisers see their own offers, pending conversions, flagged traffic on those offers, and the private postback URL.</p>
      <h2>Contact</h2>
      <p>Write to <a href="mailto:marketing@offerix.co">marketing@offerix.co</a>. The legal entity name is not confirmed yet. The local admin password is a development password and should be rotated before any public launch.</p>
    </PublicPage>
  );
}
