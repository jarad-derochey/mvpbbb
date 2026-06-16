import type { ProductMeta } from '@/lib/shop-config'
import { cn } from '@/lib/utils'

type HudFrameProps = {
  meta?: ProductMeta
  label?: string
  line1?: string
  line2?: string
  children: React.ReactNode
  className?: string
  /** index marker shown on the right rail, e.g. "01" */
  index?: string
}

/**
 * The terminal / heads-up-display frame that wraps every product image in the
 * Dopler aesthetic: corner brackets, a top status bar, a right-side scrub rail
 * and an optional metadata footer.
 */
export function HudFrame({
  meta,
  label,
  line1,
  line2,
  children,
  className,
  index = '01',
}: HudFrameProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-md border border-white/10 bg-[#08090b]',
        className,
      )}
    >
      {/* top status bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3 font-mono text-[9px] tracking-[0.18em] text-white/45">
        <span className="flex items-center gap-2">
          <span className="text-white/30">+</span>
          <span className="hidden sm:inline">
            JOURNAL OF THE UNIVERSE
            <br />
            PRODUCT ARCHIVE
          </span>
        </span>
        <span className="hidden items-center gap-1 md:flex">
          {'· 7 ·'}
          <span className="inline-block h-px w-10 bg-white/20" />
          {'· · ·'}
        </span>
        <span className="flex items-center gap-3">
          <span>v2.7.4</span>
          <span className="flex items-center gap-1">
            <span className="inline-block size-1.5 rounded-full bg-white/70" />
            ONLINE
          </span>
          <span className="text-white/30">+</span>
        </span>
      </div>

      {/* corner brackets */}
      <span className="pointer-events-none absolute left-3 top-10 z-20 size-3 border-l border-t border-white/25" />
      <span className="pointer-events-none absolute right-3 top-10 z-20 size-3 border-r border-t border-white/25" />
      <span className="pointer-events-none absolute bottom-12 left-3 z-20 size-3 border-b border-l border-white/25" />
      <span className="pointer-events-none absolute bottom-12 right-3 z-20 size-3 border-b border-r border-white/25" />

      {/* product label */}
      {(label || line1) && (
        <div className="pointer-events-none absolute left-5 top-16 z-20 font-mono text-white/80">
          {label && (
            <div className="text-[9px] tracking-[0.2em] text-white/40">
              {label}
            </div>
          )}
          {line1 && (
            <div className="mt-2 text-[13px] tracking-[0.12em]">{line1}</div>
          )}
          {line2 && (
            <div className="text-[13px] tracking-[0.12em]">{line2}</div>
          )}
        </div>
      )}

      {/* right scrub rail */}
      <div className="pointer-events-none absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 font-mono text-[9px] text-white/40 sm:flex">
        <span>{index}</span>
        <span className="my-1 inline-block h-24 w-px bg-gradient-to-b from-white/40 via-white/10 to-transparent" />
        <span>04</span>
      </div>

      {/* image */}
      <div className="relative z-10 flex aspect-square items-center justify-center p-6">
        {children}
      </div>

      {/* metadata footer */}
      {meta && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 grid grid-cols-3 gap-y-3 px-5 py-4 font-mono text-[8px] tracking-[0.14em] text-white/40 sm:grid-cols-6">
          <MetaCell k="ID" v={meta.id} />
          <MetaCell k="TYPE" v={meta.type} />
          <MetaCell k="CLASS" v={meta.class} />
          <MetaCell k="RELEASE" v={meta.release} />
          <MetaCell k="STATUS" v={meta.status} />
          <MetaCell k="EDITION" v={meta.edition} />
        </div>
      )}
    </div>
  )
}

function MetaCell({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-white/25">{k}</span>
      <span className="text-white/55">{v}</span>
    </div>
  )
}
