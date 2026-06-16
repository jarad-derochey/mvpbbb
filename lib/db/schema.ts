import { pgTable, text, timestamp, boolean, integer, jsonb, serial } from "drizzle-orm/pg-core"

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
})

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
})

// --- Kennel-OS tenant spine ------------------------------------------------
// A "kennel" IS the tenant. One config row stamps an entire branded site.
// Resolved by slug (path /k/[slug] today, subdomain [slug].mvpbullies.com later)
// or by a custom vanity domain mapped post-sale.

export const kennels = pgTable("kennels", {
  id: text("id").primaryKey(),
  // ownerId scopes every owner-facing query (there is no RLS on Neon).
  ownerId: text("ownerId").notNull(),
  slug: text("slug").notNull().unique(), // ironline -> /k/ironline, ironline.mvpbullies.com
  customDomain: text("customDomain"), // ironkennels.com (mapped post-sale, optional)
  name: text("name").notNull(),
  tagline: text("tagline"),
  // The "stamp": brand, colors, copy, contact, pricing, vet handoff, cam config.
  // Kept as JSON so a kennel can be cloned/edited as one object.
  config: jsonb("config").notNull().default({}),
  plan: text("plan").notNull().default("founding"), // founding | pro | scale
  status: text("status").notNull().default("active"), // active | draft | suspended
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

// Litters group puppies and carry health/whelp metadata.
export const litters = pgTable("litters", {
  id: text("id").primaryKey(),
  kennelId: text("kennelId").notNull(),
  name: text("name").notNull(), // "Zeus x Athena — Spring '26"
  sire: text("sire"),
  dam: text("dam"),
  bornAt: timestamp("bornAt"),
  expectedAt: timestamp("expectedAt"),
  status: text("status").notNull().default("planned"), // planned | whelped | weaning | sold_out
  notes: text("notes"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

// Puppies / breedings / studs all live in the store as "listings".
export const products = pgTable("products", {
  id: text("id").primaryKey(),
  kennelId: text("kennelId").notNull(),
  litterId: text("litterId"), // null for stud service / breeding rights
  kind: text("kind").notNull().default("puppy"), // puppy | breeding | stud | other
  name: text("name").notNull(),
  description: text("description"),
  priceCents: integer("priceCents").notNull().default(0),
  status: text("status").notNull().default("available"), // available | reserved | sold
  imageUrl: text("imageUrl"),
  metadata: jsonb("metadata").notNull().default({}), // sex, color, weight, dob, etc.
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

// Health / vaccination / vet records, attachable to a litter or a puppy.
export const healthRecords = pgTable("health_records", {
  id: text("id").primaryKey(),
  kennelId: text("kennelId").notNull(),
  subjectType: text("subjectType").notNull().default("puppy"), // puppy | litter | dam | sire
  subjectId: text("subjectId"),
  recordType: text("recordType").notNull(), // vaccination | deworming | vet_visit | weight
  title: text("title").notNull(),
  detail: text("detail"),
  performedAt: timestamp("performedAt"),
  nextDueAt: timestamp("nextDueAt"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

// Live cam sources (Mux playback IDs today are mock/sample streams).
export const camSources = pgTable("cam_sources", {
  id: text("id").primaryKey(),
  kennelId: text("kennelId").notNull(),
  label: text("label").notNull(), // "Whelping Room", "Nanny Cam 1"
  provider: text("provider").notNull().default("mux"), // mux
  playbackId: text("playbackId"), // Mux playback id (mock sample for demo)
  status: text("status").notNull().default("live"), // live | offline
  isPublic: boolean("isPublic").notNull().default(true),
  sortOrder: integer("sortOrder").notNull().default(0),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

// Buyer inbox — every lead caught, no matter the channel.
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  kennelId: text("kennelId").notNull(),
  name: text("name"),
  email: text("email"),
  phone: text("phone"),
  channel: text("channel").notNull().default("web"), // web | call | sms | email | social
  intent: text("intent"), // "Wants a male blue tri pup"
  message: text("message"),
  status: text("status").notNull().default("new"), // new | contacted | reserved | won | lost
  productId: text("productId"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

// Comms log — outbound/inbound across Brevo + Hume voice agent.
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  kennelId: text("kennelId").notNull(),
  leadId: integer("leadId"),
  direction: text("direction").notNull().default("outbound"), // inbound | outbound
  channel: text("channel").notNull().default("email"), // email | sms | voice
  body: text("body").notNull(),
  meta: jsonb("meta").notNull().default({}),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

// Pup MD — curated vet knowledge base (RAG corpus pours in here later).
export const pupmdArticles = pgTable("pupmd_articles", {
  id: text("id").primaryKey(),
  category: text("category").notNull(), // emergency | nutrition | behavior | whelping | vaccination
  title: text("title").notNull(),
  body: text("body").notNull(),
  severity: text("severity").notNull().default("info"), // info | caution | urgent | emergency
  videoUrl: text("videoUrl"),
  tags: jsonb("tags").notNull().default([]),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

// Pup MD conversations — buyer/owner Q&A with the vet agent.
export const pupmdConversations = pgTable("pupmd_conversations", {
  id: text("id").primaryKey(),
  kennelId: text("kennelId").notNull(),
  messages: jsonb("messages").notNull().default([]), // [{role, content}]
  escalated: boolean("escalated").notNull().default(false), // handed to real vet
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})
