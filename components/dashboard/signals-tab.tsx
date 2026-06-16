import { getSignals, scrapeEnabled, type Signal } from "@/lib/services/signals"
import { Flame, Globe, Lightbulb, Truck } from "lucide-react"

const KIND_META: Record<Signal["kind"], { label: string; icon: typeof Flame; style: string }> = {
  buyer_intent: { label: "Buyer intent", icon: Flame, style: "bg-accent-gold/15 text-accent-gold" },
  stud_demand: { label: "Stud demand", icon: Globe, style: "bg-sky-500/15 text-sky-400" },
  content_idea: { label: "Content idea", icon: Lightbulb, style: "bg-violet-500/15 text-violet-400" },
  logistics: { label: "Logistics", icon: Truck, style: "bg-emerald-500/15 text-emerald-400" },
}

export async function SignalsTab() {
  const { signals, mocked } = await getSignals()

  return (
    <div>
      {mocked && (
        <p className="mb-4 inline-block rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-xs font-medium text-accent-gold">
          Curated mock signals — add FIRECRAWL_API_KEY{!scrapeEnabled.browserbase && " / BROWSERBASE_API_KEY"} to scan
          live
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {signals.map((signal) => {
          const meta = KIND_META[signal.kind]
          const Icon = meta.icon
          return (
            <div
              key={signal.id}
              className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${meta.style}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {meta.label}
                </span>
                <span className="text-xs text-muted-ink">{signal.source}</span>
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-ink">{signal.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-ink">{signal.snippet}</p>
              <a
                href={signal.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 text-sm font-medium text-accent-gold transition-opacity hover:opacity-80"
              >
                View source →
              </a>
            </div>
          )
        })}
      </div>
    </div>
  )
}
