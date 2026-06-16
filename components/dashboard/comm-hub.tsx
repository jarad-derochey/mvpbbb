"use client"

import { useState } from "react"
import { Mail, MessageSquare, Phone, Send, AlertTriangle, Check, X } from "lucide-react"
import {
  generateSequence,
  lintTone,
  type Channel,
  type ScenarioInput,
  type Touch,
  type TouchStatus,
} from "@/lib/comms/sequence"

const CHANNEL_ICONS: Record<Channel, typeof Mail> = {
  email: Mail,
  text: MessageSquare,
  dm: Send,
  call: Phone,
}

const POSTURE_STYLES: Record<Touch["posture"], string> = {
  calm: "bg-sky-500/15 text-sky-400",
  helpful: "bg-emerald-500/15 text-emerald-400",
  aloof: "bg-violet-500/15 text-violet-400",
  final: "bg-accent-gold/15 text-accent-gold",
}

const STATUS_STYLES: Record<TouchStatus, string> = {
  draft: "bg-border text-muted-ink",
  approved: "bg-emerald-500/15 text-emerald-400",
  sent: "bg-sky-500/15 text-sky-400",
  skipped: "bg-border text-muted-ink line-through",
}

const EMPTY_FORM: ScenarioInput = {
  customerName: "",
  location: "",
  phone: "",
  email: "",
  preferredChannel: "text",
  scenario: "",
  dealRef: "",
}

export function CommHub() {
  const [form, setForm] = useState<ScenarioInput>(EMPTY_FORM)
  const [touches, setTouches] = useState<Touch[] | null>(null)

  function set<K extends keyof ScenarioInput>(key: K, value: ScenarioInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function onGenerate(e: React.FormEvent) {
    e.preventDefault()
    setTouches(generateSequence(form))
  }

  function updateTouch(step: number, patch: Partial<Touch>) {
    setTouches((ts) => ts?.map((t) => (t.step === step ? { ...t, ...patch } : t)) ?? null)
  }

  const inputCls =
    "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-accent-gold"

  return (
    <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
      {/* Who is this? / What happened? */}
      <form onSubmit={onGenerate} className="h-fit rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h3 className="font-heading text-lg font-bold text-ink">Who is this?</h3>
        <div className="mt-4 grid gap-3">
          <input
            required
            className={inputCls}
            placeholder="Customer name"
            value={form.customerName}
            onChange={(e) => set("customerName", e.target.value)}
          />
          <input
            className={inputCls}
            placeholder="Location"
            value={form.location}
            onChange={(e) => set("location", e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              className={inputCls}
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
            <input
              className={inputCls}
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </div>
          <input
            className={inputCls}
            placeholder="Deal / pup / litter (optional)"
            value={form.dealRef}
            onChange={(e) => set("dealRef", e.target.value)}
          />
          <div>
            <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-ink">
              They usually reply by
            </span>
            <div className="flex gap-2">
              {(["email", "text", "dm", "call"] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => set("preferredChannel", ch)}
                  className={`flex-1 rounded-xl border px-2 py-2 text-xs font-medium capitalize transition-colors ${
                    form.preferredChannel === ch
                      ? "border-accent-gold bg-accent-gold/10 text-accent-gold"
                      : "border-border text-muted-ink hover:text-ink"
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        </div>

        <h3 className="mt-6 font-heading text-lg font-bold text-ink">What happened?</h3>
        <textarea
          required
          rows={4}
          className={`${inputCls} mt-3 resize-y`}
          placeholder="e.g. Promised a deposit on the blue tri male last Tuesday, then went completely quiet…"
          value={form.scenario}
          onChange={(e) => set("scenario", e.target.value)}
        />

        <button
          type="submit"
          className="mt-5 w-full rounded-full bg-accent-gold px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          Generate follow-up plan
        </button>
        <p className="mt-3 text-center text-xs text-muted-ink">
          Drafts only — nothing sends without your approval.
        </p>
      </form>

      {/* The plan */}
      <div>
        {!touches ? (
          <div className="flex h-full min-h-64 items-center justify-center rounded-2xl border border-dashed border-border text-sm text-muted-ink">
            Your six-touch plan will appear here.
          </div>
        ) : (
          <ol className="grid gap-4">
            {touches.map((touch) => {
              const Icon = CHANNEL_ICONS[touch.channel]
              const warnings = lintTone(touch.draft)
              return (
                <li key={touch.step} className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-heading text-sm font-bold text-ink">Touch {touch.step}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium capitalize text-ink">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {touch.channel}
                    </span>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-ink">
                      {touch.timing}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${POSTURE_STYLES[touch.posture]}`}
                    >
                      {touch.posture}
                    </span>
                    <span
                      className={`ml-auto rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLES[touch.status]}`}
                    >
                      {touch.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted-ink">{touch.intent}</p>
                  <textarea
                    rows={3}
                    className={`${inputCls} mt-3 resize-y`}
                    value={touch.draft}
                    onChange={(e) => updateTouch(touch.step, { draft: e.target.value, status: "draft" })}
                  />
                  {warnings.map((w) => (
                    <p key={w} className="mt-2 flex items-start gap-1.5 text-xs text-accent-gold">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {w}
                    </p>
                  ))}
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateTouch(touch.step, { status: "approved" })}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3.5 py-1.5 text-xs font-medium text-emerald-400 transition-opacity hover:opacity-80"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateTouch(touch.step, { status: "skipped" })}
                      className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium text-muted-ink transition-opacity hover:opacity-80"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" /> Skip
                    </button>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </div>
  )
}
