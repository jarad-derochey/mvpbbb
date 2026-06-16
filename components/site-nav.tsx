import { kennelConfig } from '@/lib/kennel-config'

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-heading text-xl font-black tracking-tight text-ink"
        >
          {kennelConfig.logoText}
        </a>
        <div className="flex items-center gap-3 sm:gap-6">
          <a
            href="#live"
            className="hidden text-sm font-medium text-muted-ink transition-colors hover:text-ink sm:inline"
          >
            Live Cam
          </a>
          <a
            href="#features"
            className="hidden text-sm font-medium text-muted-ink transition-colors hover:text-ink sm:inline"
          >
            Founding Program
          </a>
          <a
            href="/shop"
            className="hidden text-sm font-medium text-muted-ink transition-colors hover:text-ink sm:inline"
          >
            Shop
          </a>
          <a
            href="/commerce"
            className="hidden text-sm font-medium text-muted-ink transition-colors hover:text-ink sm:inline"
          >
            Commerce
          </a>
          <button
            type="button"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-surface transition-opacity hover:opacity-90"
          >
            Create your kennel
          </button>
        </div>
      </nav>
    </header>
  )
}
