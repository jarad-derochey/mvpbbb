import { kennelConfig } from '@/lib/kennel-config'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <span className="font-heading text-base font-bold text-ink">
          {kennelConfig.kennelName}
        </span>
        <div className="flex items-center gap-6 text-sm text-muted-ink">
          <span>
            © {new Date().getFullYear()} {kennelConfig.kennelName}
          </span>
          <a href="#" className="transition-colors hover:text-ink">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-ink">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  )
}
