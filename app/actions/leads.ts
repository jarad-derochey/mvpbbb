"use server"

import { db } from "@/lib/db"
import { leads, messages } from "@/lib/db/schema"
import { sendEmail } from "@/lib/services/brevo"
import { getKennelBySlug } from "@/lib/tenant/resolve"
import { revalidatePath } from "next/cache"

// Public lead capture from a kennel store/contact form. No auth — this is a
// buyer reaching out. Scoped to the resolved kennel, never trusts a raw id.
export async function captureLead(formData: FormData) {
  const slug = String(formData.get("slug") ?? "")
  const kennel = await getKennelBySlug(slug)
  if (!kennel) return { ok: false, error: "Kennel not found" }

  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()
  const productId = String(formData.get("productId") ?? "") || null

  if (!email && !phone) return { ok: false, error: "Add an email or phone so we can reach you." }

  const inserted = await db
    .insert(leads)
    .values({
      kennelId: kennel.id,
      name: name || null,
      email: email || null,
      phone: phone || null,
      channel: "web",
      message: message || null,
      productId,
      status: "new",
    })
    .returning({ id: leads.id })

  const leadId = inserted[0]?.id

  // Auto-acknowledge the buyer (Brevo mock-safe) — "never miss a lead".
  if (email) {
    await sendEmail({
      to: email,
      toName: name || undefined,
      subject: `Thanks for reaching out to ${kennel.name}`,
      html: `<p>Hi ${name || "there"},</p><p>We got your message and will be in touch shortly. In the meantime you can watch our pups live and ask Pup MD any care questions.</p><p>— ${kennel.name}</p>`,
    })
    await db.insert(messages).values({
      kennelId: kennel.id,
      leadId,
      direction: "outbound",
      channel: "email",
      body: "Auto-acknowledgement sent to buyer.",
    })
  }

  revalidatePath(`/k/${slug}/store`)
  return { ok: true }
}
