import { streamText, convertToModelMessages, type UIMessage } from "ai"
import { retrieve } from "@/lib/pupmd/retrieve"
import { getKennelBySlug } from "@/lib/tenant/resolve"

export const maxDuration = 30

function getText(msg: UIMessage): string {
  if (!msg.parts || !Array.isArray(msg.parts)) return ""
  return msg.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("")
}

export async function POST(req: Request) {
  const { messages, slug }: { messages: UIMessage[]; slug?: string } = await req.json()

  const lastUser = [...messages].reverse().find((m) => m.role === "user")
  const query = lastUser ? getText(lastUser) : ""

  // Retrieve curated KB context for THIS question.
  const articles = await retrieve(query, 3)
  const kennel = slug ? await getKennelBySlug(slug) : null
  const vet = kennel?.config.vetHandoff

  const knowledge = articles.length
    ? articles
        .map(
          (a) =>
            `### ${a.title} [${a.severity.toUpperCase()}]\n${a.body}${a.videoUrl ? `\nVideo: ${a.videoUrl}` : ""}`,
        )
        .join("\n\n")
    : "No specific article matched. Answer from general, conservative canine-care knowledge and lean toward recommending a vet."

  const vetBlock = vet
    ? `This kennel's partner vet for handoff:\n- Clinic: ${vet.clinicName ?? "n/a"}\n- Vet: ${vet.vetName ?? "n/a"}\n- Phone: ${vet.phone ?? "n/a"}\n- Emergency: ${vet.emergencyPhone ?? "n/a"}\n${vet.notes ? `- Notes: ${vet.notes}` : ""}`
    : "No partner vet is configured for this kennel; recommend the buyer's own veterinarian or nearest emergency clinic."

  const system = `You are Pup MD, the calm, knowledgeable canine-health assistant for ${kennel?.name ?? "a premium dog breeder"}. You support new and prospective puppy owners.

YOUR JOB:
1. Triage the concern using the KNOWLEDGE below. Lead with the single most important action.
2. For anything EMERGENCY or URGENT, say so plainly in the first sentence and give immediate steps, then direct them to the vet contact below.
3. De-escalate anxiety: many first-time owners panic over normal puppy behavior. Reassure when it's genuinely normal, but never minimize real red flags.
4. ALWAYS clarify you are not a substitute for a veterinarian. Hand off to the kennel's real vet for diagnosis, prescriptions, and emergencies.

TONE: warm, plain-spoken, confident, concise. Short paragraphs and clear steps. No fluff.

KNOWLEDGE (retrieved for this question):
${knowledge}

VET HANDOFF:
${vetBlock}

If the situation is an emergency, end with: "Call the vet now: <phone>." using the contact above.`

  const result = streamText({
    model: "openai/gpt-5-mini",
    system,
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}
