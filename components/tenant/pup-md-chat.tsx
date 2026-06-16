"use client"

import { useState } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"

const SUGGESTIONS = [
  "My 8-week-old puppy is wobbly, cold, and won't eat — what do I do?",
  "Unvaccinated pup has bloody diarrhea and is vomiting. Help!",
  "New puppy cried all night and skipped breakfast. Is something wrong?",
  "When does my puppy need its shots?",
]

export function PupMdChat({
  slug,
  accent,
  vetName,
  vetPhone,
}: {
  slug: string
  accent: string
  vetName?: string
  vetPhone?: string
}) {
  const [input, setInput] = useState("")
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/pup-md",
      prepareSendMessagesRequest: ({ messages }) => ({ body: { messages, slug } }),
    }),
  })

  const busy = status === "streaming" || status === "submitted"

  function submit(text: string) {
    const t = text.trim()
    if (!t || busy) return
    sendMessage({ text: t })
    setInput("")
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-[var(--t-surface)]">
      <div className="flex h-[28rem] flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.length === 0 && (
            <div className="space-y-3">
              <p className="text-sm text-[var(--t-ink)]/50">Try one of these:</p>
              <div className="grid gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => submit(s)}
                    className="rounded-xl border border-black/10 px-4 py-3 text-left text-sm transition-colors hover:border-black/20"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => {
            const text = m.parts
              .filter((p): p is { type: "text"; text: string } => p.type === "text")
              .map((p) => p.text)
              .join("")
            const isUser = m.role === "user"
            return (
              <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    isUser ? "text-white" : "bg-[var(--t-bg)] text-[var(--t-ink)]"
                  }`}
                  style={isUser ? { backgroundColor: accent } : undefined}
                >
                  {text}
                </div>
              </div>
            )
          })}

          {status === "submitted" && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-[var(--t-bg)] px-4 py-2.5 text-sm text-[var(--t-ink)]/50">
                Pup MD is thinking…
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            submit(input)
          }}
          className="flex items-center gap-2 border-t border-black/10 p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe what's going on with your pup…"
            className="flex-1 rounded-full border border-black/10 bg-[var(--t-bg)] px-4 py-2.5 text-sm outline-none focus:border-black/30"
          />
          <button
            type="submit"
            disabled={busy}
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            style={{ backgroundColor: accent }}
          >
            Ask
          </button>
        </form>
      </div>

      {vetPhone && (
        <div className="border-t border-black/10 bg-[var(--t-bg)] px-5 py-3 text-xs text-[var(--t-ink)]/60">
          Emergency? Pup MD is not a substitute for a vet. Call {vetName ?? "your vet"}: <strong>{vetPhone}</strong>
        </div>
      )}
    </div>
  )
}
