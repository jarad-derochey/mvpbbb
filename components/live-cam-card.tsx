import { kennelConfig } from '@/lib/kennel-config'

export function LiveCamCard() {
  return (
    <section id="live" className="mx-auto max-w-3xl px-6 pb-20">
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-ink/10">
        {/* Browser bar */}
        <div className="flex items-center gap-2 border-b border-border bg-secondary/60 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-border" />
          <span className="h-3 w-3 rounded-full bg-border" />
          <span className="h-3 w-3 rounded-full bg-border" />
          <div className="ml-3 flex-1">
            <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted-ink">
              {kennelConfig.camUrl}
            </span>
          </div>
        </div>

        {/* Video placeholder */}
        <div className="relative aspect-video bg-ink">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-medium text-muted-ink">
              camera embed goes here
            </span>
          </div>

          {/* LIVE badge */}
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-destructive/90 px-3 py-1 text-xs font-semibold text-surface">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-surface opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-surface" />
            </span>
            LIVE
          </div>

          {/* Watching count */}
          <div className="absolute right-4 top-4 rounded-full bg-ink/60 px-3 py-1 text-xs font-medium text-surface backdrop-blur-sm">
            42 watching
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <span className="text-sm font-medium text-ink">
            {kennelConfig.litterName} · {kennelConfig.litterDetails}
          </span>
          <button
            type="button"
            className="rounded-full bg-accent-gold px-4 py-2 text-sm font-medium text-surface transition-opacity hover:opacity-90"
          >
            Reserve a pup
          </button>
        </div>
      </div>
    </section>
  )
}
