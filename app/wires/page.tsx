import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Wires" };

export default function WiresPage() {
  return (
    <PublicPage eyebrow="Wires" title="The advertiser’s postback is the wire back to the offer." intro={<p>Each advertiser has a private URL. It is not a click link.</p>}>
      <h2>The call</h2>
      <p>GET or POST. Form or JSON. Names: click_id, txid, goal, payout, revenue, status. Aliases clickid, cid, transaction_id, and trans_id are accepted. click_id is the id Offerix put on the landing URL. txid is the advertiser’s order id.</p>
      <h2>The match</h2>
      <p>Offerix finds the click, and therefore the offer and the publisher. The goal payout applies. The call is logged. If that publisher has their own postback URL, it is fired after a counted conversion.</p>
      <h2>Once</h2>
      <p>A transaction id is stored once per offer. The same txid again is logged and answered, and it does not create a second conversion. An unknown click id is not paid.</p>
    </PublicPage>
  );
}
