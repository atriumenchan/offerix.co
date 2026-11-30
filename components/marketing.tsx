import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";

const NAV = [
  { href: "/sheet", label: "The sheet" },
  { href: "/approvals", label: "Approvals" },
  { href: "/wires", label: "Wires" },
  { href: "/earnings", label: "Earnings" },
  { href: "/partners", label: "Partners" },
];

export function MarketingNav({ tone = "light" }: { tone?: "dark" | "light" }) {
  void tone;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas text-ink">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Offerix home">
          <Logo size={22} />
          <span className="font-display text-[26px] leading-none">Offerix</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-[13px] text-muted hover:text-ink">{item.label}</Link>
          ))}
        </nav>
        <div className="ml-auto hidden lg:block">
          <Link href="/login" className="bg-brand px-3 py-2 text-[13px] font-medium text-white hover:bg-brand-hover">Open the floor</Link>
        </div>
        <details className="relative ml-auto lg:hidden">
          <summary className="grid size-9 list-none place-items-center border border-border [&::-webkit-details-marker]:hidden" aria-label="Menu">
            <Icon name="menu" size={18} />
          </summary>
          <div className="absolute right-0 top-full mt-2 w-56 border border-border bg-surface p-2 text-ink shadow-pop">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="block px-3 py-2 text-[14px] hover:bg-surface-2">{item.label}</Link>
            ))}
            <Link href="/login" className="mt-1 block bg-brand px-3 py-2 text-center text-[14px] font-medium text-white">Open the floor</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-canvas text-muted">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-[28px] leading-none text-ink">Offerix</p>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed">The offer sheet for who may run it, what it pays, and what it has earned.</p>
        </div>
        <FooterColumn title="Sheet" links={[["The sheet", "/sheet"], ["Approvals", "/approvals"], ["Wires", "/wires"], ["Earnings", "/earnings"], ["Partners", "/partners"]]} />
        <FooterColumn title="Floor" links={[["Sign in", "/login"], ["Documentation", "/docs"], ["Redirect specification", "/click-tracker"], ["Terms", "/terms"], ["Privacy", "/privacy"], ["marketing@offerix.co", "mailto:marketing@offerix.co"]]} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-[12.5px] sm:px-8">
          <span>© {new Date().getFullYear()} Offerix. offerix.co</span>
          <span>Redirects are HTTPS 302, not cached, and set no cookie.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">{title}</p>
      <ul className="mt-3 space-y-2 text-[13.5px]">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="transition hover:text-ink">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function PublicPage({ title, eyebrow, intro, children }: { title: string; eyebrow?: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface">
      <MarketingNav tone="light" />
      <div className="border-b border-border bg-canvas">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          {eyebrow ? <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-brand">{eyebrow}</p> : null}
          <h1 className="mt-2 font-display text-[2.7rem] font-medium leading-[1.02] text-ink sm:text-[3.3rem]">{title}</h1>
          {intro ? <div className="mt-3 text-[15px] leading-relaxed text-muted">{intro}</div> : null}
        </div>
      </div>
      <main className="mx-auto max-w-3xl px-5 py-12 text-[15px] leading-relaxed text-ink sm:px-8 [&_a]:font-medium [&_a]:text-brand [&_code]:rounded-[5px] [&_code]:bg-surface-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[1.7rem] [&_h2]:font-medium [&_h2]:leading-tight [&_li]:mt-1.5 [&_p]:mt-3 [&_pre]:mt-3 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-night [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-[12.5px] [&_pre]:text-night-text [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
