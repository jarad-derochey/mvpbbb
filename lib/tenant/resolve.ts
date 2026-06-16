import { db } from "@/lib/db"
import { kennels } from "@/lib/db/schema"
import { eq, or } from "drizzle-orm"
import type { KennelConfig } from "./config"
import { cache } from "react"

export type Kennel = typeof kennels.$inferSelect & { config: KennelConfig }

// Resolve a tenant by slug. This is the demo path (/k/[slug]). The same
// function backs subdomain resolution later: [slug].mvpbullies.com just
// passes its first label here.
export const getKennelBySlug = cache(async (slug: string): Promise<Kennel | null> => {
  const rows = await db.select().from(kennels).where(eq(kennels.slug, slug)).limit(1)
  return (rows[0] as Kennel) ?? null
})

// Resolve a tenant by hostname — supports both the subdomain end-state and
// custom vanity domains. Strips the platform apex to read the subdomain label.
export const getKennelByHost = cache(async (host: string): Promise<Kennel | null> => {
  const clean = host.split(":")[0].toLowerCase()
  // Custom vanity domain match first (e.g. ironkennels.com).
  const byDomain = await db
    .select()
    .from(kennels)
    .where(or(eq(kennels.customDomain, clean), eq(kennels.customDomain, `www.${clean}`)))
    .limit(1)
  if (byDomain[0]) return byDomain[0] as Kennel

  // Otherwise treat the first label as the slug: ironline.mvpbullies.com -> ironline
  const label = clean.split(".")[0]
  if (!label) return null
  return getKennelBySlug(label)
})

export const listKennels = cache(async (): Promise<Kennel[]> => {
  return (await db.select().from(kennels).orderBy(kennels.createdAt)) as Kennel[]
})
