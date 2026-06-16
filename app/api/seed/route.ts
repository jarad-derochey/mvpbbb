import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import {
  kennels,
  litters,
  products,
  camSources,
  leads,
  healthRecords,
  pupmdArticles,
  user as userTable,
} from "@/lib/db/schema"
import { PUPMD_SEED } from "@/lib/pupmd/seed-data"
import type { KennelConfig } from "@/lib/tenant/config"
import { eq } from "drizzle-orm"

// Mux sample playback IDs (public test streams) used as stand-in live cams
// until the kennel's real hardware is wired in.
const SAMPLE_PLAYBACK = "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe"
const SAMPLE_PLAYBACK_2 = "qxb01i6T202018GFS02vp9RIe01icTcDCjVzQpmaB00CUisJ4"

const OWNER = {
  email: "owner@mvpbullies.com",
  password: "demo-kennel-2026",
  name: "Marcus Vale",
}

export async function POST() {
  return seed()
}
export async function GET() {
  return seed()
}

async function seed() {
  // 1) Owner via Better Auth (proper password hashing). Idempotent.
  let ownerId: string
  const existing = await db.select().from(userTable).where(eq(userTable.email, OWNER.email)).limit(1)
  if (existing[0]) {
    ownerId = existing[0].id
  } else {
    await auth.api.signUpEmail({
      body: { email: OWNER.email, password: OWNER.password, name: OWNER.name },
    })
    const created = await db.select().from(userTable).where(eq(userTable.email, OWNER.email)).limit(1)
    ownerId = created[0].id
  }

  // 2) Pup MD knowledge base (shared across tenants).
  for (const a of PUPMD_SEED) {
    await db.insert(pupmdArticles).values(a).onConflictDoNothing()
  }

  // 3) Two demo kennels (the "stamp" in action).
  const ironConfig: KennelConfig = {
    breed: "American Bully",
    logoText: "Iron Line Bullies",
    heroHeadline: "Champion American Bullies, raised in the light.",
    heroSub: "Watch your pup grow up live, around the clock. Health-tracked, vet-backed, and never a missed call.",
    theme: { accent: "#c8852b", ink: "#0b0c0e", bg: "#f6f7f9", surface: "#ffffff" },
    contact: {
      email: "hello@ironlinebullies.com",
      phone: "(555) 014-2278",
      city: "Dallas",
      state: "TX",
    },
    vetHandoff: {
      clinicName: "Lone Star Veterinary Clinic",
      vetName: "Dr. Patel",
      phone: "(555) 700-1180",
      emergencyPhone: "(555) 700-9111",
      notes: "Iron Line clients get priority booking. Mention the kennel name.",
    },
    features: { cams: true, store: true, pupmd: true, voiceAgent: true },
  }

  const valleyConfig: KennelConfig = {
    breed: "French Bulldog",
    logoText: "Valley Frenchies",
    heroHeadline: "Boutique French Bulldogs, transparently raised.",
    heroSub: "Live nursery cams, full health records, and a vet hotline for every family we place.",
    theme: { accent: "#2f7d6b", ink: "#11201c", bg: "#f4f7f5", surface: "#ffffff" },
    contact: { email: "team@valleyfrenchies.com", phone: "(555) 660-3321", city: "Denver", state: "CO" },
    vetHandoff: { clinicName: "Front Range Animal Hospital", vetName: "Dr. Owens", phone: "(555) 882-4410" },
    features: { cams: true, store: true, pupmd: true, voiceAgent: false },
  }

  await db
    .insert(kennels)
    .values([
      {
        id: "knl_ironline",
        ownerId,
        slug: "ironline",
        name: "Iron Line Bullies",
        tagline: "Champion American Bullies, raised in the light.",
        config: ironConfig,
        plan: "founding",
      },
      {
        id: "knl_valley",
        ownerId,
        slug: "valley",
        name: "Valley Frenchies",
        tagline: "Boutique French Bulldogs, transparently raised.",
        config: valleyConfig,
        plan: "founding",
      },
    ])
    .onConflictDoNothing()

  // 4) Litters
  await db
    .insert(litters)
    .values([
      {
        id: "lit_iron_spring",
        kennelId: "knl_ironline",
        name: "Zeus x Athena — Spring '26",
        sire: "GRCH Zeus",
        dam: "Athena",
        bornAt: new Date("2026-04-02"),
        status: "whelped",
        notes: "7 pups, all thriving. Exotic tri line.",
      },
      {
        id: "lit_valley_winter",
        kennelId: "knl_valley",
        name: "Coco x Bleu — Winter Litter",
        sire: "Bleu",
        dam: "Coco",
        expectedAt: new Date("2026-07-15"),
        status: "planned",
      },
    ])
    .onConflictDoNothing()

  // 5) Store listings — the 4 high-target, concise cut-and-drive products.
  await db
    .insert(products)
    .values([
      {
        id: "prod_iron_1",
        kennelId: "knl_ironline",
        litterId: "lit_iron_spring",
        kind: "puppy",
        name: "Blue Tri Male — 'Titan'",
        description: "Thick, blocky exotic male. Champion sired. Health-tested parents.",
        priceCents: 650000,
        status: "available",
        metadata: { sex: "male", color: "blue tri", dob: "2026-04-02" },
      },
      {
        id: "prod_iron_2",
        kennelId: "knl_ironline",
        litterId: "lit_iron_spring",
        kind: "puppy",
        name: "Lilac Female — 'Nova'",
        description: "Compact lilac female, sweet temperament, show potential.",
        priceCents: 750000,
        status: "reserved",
        metadata: { sex: "female", color: "lilac", dob: "2026-04-02" },
      },
      {
        id: "prod_iron_stud",
        kennelId: "knl_ironline",
        kind: "stud",
        name: "Stud Service — GRCH Zeus",
        description: "Proven producer. Exotic blue tri. Health panel available on request.",
        priceCents: 350000,
        status: "available",
        metadata: { color: "blue tri", titles: "GRCH" },
      },
      {
        id: "prod_valley_1",
        kennelId: "knl_valley",
        kind: "puppy",
        name: "Fluffy Frenchie Male — 'Biscuit'",
        description: "Rare fluffy carrier, vet-checked, raised on live cam.",
        priceCents: 480000,
        status: "available",
        metadata: { sex: "male", color: "fawn", dob: "2026-03-10" },
      },
    ])
    .onConflictDoNothing()

  // 6) Cam sources (Mux sample streams stand in for kennel hardware)
  await db
    .insert(camSources)
    .values([
      { id: "cam_iron_whelp", kennelId: "knl_ironline", label: "Whelping Room", playbackId: SAMPLE_PLAYBACK, sortOrder: 0 },
      { id: "cam_iron_play", kennelId: "knl_ironline", label: "Puppy Play Yard", playbackId: SAMPLE_PLAYBACK_2, sortOrder: 1 },
      { id: "cam_valley_nursery", kennelId: "knl_valley", label: "Nursery Cam", playbackId: SAMPLE_PLAYBACK, sortOrder: 0 },
    ])
    .onConflictDoNothing()

  // 7) Health records
  await db
    .insert(healthRecords)
    .values([
      {
        id: "hr_1",
        kennelId: "knl_ironline",
        subjectType: "litter",
        subjectId: "lit_iron_spring",
        recordType: "vaccination",
        title: "DHPP — 1st round",
        detail: "Administered to all 7 pups.",
        performedAt: new Date("2026-05-14"),
        nextDueAt: new Date("2026-06-04"),
      },
      {
        id: "hr_2",
        kennelId: "knl_ironline",
        subjectType: "litter",
        subjectId: "lit_iron_spring",
        recordType: "deworming",
        title: "Deworming — 6 week",
        performedAt: new Date("2026-05-14"),
      },
    ])
    .onConflictDoNothing()

  // 8) Sample leads for the inbox (guard against duplicates on re-seed)
  const existingLeads = await db.select({ id: leads.id }).from(leads).limit(1)
  if (!existingLeads[0])
  await db
    .insert(leads)
    .values([
      {
        kennelId: "knl_ironline",
        name: "Jess T.",
        email: "jess@example.com",
        phone: "(555) 222-1000",
        channel: "call",
        intent: "Wants a blue tri male, ready to deposit",
        message: "Saw Titan on the live cam — is he still available?",
        status: "new",
        productId: "prod_iron_1",
      },
      {
        kennelId: "knl_ironline",
        name: "Marco D.",
        email: "marco@example.com",
        channel: "web",
        intent: "Stud inquiry for blue line female",
        message: "Interested in Zeus stud service. What's the process?",
        status: "contacted",
      },
      {
        kennelId: "knl_valley",
        name: "Priya R.",
        email: "priya@example.com",
        channel: "sms",
        intent: "Fluffy frenchie, family with kids",
        message: "Is Biscuit good with children?",
        status: "new",
        productId: "prod_valley_1",
      },
    ])
    .onConflictDoNothing()

  return NextResponse.json({
    ok: true,
    owner: { email: OWNER.email, password: OWNER.password },
    kennels: ["/k/ironline", "/k/valley"],
    pupmdArticles: PUPMD_SEED.length,
  })
}
