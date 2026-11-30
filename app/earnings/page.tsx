import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Earnings" };

export default function EarningsPage() {
  return (
    <PublicPage eyebrow="Earnings" title="Money is an approved conversion on an offer." intro={<p>Reports are in IST. Fraud and blocked clicks are excluded. Only approved conversions count toward revenue, payout, and profit.</p>}>
      <h2>The arithmetic</h2>
      <p>Revenue is the advertiser side. Payout is the publisher side, including a custom payout if one was set. Profit is revenue minus payout. EPC is revenue per click. Conversion rate is approved conversions divided by counted clicks.</p>
      <h2>The batch</h2>
      <p>A payout is built from approved conversions that are not already on a paid statement. Rejected, reversed, and duplicate rows stay visible and do not enter the batch. A reversal is refused once that statement is paid.</p>
      <h2>Opening a number</h2>
      <p>Group by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. A row opens to the clicks and conversions behind it. CSV exports follow the filters on screen.</p>
    </PublicPage>
  );
}
