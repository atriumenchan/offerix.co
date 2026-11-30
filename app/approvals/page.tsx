import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Approvals" };

export default function ApprovalsPage() {
  return (
    <PublicPage eyebrow="Approvals" title="A publisher does not run an offer until you say so." intro={<p>Access is a row on the offer, not a separate product.</p>}>
      <h2>Request and approve</h2>
      <p>An offer can be held for approval. The publisher asks, or you grant access. Until that row exists, they do not receive a tracking link for it. You can revoke access later.</p>
      <h2>A different price</h2>
      <p>The offer has a default payout. One publisher can have a custom payout on that same offer. Revenue stays the advertiser number unless a goal overrides it. The custom payout is what that publisher is owed on an approved conversion.</p>
      <h2>Waiting</h2>
      <p>Pending access shows on the floor as a count. It is not revenue, and it is not a click.</p>
    </PublicPage>
  );
}
