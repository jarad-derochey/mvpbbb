// Signal-scraping adapter: Firecrawl (find people wanting puppies/studs) and
// Browserbase (content ideas, shipping logistics, vet-channel monitoring to
// keep Pup MD current).
// Today: returns curated mock signals so the dashboard "Signals" view is alive.
// Codex: wire Firecrawl search/scrape + Browserbase sessions behind these.

export type Signal = {
  id: string
  source: string // "Facebook Group", "Reddit", "Craigslist"
  kind: "buyer_intent" | "stud_demand" | "content_idea" | "logistics"
  title: string
  snippet: string
  url: string
  capturedAt: string
}

const hasFirecrawl = Boolean(process.env.FIRECRAWL_API_KEY)
const hasBrowserbase = Boolean(process.env.BROWSERBASE_API_KEY)

const MOCK_SIGNALS: Signal[] = [
  {
    id: "sig_1",
    source: "Facebook Group",
    kind: "buyer_intent",
    title: "ISO blue tri American Bully male, TX",
    snippet: "Looking for a reputable breeder near Dallas, ready to put a deposit down this week.",
    url: "https://example.com/fb/post1",
    capturedAt: new Date().toISOString(),
  },
  {
    id: "sig_2",
    source: "Reddit r/bully",
    kind: "stud_demand",
    title: "Anyone know a proven lilac stud?",
    snippet: "Need a health-tested lilac stud for my female, willing to travel.",
    url: "https://example.com/reddit/post2",
    capturedAt: new Date().toISOString(),
  },
  {
    id: "sig_3",
    source: "Trend scan",
    kind: "content_idea",
    title: "‘Puppy first night home’ videos trending",
    snippet: "Short-form clips on settling a new pup are spiking — strong top-of-funnel content angle.",
    url: "https://example.com/trends/3",
    capturedAt: new Date().toISOString(),
  },
]

export async function getSignals(): Promise<{ signals: Signal[]; mocked: boolean }> {
  if (!hasFirecrawl) {
    return { signals: MOCK_SIGNALS, mocked: true }
  }
  // TODO(codex): use Firecrawl search/scrape to pull buyer-intent posts and
  // Browserbase sessions for logistics/content scans, normalize to Signal[].
  return { signals: MOCK_SIGNALS, mocked: true }
}

export const scrapeEnabled = { firecrawl: hasFirecrawl, browserbase: hasBrowserbase }
