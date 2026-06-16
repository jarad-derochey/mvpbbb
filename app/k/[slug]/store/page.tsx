import { getKennelBySlug } from "@/lib/tenant/resolve"
import { getProducts, formatPrice } from "@/lib/tenant/data"
import { resolveTheme } from "@/lib/tenant/config"
import { notFound } from "next/navigation"
import { ReserveDialog } from "@/components/tenant/reserve-dialog"

const KIND_LABEL: Record<string, string> = {
  puppy: "Puppy",
  stud: "Stud Service",
  breeding: "Breeding",
  other: "Listing",
}

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const kennel = await getKennelBySlug(slug)
  if (!kennel) notFound()

  const theme = resolveTheme(kennel.config)
  const products = await getProducts(kennel.id)

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-heading text-3xl font-black">Available Pups & Services</h1>
      <p className="mt-2 max-w-xl text-[var(--t-ink)]/60">
        Reserve directly. Every pup is raised on live cam with full health records.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => {
          const available = p.status === "available"
          return (
            <div key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-[var(--t-surface)]">
              <div className="aspect-[4/3] bg-[var(--t-bg)]" />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[var(--t-ink)]/40">
                    {KIND_LABEL[p.kind] ?? p.kind}
                  </span>
                  <span
                    className="ml-auto rounded-full px-2 py-0.5 text-xs font-semibold capitalize"
                    style={{
                      backgroundColor: available ? `${theme.accent}22` : "#00000010",
                      color: available ? theme.accent : undefined,
                    }}
                  >
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-2 font-heading text-lg font-bold">{p.name}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-[var(--t-ink)]/60">{p.description}</p>
                <p className="mt-4 font-heading text-xl font-black">{formatPrice(p.priceCents)}</p>
                <ReserveDialog
                  slug={slug}
                  productId={p.id}
                  productName={p.name}
                  accent={theme.accent}
                  disabled={!available}
                />
              </div>
            </div>
          )
        })}
      </div>
    </main>
  )
}
