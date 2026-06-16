import { getKennelBySlug } from "@/lib/tenant/resolve"
import { getCams } from "@/lib/tenant/data"
import { getStream } from "@/lib/services/mux"
import { HlsPlayer } from "@/components/tenant/hls-player"
import { notFound } from "next/navigation"

export default async function CamsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const kennel = await getKennelBySlug(slug)
  if (!kennel) notFound()

  const cams = await getCams(kennel.id, true)
  const streams = await Promise.all(
    cams.map(async (c) => ({ cam: c, stream: c.playbackId ? await getStream(c.playbackId) : null })),
  )

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-heading text-3xl font-black">Live Cams</h1>
      <p className="mt-2 max-w-xl text-[var(--t-ink)]/60">
        Watch the kennel around the clock. These demo feeds stand in for each kennel&apos;s own cameras once their
        hardware is connected.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {streams.map(({ cam, stream }) => (
          <div key={cam.id} className="overflow-hidden rounded-2xl border border-black/10 bg-[var(--t-surface)]">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2 font-medium">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                </span>
                {cam.label}
              </div>
              <span className="text-xs uppercase tracking-wide text-[var(--t-ink)]/40">{cam.status}</span>
            </div>
            <div className="aspect-video bg-ink">
              {stream ? (
                <HlsPlayer src={stream.hlsUrl} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-white/50">Offline</div>
              )}
            </div>
          </div>
        ))}
        {streams.length === 0 && (
          <p className="text-[var(--t-ink)]/50">No public cameras are live right now.</p>
        )}
      </div>
    </main>
  )
}
