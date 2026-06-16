"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { KennelConfig } from "@/lib/tenant/config"

export function TenantNav({
  slug,
  name,
  features,
}: {
  slug: string
  name: string
  features: NonNullable<KennelConfig["features"]>
}) {
  const pathname = usePathname()
  const base = `/k/${slug}`

  const links = [
    { href: base, label: "Home", show: true },
    { href: `${base}/cams`, label: "Live Cams", show: features.cams !== false },
    { href: `${base}/store`, label: "Available Pups", show: features.store !== false },
    { href: `${base}/pup-md`, label: "Pup MD", show: features.pupmd !== false },
  ].filter((l) => l.show)

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[var(--t-surface)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href={base} className="font-heading text-lg font-black tracking-tight">
          {name}
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  active ? "bg-[var(--t-accent)] text-white" : "text-[var(--t-ink)]/70 hover:text-[var(--t-ink)]"
                }`}
              >
                {l.label}
              </Link>
            )
          })}
          <Link
            href={`${base}/store`}
            className="ml-2 rounded-full bg-[var(--t-ink)] px-4 py-1.5 text-sm font-semibold text-white"
          >
            Reserve a pup
          </Link>
        </nav>
      </div>
    </header>
  )
}
