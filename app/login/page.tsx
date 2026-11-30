import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor } from "@/lib/auth";
import { Banner, Field, btn, inputClass } from "@/components/ui";
import { Icon } from "@/components/icons";
export const metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  const { error } = await searchParams;
  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <section className="hidden border-r border-ink bg-canvas p-12 lg:flex lg:flex-col">
        <Link href="/" className="font-display text-[32px] leading-none">Offerix</Link>
        <div className="my-auto max-w-sm border border-ink bg-surface">
          <p className="border-b border-ink bg-brand px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white">Sign-in stub</p>
          <p className="px-4 py-5 font-display text-[2rem] leading-none">The floor is invite only.</p>
          <p className="px-4 pb-5 text-[14px] leading-relaxed text-muted">Offers, approvals, wires, and payouts. Publishers and advertisers see their own rows.</p>
        </div>
      </section>

      <section className="flex flex-col px-5 py-8 sm:px-10">
        <Link href="/" className="font-display text-[28px] leading-none lg:hidden">Offerix</Link>
        <div className="mx-auto my-auto w-full max-w-[400px] py-10">
          <h2 className="text-[1.6rem] font-semibold tracking-tight text-ink">Sign in to Offerix</h2>
          <p className="mt-1.5 text-[14px] text-muted">For our team, advertisers and affiliates.</p>
          <form action="/api/login" method="post" className="mt-7 space-y-4">
            <Banner error={error} />
            <Field label="Email">
              <input className={inputClass} name="email" type="email" required autoComplete="username" placeholder="you@company.com" />
            </Field>
            <Field label="Password">
              <input className={inputClass} name="password" type="password" required autoComplete="current-password" />
            </Field>
            <button className={`${btn} w-full py-2.5`}>Sign in <Icon name="arrowRight" size={16} /></button>
          </form>
          <p className="mt-6 text-[13px] text-muted">No account? Ask your account manager or email <a href="mailto:marketing@offerix.co" className="font-medium text-brand hover:underline">marketing@offerix.co</a>. There is no public sign-up.</p>
          {process.env.NODE_ENV !== "production" ? (
            <p className="mt-4 rounded-sm border border-dashed border-border-strong px-3 py-2 text-[12px] leading-relaxed text-faint">
              Local admin admin@offerix.co / admin123. Affiliate demo@publisher.test / demo123. Advertiser demo@brand.test / demo123.
            </p>
          ) : null}
        </div>
        <p className="flex flex-wrap justify-center gap-5 text-[12.5px] text-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <Link href="/terms" className="hover:text-ink">Terms</Link>
          <Link href="/privacy" className="hover:text-ink">Privacy policy</Link>
          <Link href="/click-tracker" className="hover:text-ink">Documentation</Link>
        </p>
      </section>
    </main>
  );
}
