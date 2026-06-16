import { db } from "@/lib/db"
import { products, camSources, litters, healthRecords, leads, messages } from "@/lib/db/schema"
import { and, asc, desc, eq } from "drizzle-orm"
import { cache } from "react"

export const getProducts = cache(async (kennelId: string) => {
  return db.select().from(products).where(eq(products.kennelId, kennelId)).orderBy(asc(products.createdAt))
})

export const getCams = cache(async (kennelId: string, publicOnly = false) => {
  const where = publicOnly
    ? and(eq(camSources.kennelId, kennelId), eq(camSources.isPublic, true))
    : eq(camSources.kennelId, kennelId)
  return db.select().from(camSources).where(where).orderBy(asc(camSources.sortOrder))
})

export const getLitters = cache(async (kennelId: string) => {
  return db.select().from(litters).where(eq(litters.kennelId, kennelId)).orderBy(desc(litters.createdAt))
})

export const getHealthRecords = cache(async (kennelId: string) => {
  return db.select().from(healthRecords).where(eq(healthRecords.kennelId, kennelId)).orderBy(desc(healthRecords.performedAt))
})

export const getLeads = cache(async (kennelId: string) => {
  return db.select().from(leads).where(eq(leads.kennelId, kennelId)).orderBy(desc(leads.createdAt))
})

export const getMessages = cache(async (kennelId: string) => {
  return db.select().from(messages).where(eq(messages.kennelId, kennelId)).orderBy(desc(messages.createdAt))
})

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    cents / 100,
  )
}
