import { db } from "@/lib/db"
import { leads } from "@/lib/db/schema"
import { desc } from "drizzle-orm"

type LeadRow = typeof leads.$inferSelect

// Curated rows so the CRM view is alive in demos and environments without a
// database — same pattern as the service adapters' mock branches.
const DEMO_LEADS: LeadRow[] = [
  {
    id: 1,
    kennelId: "demo",
    name: "Marcus Reed",
    email: "marcus@example.com",
    phone: "(214) 555-0148",
    channel: "web",
    intent: "Wants a male blue tri pup",
    message: "Saw the blue litter on the live cam — is the biggest male still available?",
    status: "new",
    productId: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    id: 2,
    kennelId: "demo",
    name: "Dana Whitfield",
    email: "dana@example.com",
    phone: null,
    channel: "email",
    intent: "Lilac female, flexible timing",
    message: "Promised a deposit last week, gone quiet since.",
    status: "contacted",
    productId: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26),
  },
  {
    id: 3,
    kennelId: "demo",
    name: "J. Alvarez",
    email: null,
    phone: "(469) 555-0102",
    channel: "sms",
    intent: "Stud service inquiry",
    message: "Looking for a proven lilac stud, willing to travel.",
    status: "new",
    productId: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 49),
  },
  {
    id: 4,
    kennelId: "demo",
    name: "Tasha Brooks",
    email: "tasha@example.com",
    phone: "(972) 555-0173",
    channel: "social",
    intent: "Reserved — Blue Tri male #2",
    message: "Deposit received, wants weekly cam updates.",
    status: "reserved",
    productId: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 90),
  },
]

const STATUS_STYLES: Record<string, string> = {
  new: "bg-accent-gold/15 text-accent-gold",
  contacted: "bg-sky-500/15 text-sky-400",
  reserved: "bg-violet-500/15 text-violet-400",
  won: "bg-emerald-500/15 text-emerald-400",
  lost: "bg-border text-muted-ink",
}

export async function CrmTab() {
  let rows: LeadRow[] = []
  let demo = false
  try {
    rows = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(50)
  } catch {
    demo = true
  }
  if (rows.length === 0) {
    rows = DEMO_LEADS
    demo = true
  }

  return (
    <div>
      {demo && (
        <p className="mb-4 inline-block rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-xs font-medium text-accent-gold">
          Demo data — live leads appear here as buyers submit the store form
        </p>
      )}
      <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-ink">
              <th className="px-5 py-3 font-medium">Buyer</th>
              <th className="px-5 py-3 font-medium">Contact</th>
              <th className="px-5 py-3 font-medium">Intent / message</th>
              <th className="px-5 py-3 font-medium">Channel</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((lead) => (
              <tr key={lead.id} className="border-b border-border/60 last:border-0">
                <td className="px-5 py-4 font-medium text-ink">{lead.name ?? "—"}</td>
                <td className="px-5 py-4 text-muted-ink">
                  <div>{lead.email ?? ""}</div>
                  <div>{lead.phone ?? ""}</div>
                </td>
                <td className="max-w-xs px-5 py-4 text-muted-ink">
                  {lead.intent && <div className="font-medium text-ink">{lead.intent}</div>}
                  <div className="truncate">{lead.message ?? ""}</div>
                </td>
                <td className="px-5 py-4 capitalize text-muted-ink">{lead.channel}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLES[lead.status] ?? STATUS_STYLES.lost}`}
                  >
                    {lead.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
