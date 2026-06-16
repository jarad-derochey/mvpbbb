import { db } from "@/lib/db"
import { pupmdArticles } from "@/lib/db/schema"

export type RetrievedArticle = {
  id: string
  category: string
  severity: string
  title: string
  body: string
  videoUrl: string | null
  score: number
}

// Lightweight keyword retrieval over the curated KB. No embeddings needed for
// the demo corpus — tag + title + body matching is plenty and fully
// deterministic. When the full RAG corpus lands, swap this for vector search;
// the chat route only depends on this returning RetrievedArticle[].
export async function retrieve(query: string, limit = 3): Promise<RetrievedArticle[]> {
  const rows = await db.select().from(pupmdArticles)
  const q = query.toLowerCase()
  const terms = q.split(/[^a-z0-9]+/).filter((t) => t.length > 2)

  const scored = rows.map((a) => {
    const tags = (a.tags as string[]) ?? []
    const hay = `${a.title} ${a.body} ${tags.join(" ")}`.toLowerCase()
    let score = 0
    for (const term of terms) {
      if (tags.some((t) => t.toLowerCase().includes(term))) score += 3
      if (a.title.toLowerCase().includes(term)) score += 2
      if (hay.includes(term)) score += 1
    }
    // Boost emergencies so urgent guidance surfaces first.
    if (a.severity === "emergency") score += score > 0 ? 1 : 0
    return {
      id: a.id,
      category: a.category,
      severity: a.severity,
      title: a.title,
      body: a.body,
      videoUrl: a.videoUrl,
      score,
    }
  })

  return scored
    .filter((a) => a.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
