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

const SHEET = [
  ["Offer", "Example install"],
  ["Status", "Open to approved publishers"],
  ["Payout", "Set on the offer, or custom per publisher"],
  ["Revenue", "Set on the offer or the goal"],
  ["Cap", "Daily click cap, optional"],
  ["Where", "Country and device, when you set them"],
  ["Link", "offerix.co/t/CODE"],
  ["Wire", "Advertiser postback, matched by click id"],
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
            <h1 className="mt-3 font-display text-[3.4rem] font-medium leading-[0.95] sm:text-[4.8rem]">
              Open the offer. See who can run it, and what it earned.
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
              Offerix treats the offer as the thing you manage. Clicks, approvals, postbacks, and payouts hang off that sheet. There is no public sign-up.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/login" className="bg-brand px-4 py-2.5 text-[14px] font-medium text-white hover:bg-brand-hover">Open the floor</Link>
              <Link href="/sheet" className="text-[14px] underline decoration-border-strong underline-offset-4">What is on a sheet</Link>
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
              {SHEET.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] border-b border-border px-4 py-2.5 last:border-b-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-faint">{k}</dt>
                  <dd className="text-[14px]">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        </section>

        <section className="border-y border-ink bg-surface">
          <div className="mx-auto grid max-w-[1180px] lg:grid-cols-3">
            {[
              ["01", "Ask", "A publisher requests the offer, or you open it to them. Until then they do not get a tracking link."],
              ["02", "Approve", "You approve access. You can leave the offer payout, or set a different payout for that publisher."],
              ["03", "Run", "Their link is offerix.co/t/CODE. Caps, country, device, and schedule are checked before the redirect."],
            ].map(([n, title, body], index) => (
              <div key={n} className={`px-6 py-8 ${index ? "border-t border-ink lg:border-l lg:border-t-0" : ""}`}>
                <p className="font-mono text-[12px] text-brand">{n}</p>
                <h2 className="mt-2 font-display text-[2rem] leading-none">{title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-xl font-display text-[2.4rem] leading-none">A conversion lands on the offer that owned the click.</h2>
            <Link href="/wires" className="text-[14px] underline decoration-border-strong underline-offset-4">How the wire works</Link>
          </div>
          <ol className="mt-8 grid gap-px bg-ink sm:grid-cols-5">
            {[
              ["Click", "The link stores a click id and sends the visitor on."],
              ["Wire", "The advertiser calls their postback with that click id."],
              ["Order", "Their transaction id is stored once per offer."],
              ["Status", "Approved counts. Rejected stays at zero."],
              ["Pay", "Only the approved row can enter a payout."],
            ].map(([title, body]) => (
              <li key={title} className="bg-canvas px-4 py-5">
                <p className="font-display text-[1.4rem] leading-none">{title}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[13px] text-muted">Sending the same transaction id again is logged and is not paid a second time.</p>
        </section>

        <section className="border-y border-border bg-night text-night-text">
          <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-soft">Earnings</p>
              <h2 className="mt-2 font-display text-[2.4rem] leading-none">Profit is revenue minus payout.</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-night-muted">Both numbers come from approved conversions on the offer. A rejected or repeated row does not move them. The public site does not publish a revenue total.</p>
            </div>
            <p className="font-display text-[2rem] leading-tight sm:text-[2.6rem]">revenue − payout = profit</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1180px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-[2.2rem] leading-none">Google Ads uses the landing address it sent.</h2>
          <div>
            <p className="text-[15px] leading-relaxed text-muted">
              With <span className="font-mono text-[13px] text-ink">force_transparent=true</span> before <span className="font-mono text-[13px] text-ink">redirection_url</span>, the 302 goes to that address. Offerix adds only <span className="font-mono text-[13px] text-ink">click_id</span> and <span className="font-mono text-[13px] text-ink">campaign_id</span>. No page in between. No cookie. <span className="font-mono text-[13px] text-ink">Cache-Control: no-store</span>. Private addresses and uncertified nested trackers return HTTP 400. The same rule is on /t/ and /s/. Offerix is not certified until Google says so.
            </p>
            <p className="mt-4"><Link href="/click-tracker" className="underline decoration-border-strong underline-offset-4">Redirect specification</Link></p>
          </div>
        </section>

        <section className="border-t border-ink">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-5 py-14 sm:px-8">
            <div>
              <h2 className="font-display text-[2.6rem] leading-none">Ask for a floor.</h2>
              <p className="mt-3 max-w-md text-[15px] text-muted">Write to marketing@offerix.co. The legal entity name for offerix.co is not confirmed yet.</p>
            </div>
            <Link href="/partners" className="border border-ink px-4 py-2.5 text-[14px]">Who signs in</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
