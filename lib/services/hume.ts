// Hume EVI (empathic voice) adapter — inbound/outbound voice agent and the
// "talk an anxious buyer off the ledge" buffer.
// Today: returns config + a mock access token so the UI can render the voice
// widget. Codex: wire real Hume EVI access-token minting + tool config.

const hasHume = Boolean(process.env.HUME_API_KEY && process.env.HUME_SECRET_KEY)

export type HumeSessionConfig = {
  enabled: boolean
  mocked: boolean
  accessToken: string | null
  configId: string | null
}

// Mint a short-lived access token for the browser voice widget.
export async function getVoiceSession(): Promise<HumeSessionConfig> {
  if (!hasHume) {
    return { enabled: false, mocked: true, accessToken: null, configId: null }
  }
  // TODO(codex): POST https://api.hume.ai/oauth2-cc/token with API+secret keys
  //   to mint an access token, return it plus HUME_CONFIG_ID for EVI.
  try {
    const res = await fetch("https://api.hume.ai/oauth2-cc/token", {
      method: "POST",
      headers: {
        Authorization:
          "Basic " +
          Buffer.from(`${process.env.HUME_API_KEY}:${process.env.HUME_SECRET_KEY}`).toString("base64"),
        "content-type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    })
    const data = (await res.json()) as { access_token?: string }
    return {
      enabled: true,
      mocked: false,
      accessToken: data.access_token ?? null,
      configId: process.env.HUME_CONFIG_ID ?? null,
    }
  } catch {
    return { enabled: false, mocked: true, accessToken: null, configId: null }
  }
}

export const humeEnabled = hasHume
