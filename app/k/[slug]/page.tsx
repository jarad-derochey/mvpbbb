import { getKennelBySlug } from "@/lib/tenant/resolve"
import { getCams, getProducts, formatPrice } from "@/lib/tenant/data"
import { getStream } from "@/lib/services/mux"
import { resolveTheme } from "@/lib/tenant/config"
import { HlsPlayer } from "@/components/tenant/hls-player"
import { notFound } from "next/navigation"
import Link from "next/link"

export default async function KennelHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const kennel = await getKennelBySlug(slug)
  if (!kennel) notFound()

  const cfg = kennel.config
  const theme = resolveTheme(cfg)
  const [cams, allProducts] = await Promise.all([getCams(kennel.id, true), getProducts(kennel.id)])
  const heroCam = cams[0] ? await getStream(cams[0].playbackId!) : null
  const featured = allProducts.filter((p) => p.kind === "puppy").slice(0, 3)

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white"
              style={{ backgroundColor: theme.accent }}
            >
              {cfg.breed ?? "Premier Kennel"}
            </span>
            <h1 className="mt-6 text-balance font-heading text-5xl font-black leading-[1.05]">
              {cfg.heroHeadline ?? kennel.name}
            </h1>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-[var(--t-ink)]/70">
              {cfg.heroSub ?? kennel.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/k/${slug}/store`}
                className="rounded-full px-6 py-3 text-sm font-semibold text-white"
                style={{ backgroundColor: theme.accent }}
              >
                See available pups
              </Link>
              <Link
                href={`/k/${slug}/cams`}
                className="rounded-full border border-[var(--t-ink)]/20 px-6 py-3 text-sm font-semibold"
              >
                Watch live cams
              </Link>
            </div>
          </div>

          {/* Floating live cam card */}
          <div className="rounded-2xl border border-black/10 bg-[var(--t-surface)] p-3 shadow-xl">
            <div className="flex items-center justify-between px-2 py-1.5">
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--t-ink)]/60">
                <span className="flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                </span>
                LIVE · {cams[0]?.label ?? "Kennel Cam"}
              </div>
              <span className="text-xs text-[var(--t-ink)]/50">42 watching</span>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl bg-ink">
              {heroCam ? (
                <HlsPlayer src={heroCam.hlsUrl} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-white/50">
                  Camera coming online
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured pups */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex items-end justify-between">
            <h2 className="font-heading text-2xl font-bold">Available now</h2>
            <Link href={`/k/${slug}/store`} className="text-sm font-semibold" style={{ color: theme.accent }}>
              View all →
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <Link
                key={p.id}
                href={`/k/${slug}/store`}
                className="group overflow-hidden rounded-xl border border-black/10 bg-[var(--t-surface)]"
              >
                <div className="aspect-[4/3] bg-[var(--t-bg)]" />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold">{p.name}</h3>
                    <span
                      className="rounded-full px-2 py-0.5 text-xs font-semibold capitalize"
                      style={{
                        backgroundColor: p.status === "available" ? `${theme.accent}22` : "#00000010",
                        color: p.status === "available" ? theme.accent : undefined,
                      }}
                    >
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--t-ink)]/60">{p.description}</p>
                  <p className="mt-3 font-heading text-lg font-black">{formatPrice(p.priceCents)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Trust band */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 rounded-2xl bg-ink p-8 text-white sm:grid-cols-3">
          {[
            { t: "Watch them grow up live", d: "24/7 cams from whelping room to pickup day." },
            { t: "Vet-backed & health-tracked", d: "Every shot and record on file, plus Pup MD guidance." },
            { t: "Never a missed call", d: "Questions answered day or night by our team and voice agent." },
          ].map((f) => (
            <div key={f.t}>
              <h3 className="font-heading text-lg font-bold">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{f.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
