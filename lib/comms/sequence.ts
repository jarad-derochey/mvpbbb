// Communication Hub V1 — the "save the deal" sequence mechanic.
// Deterministic template generation: no LLM or API keys required, so drafts
// always generate (demo-safe, offline-safe). V1 is draft-for-approval only —
// nothing sends. Delivery plugs in later via the Brevo adapter / provider layer.

export type Channel = "email" | "text" | "dm" | "call"
export type TouchStatus = "draft" | "approved" | "sent" | "skipped"
export type Posture = "calm" | "helpful" | "aloof" | "final"

export type ScenarioInput = {
  customerName: string
  location: string
  phone: string
  email: string
  preferredChannel: Channel
  scenario: string
  dealRef: string
}

export type Touch = {
  step: number
  channel: Channel
  timing: string
  intent: string
  posture: Posture
  draft: string
  status: TouchStatus
}

// Reads the scenario for the buyer signal so Touch 1 opens from what the
// buyer did, never from seller anxiety.
function buyerSignalHook(scenario: string, ref: string): string {
  const s = scenario.toLowerCase()
  if (s.includes("deposit"))
    return `You sounded ready to move on the deposit, so I wanted to make sure nothing got lost in the shuffle on my end.`
  if (s.includes("ghost") || s.includes("stopped respond") || s.includes("no response"))
    return `Things went quiet after our last conversation — life gets busy, so no read into it.`
  if (s.includes("price") || s.includes("expensive") || s.includes("cost"))
    return `You mentioned wanting to think the numbers over, which is the right move on a decision like this.`
  if (s.includes("spouse") || s.includes("wife") || s.includes("husband") || s.includes("family"))
    return `You mentioned wanting to talk it over at home first — smart, a pup is a family decision.`
  if (s.includes("think") || s.includes("decide"))
    return `You wanted some time to think it over, and I respect that.`
  return `Picking up where we left off on ${ref}.`
}

export function generateSequence(input: ScenarioInput): Touch[] {
  const first = input.customerName.trim().split(/\s+/)[0] || "there"
  const ref = input.dealRef.trim() || "the pup we talked about"
  const pref = input.preferredChannel
  // Quick-reply touches go to the buyer's normal channel; if they prefer
  // email, text is still the natural nudge channel.
  const nudge: Channel = pref === "email" ? "text" : pref
  const hook = buyerSignalHook(input.scenario, ref)

  return [
    {
      step: 1,
      channel: "email",
      timing: "Day 0",
      intent: "Signal hook — reopen from what the buyer did",
      posture: "calm",
      status: "draft",
      draft: `Hi ${first} — ${hook} Wanted to make sure you have everything you need on ${ref}: recent photos, health records, and the live cam are all ready whenever you are. Happy to answer anything.`,
    },
    {
      step: 2,
      channel: nudge,
      timing: "Day 2",
      intent: "Low-friction yes/no",
      posture: "calm",
      status: "draft",
      draft: `Hey ${first}, quick one — still want me to keep ${ref} earmarked for you? A simple yes or no is all I need, either is completely fine.`,
    },
    {
      step: 3,
      channel: "email",
      timing: "Day 5",
      intent: "Insight / value add — no reference to earlier touches",
      posture: "helpful",
      status: "draft",
      draft: `Hi ${first} — thought of you today. Most new bully owners under-prepare for the first 72 hours home: a fixed sleep spot from night one, same food the pup was weaned on, and visitors kept to zero until day three. It makes the difference between a settled pup and a week of crying. I keep a one-page first-week checklist for my buyers — say the word and I'll send it over.`,
    },
    {
      step: 4,
      channel: pref,
      timing: "Day 8",
      intent: "Light check-in on their timing",
      posture: "calm",
      status: "draft",
      draft: `Hey ${first} — how are things on your end? If your timing shifted, that's no problem at all. It just helps my planning to know where you stand.`,
    },
    {
      step: 5,
      channel: "text",
      timing: "Day 12",
      intent: "Cost of inaction — scarcity, stated as a courtesy",
      posture: "aloof",
      status: "draft",
      draft: `${first}, a heads up as a courtesy — I've had two new inquiries on ${ref} this week. You were first in line, so you hear it from me before anything changes. Want me to hold your spot through Friday?`,
    },
    {
      step: 6,
      channel: "email",
      timing: "Day 16",
      intent: "Honest exit — composed walk-away, door left open",
      posture: "final",
      status: "draft",
      draft: `Hi ${first} — I'm going to release the hold on ${ref} and open it back up to the waitlist. No hard feelings whatsoever; the timing just has to be right on your side, and it may not be right now. It was a pleasure talking with you, and if things line up down the road you know where to find me. Wishing you and your family the best.`,
    },
  ]
}

// Operator guardrail: flags drafts that sound needy, desperate, angry,
// over-explaining, or discount-driven before the breeder approves them.
export function lintTone(text: string): string[] {
  const warnings: string[] = []
  if (/just checking in|just following up/i.test(text))
    warnings.push(`"Just checking in" reads needy — give the touch a reason instead.`)
  if (/sorry (to|for) (bother|trouble|chas|follow)/i.test(text))
    warnings.push("Don't apologize for following up — you're offering access, not asking a favor.")
  if (/\?{2,}|!{2,}/.test(text))
    warnings.push("Doubled ?/! reads anxious — keep punctuation flat.")
  if (/discount|knock .{0,12} off|lower the price|price drop|cut you a deal/i.test(text))
    warnings.push("Discount-led chasing devalues the pup — lead with scarcity or value, never price cuts.")
  if ((text.match(/please/gi) ?? []).length >= 2)
    warnings.push("More than one 'please' starts to sound like begging.")
  if (/really hope|i need|don't miss|last chance|act now/i.test(text))
    warnings.push("Pressure language ('last chance', 'act now') reads desperate — state facts, let them decide.")
  return warnings
}
