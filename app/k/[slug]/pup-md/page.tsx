import { getKennelBySlug } from "@/lib/tenant/resolve"
import { resolveTheme } from "@/lib/tenant/config"
import { notFound } from "next/navigation"
import { PupMdChat } from "@/components/tenant/pup-md-chat"

export default async function PupMdPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const kennel = await getKennelBySlug(slug)
  if (!kennel) notFound()

  const theme = resolveTheme(kennel.config)
  const vet = kennel.config.vetHandoff

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white"
          style={{ backgroundColor: theme.accent }}
        >
          Pup MD
        </span>
        <h1 className="mt-4 font-heading text-3xl font-black">Your around-the-clock puppy health guide</h1>
        <p className="mx-auto mt-2 max-w-xl text-[var(--t-ink)]/60">
          Ask anything about your pup&apos;s health, behavior, or care. Pup MD triages the urgent stuff and hands
          you off to {vet?.clinicName ? vet.clinicName : "your vet"} when it matters.
        </p>
      </div>

      <div className="mt-8">
        <PupMdChat slug={slug} accent={theme.accent} vetName={vet?.clinicName} vetPhone={vet?.phone} />
      </div>
    </main>
  )
}
