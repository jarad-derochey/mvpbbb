import { getKennelBySlug } from "@/lib/tenant/resolve"
import { resolveTheme } from "@/lib/tenant/config"
import { notFound } from "next/navigation"
import { TenantNav } from "@/components/tenant/tenant-nav"
import type { ReactNode } from "react"

export default async function TenantLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const kennel = await getKennelBySlug(slug)
  if (!kennel) notFound()

  const theme = resolveTheme(kennel.config)
  const features = kennel.config.features ?? {}

  // Inject the tenant's brand colors as CSS variables, scoped to this subtree.
  const styleVars = {
    "--t-accent": theme.accent,
    "--t-ink": theme.ink,
    "--t-bg": theme.bg,
    "--t-surface": theme.surface,
  } as React.CSSProperties

  return (
    <div style={styleVars} className="min-h-screen bg-[var(--t-bg)] text-[var(--t-ink)]">
      <TenantNav
        slug={slug}
        name={kennel.config.logoText ?? kennel.name}
        features={features}
      />
      {children}
    </div>
  )
}
