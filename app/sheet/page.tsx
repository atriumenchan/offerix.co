import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "The sheet" };

export default function SheetPage() {
  return (
    <PublicPage eyebrow="The sheet" title="An offer is a price, a landing page, and a set of rules." intro={<p>Everything else in Offerix hangs off that row. Click domain: offerix.co.</p>}>
      <h2>What you set</h2>
      <p>Name, advertiser, landing URL, payout, revenue, currency, and optional goals. A goal can carry its own payout and revenue. You can cap clicks per day, limit countries and devices, and set a schedule. Strict final-URL matching, when turned on, requires a Google landing host to match the offer.</p>
      <h2>What a publisher gets</h2>
      <p>After approval, a tracking link: <code>https://offerix.co/t/CODE</code>. Parameters sub1 to sub10, source, and p1 are stored on the click. A smart link, <code>/s/CODE</code>, can rotate more than one offer. The full parameter list is in the <Link href="/click-tracker">redirect specification</Link>.</p>
      <h2>What the visitor gets</h2>
      <p>An HTTP 302 to the landing page saved on the offer, unless the link is a Google Ads transparent redirect. In that case the Location is the address Google supplied, plus only click_id and campaign_id. There is no page in between.</p>
    </PublicPage>
  );
}
