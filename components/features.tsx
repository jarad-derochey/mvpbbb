import {
  Video,
  Inbox,
  ClipboardList,
  Sparkles,
  Network,
  Wallet,
} from 'lucide-react'
import { kennelConfig } from '@/lib/kennel-config'

const features = [
  {
    icon: Video,
    title: 'Live puppy cam',
    copy: 'Buyers watch their pup grow up in real time.',
  },
  {
    icon: Inbox,
    title: 'Never-miss buyer inbox',
    copy: 'Every lead caught and answered, day or night.',
  },
  {
    icon: ClipboardList,
    title: 'Litter & health records',
    copy: 'Vaccines, dewormings and paperwork tracked for you.',
  },
  {
    icon: Sparkles,
    title: 'Content engine',
    copy: 'Daily branded content posted on autopilot.',
  },
  {
    icon: Network,
    title: 'Breeder network',
    copy: `Plug into the ${kennelConfig.kennelName} network.`,
    soon: true,
  },
  {
    icon: Wallet,
    title: 'Financials',
    copy: 'Receipts, payouts and shipping in one place.',
    soon: true,
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, copy, soon }) => (
          <div
            key={title}
            className="rounded-2xl border border-border bg-surface p-7 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-ink">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="mt-5 flex items-center gap-2">
              <h3 className="font-heading text-lg font-bold text-ink">
                {title}
              </h3>
              {soon && (
                <span className="rounded-full bg-accent-gold/10 px-2 py-0.5 text-[11px] font-medium text-accent-gold">
                  coming next
                </span>
              )}
            </div>
            <p className="mt-2 text-pretty leading-relaxed text-muted-ink">
              {copy}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
