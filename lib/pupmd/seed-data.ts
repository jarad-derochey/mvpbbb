import type { InferInsertModel } from "drizzle-orm"
import { pupmdArticles } from "@/lib/db/schema"

type Article = InferInsertModel<typeof pupmdArticles>

// Curated, high-signal vet knowledge for the demo. These back the 4-5 flagship
// problems Pup MD must answer perfectly. The full RAG corpus (Perplexity ->
// Claude schema) pours into this same table later — same shape, more rows.
export const PUPMD_SEED: Article[] = [
  {
    id: "pupmd_hypoglycemia",
    category: "emergency",
    severity: "emergency",
    title: "Puppy hypoglycemia (low blood sugar) — collapse, wobbliness, seizures",
    tags: ["hypoglycemia", "weak", "lethargic", "seizure", "collapse", "cold", "won't eat", "small breed"],
    videoUrl: null,
    body: [
      "Hypoglycemia is the #1 emergency in small and toy-breed puppies, especially under 12 weeks or during stress (rehoming, travel, skipped meals, chilling).",
      "RED FLAGS: stumbling, glassy stare, weakness, cold to the touch, tremors, seizures, unresponsiveness.",
      "IMMEDIATE ACTION: rub corn syrup, honey, or a glucose gel (Nutri-Cal) onto the gums every few minutes — do NOT pour liquid into the mouth of an unconscious pup (aspiration risk). Wrap in a warm towel; cold makes it worse.",
      "Then feed a small high-calorie meal once alert and call the vet. A pup that has seized or won't wake needs a clinic NOW for IV dextrose.",
      "PREVENTION: feed small meals every 3-4 hours, keep warm, minimize stress in the first weeks home.",
    ].join("\n\n"),
  },
  {
    id: "pupmd_parvo",
    category: "emergency",
    severity: "emergency",
    title: "Parvovirus — bloody diarrhea, vomiting, lethargy in an unvaccinated pup",
    tags: ["parvo", "parvovirus", "bloody diarrhea", "vomiting", "lethargic", "not eating", "unvaccinated"],
    videoUrl: null,
    body: [
      "Parvo is a contagious, life-threatening virus in puppies. Suspect it with the triad: lethargy, repeated vomiting, and foul/bloody diarrhea — often before the vaccine series is complete.",
      "THIS IS AN EMERGENCY. Parvo kills through dehydration and sepsis within 48-72 hours untreated. Survival is high WITH prompt aggressive care.",
      "IMMEDIATE ACTION: call the vet/ER now and say you suspect parvo so they can isolate. Keep the pup hydrated and warm en route; isolate from other dogs — it is extremely contagious via stool.",
      "DO NOT wait to 'see if it passes.' Hospitalized fluids, anti-nausea meds, and glucose are the difference between life and death.",
      "PREVENTION: complete the full puppy vaccine series; avoid high-traffic dog areas until then.",
    ].join("\n\n"),
  },
  {
    id: "pupmd_bloat",
    category: "emergency",
    severity: "emergency",
    title: "Bloat / GDV — distended hard belly, unproductive retching",
    tags: ["bloat", "gdv", "distended", "swollen belly", "retching", "pacing", "drooling", "deep chest"],
    videoUrl: null,
    body: [
      "Gastric Dilatation-Volvulus (bloat) is a sudden, fatal emergency in deep-chested dogs. The stomach fills with gas and twists.",
      "RED FLAGS: hard, swollen abdomen; trying to vomit but nothing comes up; restlessness/pacing; excessive drooling; collapse.",
      "GO TO AN ER IMMEDIATELY — minutes matter. There is no safe home treatment; this requires emergency decompression and often surgery.",
      "PREVENTION: feed smaller meals, avoid heavy exercise right after eating, consider a prophylactic gastropexy in at-risk breeds.",
    ].join("\n\n"),
  },
  {
    id: "pupmd_vax_schedule",
    category: "vaccination",
    severity: "info",
    title: "Standard puppy vaccination & deworming schedule",
    tags: ["vaccine", "vaccination", "shots", "schedule", "deworming", "dhpp", "rabies", "bordetella"],
    videoUrl: null,
    body: [
      "Typical core schedule (confirm with your vet): DHPP at 6-8, 10-12, and 14-16 weeks; Rabies at 12-16 weeks; boosters at 1 year.",
      "Non-core based on lifestyle: Bordetella, Leptospirosis, Canine Influenza.",
      "Deworming usually starts at 2 weeks and repeats every 2 weeks until 12 weeks, then monthly. Fecal checks at vet visits.",
      "Keep the pup away from unvaccinated dogs and high-traffic areas until the series is complete (~16 weeks).",
    ].join("\n\n"),
  },
  {
    id: "pupmd_new_pup_anxiety",
    category: "behavior",
    severity: "caution",
    title: "First nights home — crying, not eating, settling anxiety (buyer reassurance)",
    tags: ["anxiety", "crying", "whining", "first night", "not eating", "scared", "adjustment", "new home", "stress"],
    videoUrl: null,
    body: [
      "It is NORMAL for a pup to whine, sleep poorly, and eat less for the first 24-72 hours in a new home — they just left their litter. This alone is usually not a medical emergency.",
      "SETTLE TIPS: a warm, small, den-like space; a worn t-shirt with your scent; a soft heat source; consistent feeding times; calm, low-stimulation evenings.",
      "WATCH for the line between adjustment and illness: refusing ALL food/water beyond ~12 hours, vomiting/diarrhea, weakness or cold (see hypoglycemia), or a pup that won't wake — those cross into medical and warrant a call.",
      "Reassure first, then triage. Most first-night worry resolves with warmth, food, and routine.",
    ].join("\n\n"),
  },
  {
    id: "pupmd_nutrition",
    category: "nutrition",
    severity: "info",
    title: "What and how much to feed a new puppy",
    tags: ["food", "feeding", "nutrition", "how much", "diet", "puppy food", "schedule"],
    videoUrl: null,
    body: [
      "Feed a quality large/appropriate-breed puppy formula. Keep the breeder's food for the first 1-2 weeks to avoid GI upset, then transition over 5-7 days by mixing increasing ratios.",
      "Frequency: 3-4 meals/day under 12 weeks (also protects against hypoglycemia), tapering to 2-3 as they grow.",
      "Fresh water always available. Avoid sudden diet changes, table scraps, and known toxins (chocolate, grapes/raisins, xylitol, onions).",
      "Loose stool after a food change is common; persistent diarrhea/vomiting is not — call the vet.",
    ].join("\n\n"),
  },
]
