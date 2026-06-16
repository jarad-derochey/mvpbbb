import Link from "next/link"
import { Suspense } from "react"
import { CrmTab } from "@/components/dashboard/crm-tab"
import { CommHub } from "@/components/dashboard/comm-hub"
import { SignalsTab } from "@/components/dashboard/signals-tab"
import { kennelConfig } from "@/lib/kennel-config"

// Always render at request time: the CRM tab reads live leads when a
// database is configured and falls back to demo rows when it isn't.
export const dynamic = "force-dynamic"

const TABS = [
  { id: "crm", label: "CRM", blurb: "Every buyer lead, no matter the channel." },
  { id: "comms", label: "Comms", blurb: "Save-the-deal follow-up plans, drafted for your approval." },
  { id: "signals", label: "Signals", blurb: "Buyer demand and content signals scanned from the wild." },
] as const

type TabId = (typeof TABS)[number]["id"]

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>
}) {
  const params = await searchParams
  const tab: TabId = TABS.some((t) => t.id === params.tab) ? (params.tab as TabId) : "crm"
  const active = TABS.find((t) => t.id === tab)!

  return (
    <main className="theme-home-dark min-h-screen bg-background font-sans">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-heading text-xl font-black tracking-tight text-ink">
            {kennelConfig.logoText}
          </Link>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-ink">
            Breeder dashboard
          </span>
        </nav>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex gap-2 rounded-full border border-border bg-surface p-1.5 sm:w-fit">
          {TABS.map((t) => (
            <Link
              key={t.id}
              href={`/dashboard?tab=${t.id}`}
              className={`flex-1 rounded-full px-5 py-2 text-center text-sm font-medium transition-colors sm:flex-none ${
                t.id === tab ? "bg-ink text-surface" : "text-muted-ink hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>

        <p className="mt-4 text-sm text-muted-ink">{active.blurb}</p>

        <div className="mt-8">
          <Suspense
            fallback={<div className="py-20 text-center text-sm text-muted-ink">Loading…</div>}
          >
            {tab === "crm" && <CrmTab />}
            {tab === "comms" && <CommHub />}
            {tab === "signals" && <SignalsTab />}
          </Suspense>
        </div>
      </div>
    </main>
  )
}
