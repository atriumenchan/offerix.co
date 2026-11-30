import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor } from "@/lib/auth";
import { MarketingFooter, MarketingNav } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Offerix · The offer sheet",
  description: "Offerix is built around the offer: who may run it, what a conversion pays, and what that offer has earned.",
};
export const dynamic = "force-dynamic";

const FIELDS = [
  ["Name", "What the floor calls the offer"],
  ["Advertiser", "Who owns the postback and the revenue"],
  ["Status", "Active, paused, or closed"],
  ["Visibility", "Public to affiliates, or approval first"],
  ["Payout", "Default, or a different amount per publisher"],
  ["Revenue", "On the offer, or on a named goal"],
  ["Cap", "Optional daily click cap"],
  ["Where", "Country and device, when you set them"],
  ["Schedule", "The hours the offer accepts clicks"],
  ["Link", "offerix.co/t/CODE after access is open"],
];

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  return (
    <div className="bg-canvas text-ink">
      <MarketingNav />
      <main>
        <section className="mx-auto grid max-w-[1180px] items-start gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="pt-4">
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-brand">Offer sheet</p>
            <h1 className="mt-3 font-display text-[3.4rem] font-medium leading-[0.95] sm:text-[4.8rem]">Open the offer. See who can run it, and what it earned.</h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">Offerix treats the offer as the thing you manage. Clicks, approvals, postbacks, and payouts hang off that sheet. There is no public sign-up.</p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/login" className="bg-brand px-4 py-2.5 text-[14px] font-medium text-white hover:bg-brand-hover">Open the floor</Link>
              <a href="#fields" className="text-[14px] underline decoration-border-strong underline-offset-4">Read a sheet</a>
            </div>
          </div>
          <article className="border border-ink bg-surface">
            <header className="flex items-center justify-between border-b border-ink bg-brand px-4 py-2 text-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em]">Sample offer</p>
              <p className="font-mono text-[11px]">Not live traffic</p>
            </header>
            <div className="border-b border-border px-4 py-4">
              <p className="font-display text-[2rem] leading-none">Example install</p>
              <p className="mt-1 text-[13px] text-muted">A made-up offer, so you can see the fields. Your floor shows the offers you create.</p>
            </div>
            <dl>
              {[["Offer", "Example install"], ["Status", "Open to approved publishers"], ["Payout", "Set on the offer, or custom per publisher"], ["Link", "offerix.co/t/CODE"], ["Wire", "Advertiser postback, matched by click id"]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] border-b border-border px-4 py-2.5 last:border-b-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-faint">{k}</dt>
                  <dd className="text-[14px]">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        </section>

        <figure className="border-y border-ink bg-surface">
          <img src="/photos/type-case.jpg" alt="A drawer of metal letterpress type, each character cut before a page can be printed." className="max-h-[540px] w-full object-cover object-[center_40%]" />
          <figcaption className="mx-auto max-w-[1180px] px-5 py-2 font-mono text-[11px] text-faint sm:px-8">Photograph by Amador Loureiro, Unsplash License. An offer is set in type before a publisher is allowed to run it.</figcaption>
        </figure>
        <section className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8" aria-label="Offer path">
          <svg viewBox="0 0 1000 120" className="h-auto w-full" role="img" aria-label="Ask, approve, link, wire, then pay. The same offer owns every step.">
            <rect width="1000" height="120" fill="#f6efe6" />
            {["Ask", "Approve", "Link", "Wire", "Pay"].map((label, index) => (
              <g key={label} transform={`translate(${20 + index * 196} 24)`}>
                <rect width="160" height="72" fill="none" stroke="#1c1914" />
                <text x="16" y="30" fill="#d63c1e" fontFamily="IBM Plex Mono, ui-monospace, monospace" fontSize="12">0{index + 1}</text>
                <text x="16" y="54" fill="#1c1914" fontFamily="Bricolage Grotesque, sans-serif" fontSize="22">{label}</text>
              </g>
            ))}
          </svg>
        </section>

        <section className="border-y border-ink" aria-label="Illustrative sheet">
          <div className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-[2rem] leading-none">One offer, three figures</h2>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">Illustrative. Not live traffic.</p>
            </div>
            <dl className="mt-6 grid border border-ink sm:grid-cols-3">
              {[
                ["Clicks on the offer", "1"],
                ["Approved conversions", "1"],
                ["Profit", "revenue − payout"],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-ink px-4 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-faint">{label}</dt>
                  <dd className="mt-2 font-display text-[1.8rem] leading-none">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[14px] text-muted">The floor opens on the offers. These three figures are the shape of one sheet, not a count of publishers.</p>
          </div>
        </section>

        <section id="fields" className="border-y border-ink bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
            <h2 className="font-display text-[2.6rem] leading-none">Ten fields before anyone gets a link.</h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">An offer is not a tracking link with a name. The link is issued after the sheet says who may run it, what a conversion pays, and where the click is allowed to go.</p>
            <dl className="mt-8 grid border border-ink sm:grid-cols-2">
              {FIELDS.map(([k, v], index) => (
                <div key={k} className={`border-ink px-4 py-4 ${index < FIELDS.length - 1 ? "border-b" : ""} sm:odd:border-r`}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-brand">{k}</dt>
                  <dd className="mt-1 text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
          <h2 className="font-display text-[2.6rem] leading-none">Ask. Approve. Then the link exists.</h2>
          <div className="mt-8 grid border border-ink lg:grid-cols-3">
            {[
              ["01", "Ask", "A publisher requests the offer, or you open it to them. Until then they do not get a tracking link. Offers can also be public, so every affiliate can run them without a request."],
              ["02", "Approve", "You approve access. You can leave the offer payout, or set a different payout for that publisher. A refusal leaves them without a link."],
              ["03", "Run", "Their link is offerix.co/t/CODE. Caps, country, device, and schedule are checked before the redirect. A smart link, /s/CODE, rotates several offers by weight."],
            ].map(([n, title, body], index) => (
              <div key={n} className={`px-6 py-8 ${index ? "border-t border-ink lg:border-l lg:border-t-0" : ""}`}>
                <p className="font-mono text-[12px] text-brand">{n}</p>
                <h3 className="mt-2 font-display text-[2rem] leading-none">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[14px]"><Link href="/approvals" className="underline decoration-border-strong underline-offset-4">How approval is recorded</Link></p>
        </section>

        <section className="border-y border-ink bg-night text-night-text">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-soft">The wire</p>
            <h2 className="mt-3 max-w-2xl font-display text-[2.6rem] leading-none">A conversion lands on the offer that owned the click.</h2>
            <ol className="mt-8 grid gap-px bg-white/15 sm:grid-cols-5">
              {[
                ["Click", "The link stores a click id and sends the visitor on with a 302."],
                ["Wire", "The advertiser calls their private postback, GET or POST, with that click id."],
                ["Order", "Their transaction id is stored once per offer."],
                ["Status", "Approved counts. Rejected stays visible at zero."],
                ["Pay", "Only the approved row can enter a payout."],
              ].map(([title, body]) => (
                <li key={title} className="bg-night px-4 py-5">
                  <p className="font-display text-[1.5rem] leading-none">{title}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-night-muted">{body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-night-muted">The postback can name a goal, a payout, a revenue, and a status. If it names a goal, that goal’s amounts are used. An unknown click id is not paid. A postback outside the attribution window does not match. Sending the same transaction id again is logged and is not paid a second time. If the publisher set a postback, it fires after a counted conversion.</p>
            <p className="mt-4"><Link href="/wires" className="text-white underline">The wire, field by field</Link></p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[2.6rem] leading-none">What the offer earned, grouped the way you ask.</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">Reports are in IST. Group by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. Open a row to the clicks and conversions behind it. CSV uses the same filters. Flagged and blocked clicks stay out of the totals. Profit is revenue minus payout, and both come from approved conversions only. The public site does not publish a revenue total.</p>
            <p className="mt-4"><Link href="/earnings" className="underline decoration-border-strong underline-offset-4">How earnings are totaled</Link></p>
          </div>
          <div className="border border-ink">
            <p className="border-b border-ink bg-brand px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white">On every report row</p>
            <ul>
              {["Clicks that were not flagged or blocked", "Approved conversions", "Conversion rate", "Revenue", "Payout", "Profit, revenue minus payout", "Earnings per click"].map((item) => (
                <li key={item} className="border-b border-border px-4 py-3 text-[15px] last:border-b-0">{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-ink">
          <div className="mx-auto grid max-w-[1180px] lg:grid-cols-2">
            <div className="border-b border-ink px-5 py-12 sm:px-8 lg:border-b-0 lg:border-r">
              <h2 className="font-display text-[2.2rem] leading-none">The click can be stopped before it leaves.</h2>
              <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
                <li>Known bot, spider, crawler, and headless agents are caught on the click.</li>
                <li>Too many clicks from one IP on one offer can be flagged or blocked.</li>
                <li>An address on the block list, or in the datacenter list, does not have to reach the advertiser.</li>
                <li>Google’s own ad checkers are flagged, not rejected, so a review takes the same hop as a visitor.</li>
                <li>Flagged rows stay visible to the publisher and the advertiser, and they stay out of the totals.</li>
              </ul>
            </div>
            <div className="px-5 py-12 sm:px-8">
              <h2 className="font-display text-[2.2rem] leading-none">Google Ads uses the landing address it sent.</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">With force_transparent=true before redirection_url, the 302 goes to that address. Offerix adds only click_id and campaign_id. No page in between. No cookie. Cache-Control: no-store. Private addresses and uncertified nested trackers return HTTP 400. The same rule is on /t/ and /s/. A normal link, without those parameters, still goes to the URL saved on the offer. Offerix is not certified until Google says so.</p>
              <p className="mt-4"><Link href="/click-tracker" className="underline decoration-border-strong underline-offset-4">Redirect specification</Link></p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
          <h2 className="font-display text-[2.6rem] leading-none">Who is allowed on the floor.</h2>
          <div className="mt-8 overflow-x-auto border border-ink">
            <table className="w-full min-w-[680px] text-left text-[14px]">
              <thead className="bg-brand text-white">
                <tr>{["", "Floor", "Publisher", "Advertiser"].map((h) => <th key={h || "c"} className="px-4 py-3 text-left font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {[
                  ["Offers", "Create the sheet", "Request or receive access", "See their offers"],
                  ["Links", "Every code", "Their approved codes", "—"],
                  ["Conversions", "Every row", "Their own", "Their offers"],
                  ["Postback", "Both sides", "Theirs, after a counted conversion", "A private URL"],
                  ["Payouts", "Build and pay statements", "See what is owed", "—"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-ink">
                    {row.map((cell) => <td key={cell} className="px-4 py-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[14px] text-muted">A paid statement cannot have a conversion reversed off it. Rejected rows never enter the batch.</p>
        </section>

        <section className="border-t border-ink bg-surface">
          <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
            <h2 className="font-display text-[2.2rem] leading-none">On the sheet</h2>
            <div className="divide-y divide-ink border-y border-ink">
              {[
                ["Is there a public sign-up?", "No. Write to marketing@offerix.co. The legal entity name for offerix.co is not confirmed yet."],
                ["Does a repeated order pay twice?", "No. The transaction id is stored once per offer. The second postback is logged and does not create a conversion."],
                ["Where are the rows kept?", "In Offerix’s own database, not in another product’s. The privacy page lists the click and conversion fields."],
                ["Is Offerix a certified Google tracker?", "Not until Google says so. The redirect contract is public on the specification page."],
              ].map(([q, a]) => (
                <details key={q} className="py-4">
                  <summary className="cursor-pointer list-none font-display text-[1.4rem] [&::-webkit-details-marker]:hidden">{q}</summary>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-ink">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-5 py-16 sm:px-8">
            <div>
              <h2 className="font-display text-[2.8rem] leading-none">Ask for a floor.</h2>
              <p className="mt-3 max-w-md text-[15px] text-muted">marketing@offerix.co. The signed-in floor opens on the offers, then the clicks and the money hanging off them.</p>
            </div>
            <Link href="/login" className="bg-brand px-4 py-2.5 text-[14px] font-medium text-white">Sign in</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
