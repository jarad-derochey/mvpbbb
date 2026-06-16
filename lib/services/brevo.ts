// Brevo (email + SMS) adapter — the "never miss a buyer" comms layer.
// Today: logs the message and records it; no external send without a key.
// Codex: fill sendEmail/sendSms with the Brevo (Sendinblue) v3 API.

export type OutboundEmail = {
  to: string
  toName?: string
  subject: string
  html: string
  replyTo?: string
}

export type OutboundSms = {
  to: string
  body: string
}

const hasBrevo = Boolean(process.env.BREVO_API_KEY)

export async function sendEmail(msg: OutboundEmail): Promise<{ ok: boolean; mocked: boolean }> {
  if (!hasBrevo) {
    console.log("[v0] [brevo:mock] email ->", msg.to, "|", msg.subject)
    return { ok: true, mocked: true }
  }
  // TODO(codex): POST https://api.brevo.com/v3/smtp/email
  //   headers: { "api-key": process.env.BREVO_API_KEY }
  //   body: { to:[{email,name}], subject, htmlContent, sender:{...}, replyTo }
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": process.env.BREVO_API_KEY!, "content-type": "application/json" },
    body: JSON.stringify({
      to: [{ email: msg.to, name: msg.toName }],
      subject: msg.subject,
      htmlContent: msg.html,
      sender: { email: process.env.BREVO_SENDER_EMAIL ?? "noreply@mvpbullies.com", name: "MVP Bullies" },
      replyTo: msg.replyTo ? { email: msg.replyTo } : undefined,
    }),
  })
  return { ok: res.ok, mocked: false }
}

export async function sendSms(msg: OutboundSms): Promise<{ ok: boolean; mocked: boolean }> {
  if (!hasBrevo) {
    console.log("[v0] [brevo:mock] sms ->", msg.to, "|", msg.body.slice(0, 60))
    return { ok: true, mocked: true }
  }
  // TODO(codex): POST https://api.brevo.com/v3/transactionalSMS/sms
  const res = await fetch("https://api.brevo.com/v3/transactionalSMS/sms", {
    method: "POST",
    headers: { "api-key": process.env.BREVO_API_KEY!, "content-type": "application/json" },
    body: JSON.stringify({ type: "transactional", unicodeEnabled: true, sender: "MVPBully", recipient: msg.to, content: msg.body }),
  })
  return { ok: res.ok, mocked: false }
}

export const brevoEnabled = hasBrevo
