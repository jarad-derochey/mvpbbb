// The "stamp" — the shape of kennels.config (jsonb). One object drives an
// entire branded tenant site: brand, theme, copy, contact, vet handoff.
// Editing/cloning this object is how a new kennel goes live in minutes.

export type KennelTheme = {
  // Hex values injected as CSS variables on the tenant's pages.
  accent: string // e.g. "#c8852b"
  ink: string // primary text / dark surfaces
  bg: string // page background
  surface: string // cards
}

export type KennelContact = {
  email?: string
  phone?: string
  city?: string
  state?: string
  social?: { label: string; url: string }[]
}

// Where Pup MD hands a buyer off to the kennel's REAL vet.
export type VetHandoff = {
  clinicName?: string
  vetName?: string
  phone?: string
  email?: string
  emergencyPhone?: string
  notes?: string
}

export type KennelConfig = {
  breed?: string // "American Bully"
  logoText?: string // falls back to kennel.name
  heroHeadline?: string
  heroSub?: string
  theme?: Partial<KennelTheme>
  contact?: KennelContact
  vetHandoff?: VetHandoff
  // Feature toggles per tenant (upsells live here).
  features?: {
    cams?: boolean
    store?: boolean
    pupmd?: boolean
    voiceAgent?: boolean
  }
}

export const DEFAULT_THEME: KennelTheme = {
  accent: "#c8852b",
  ink: "#0b0c0e",
  bg: "#f6f7f9",
  surface: "#ffffff",
}

export function resolveTheme(config: KennelConfig | null | undefined): KennelTheme {
  return { ...DEFAULT_THEME, ...(config?.theme ?? {}) }
}
