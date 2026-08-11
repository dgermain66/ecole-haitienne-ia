// =====================================================================
// RAG — Retrieval Augmented Generation
// =====================================================================
// Système simple et efficace :
// 1. Documents découpés en chunks (~500 chars)
// 2. Recherche full-text + score TF-IDF simple
// 3. Passage des chunks pertinents au LLM dans le system prompt
// 4. Traçabilité : source citée dans la réponse
// =====================================================================

import { db } from '@/lib/db'

// Chunk size : ~500 chars, overlap 50
const CHUNK_SIZE = 500
const CHUNK_OVERLAP = 50

export interface RAGChunk {
  id: string
  documentId: string
  documentTitle: string
  source: string
  isOfficial: boolean
  text: string
  score?: number
}

// =====================================================================
// 1. INDEXATION — Découpage en chunks
// =====================================================================

export function chunkText(text: string): string[] {
  const chunks: string[] = []
  if (!text || text.length < 50) return chunks.length === 0 && text ? [text] : []

  let start = 0
  while (start < text.length) {
    const end = Math.min(start + CHUNK_SIZE, text.length)
    let chunk = text.substring(start, end)

    // Si on n'est pas à la fin, on essaie de couper à un espace
    if (end < text.length) {
      const lastSpace = chunk.lastIndexOf(' ')
      if (lastSpace > CHUNK_SIZE * 0.6) {
        chunk = chunk.substring(0, lastSpace)
      }
    }

    chunks.push(chunk.trim())
    const nextStart = end - CHUNK_OVERLAP
    if (nextStart <= start) break // prevent infinite loop
    start = nextStart
    if (end >= text.length) break
  }

  return chunks.filter((c) => c.length > 20)
}

// =====================================================================
// 2. INDEXATION D'UN DOCUMENT — Sauvegarde + chunks
// =====================================================================

export async function indexDocument({
  title,
  content,
  source,
  sourceUrl,
  levelCode,
  subjectCode,
  chapterHint,
  documentType = 'curriculum',
  isOfficial = false,
  licenseNote,
  year,
  language = 'fr',
  uploadedById,
}: {
  title: string
  content: string
  source: string
  sourceUrl?: string
  levelCode?: string
  subjectCode?: string
  chapterHint?: string
  documentType?: string
  isOfficial?: boolean
  licenseNote?: string
  year?: string
  language?: string
  uploadedById?: string
}) {
  const chunks = chunkText(content)
  const chunksJson = JSON.stringify(
    chunks.map((text, i) => ({ id: i, text, length: text.length }))
  )

  // Search text = title + content (truncated) — for LIKE queries
  const searchText = `${title} ${content.substring(0, 5000)}`.toLowerCase()

  const doc = await db.document.create({
    data: {
      title,
      source,
      sourceUrl,
      levelCode,
      subjectCode,
      chapterHint,
      documentType,
      isOfficial,
      licenseNote,
      year,
      language,
      rawContent: content,
      chunksJson,
      searchText,
      uploadedById,
      status: 'indexed',
      fileSize: content.length,
      pages: Math.ceil(content.length / 2000),
    },
  })

  return { documentId: doc.id, chunkCount: chunks.length }
}

// =====================================================================
// 3. RECHERCHE — Full-text avec scoring
// =====================================================================

export async function retrieveRelevantChunks(
  query: string,
  options: {
    levelCode?: string
    subjectCode?: string
    isOfficial?: boolean
    limit?: number
  } = {}
): Promise<RAGChunk[]> {
  const limit = options.limit || 5
  const queryLower = query.toLowerCase().trim()
  if (!queryLower) return []

  // Tokenize query
  const queryTokens = queryLower
    .split(/[\s,.;:!?()'"\-]+/)
    .filter((t) => t.length > 2)

  if (queryTokens.length === 0) return []

  // Build where clause
  const where: any = { status: 'indexed' }
  if (options.levelCode) where.levelCode = options.levelCode
  if (options.subjectCode) where.subjectCode = options.subjectCode
  if (options.isOfficial !== undefined) where.isOfficial = options.isOfficial

  // Récupérer les documents candidats (LIKE sur query tokens)
  // On prend les 30 premiers, puis on rescore
  const candidateDocs = await db.document.findMany({
    where: {
      ...where,
      OR: queryTokens.map((tok) => ({
        searchText: { contains: tok },
      })),
    },
    take: 30,
    orderBy: { uploadedAt: 'desc' },
  })

  if (candidateDocs.length === 0) return []

  // Score each document by counting query token matches
  const scored: Array<{ doc: any; score: number; chunks: any[] }> = []
  for (const doc of candidateDocs) {
    const chunks: any[] = JSON.parse(doc.chunksJson || '[]')
    let bestChunks: Array<{ text: string; score: number }> = chunks.map((c) => {
      const textLower = (c.text || '').toLowerCase()
      let score = 0
      for (const tok of queryTokens) {
        if (textLower.includes(tok)) score += 1
      }
      return { text: c.text, score }
    })

    bestChunks = bestChunks
      .filter((c) => c.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2) // top 2 chunks per doc

    if (bestChunks.length === 0) continue

    const totalScore = bestChunks.reduce((s, c) => s + c.score, 0) + (doc.isOfficial ? 2 : 0)
    scored.push({ doc, score: totalScore, chunks: bestChunks })
  }

  scored.sort((a, b) => b.score - a.score)
  const top = scored.slice(0, limit)

  return top.flatMap(({ doc, chunks }) =>
    chunks.map((c) => ({
      documentId: doc.id,
      documentTitle: doc.title,
      source: doc.source,
      isOfficial: doc.isOfficial,
      text: c.text,
      score: c.score,
    }))
  )
}

// =====================================================================
// 4. PROMPT RAG — Construire le contexte pour le LLM
// =====================================================================

export function buildRAGContext(chunks: RAGChunk[]): string {
  if (chunks.length === 0) return ''

  const chunksText = chunks
    .map((c, i) => {
      const sourceTag = c.isOfficial ? '✓ SOURCE OFFICIELLE' : 'source pédagogique'
      return `--- Source ${i + 1} (${c.documentTitle} — ${sourceTag}) ---
${c.text}`
    })
    .join('\n\n')

  return `CONTEXTE PÉDAGOGIQUE (sources indexées) :
${chunksText}

RÈGLES :
- Utilise ces sources en priorité pour répondre.
- Si une information vient d'une source officielle, indique-le.
- Si les sources ne contiennent pas la réponse, dis-le clairement : "Je ne trouve pas cette information dans les sources disponibles."
- Ne JAMAIS inventer un programme officiel ou une date d'examen si elle n'est pas dans les sources.
- Cite la source quand pertinent : (Source : <titre du document>)`
}
