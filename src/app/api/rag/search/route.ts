import { NextRequest, NextResponse } from 'next/server'
import { retrieveRelevantChunks } from '@/lib/rag'

// POST /api/rag/search — Retrieve relevant chunks for a query
export async function POST(req: NextRequest) {
  try {
    const { query, levelCode, subjectCode, isOfficial, limit } = await req.json()
    if (!query) return NextResponse.json({ error: 'query requis' }, { status: 400 })

    const chunks = await retrieveRelevantChunks(query, {
      levelCode,
      subjectCode,
      isOfficial,
      limit: limit || 5,
    })

    return NextResponse.json({
      chunks,
      count: chunks.length,
      message: chunks.length === 0 ? 'Aucune source pertinente trouvée' : `${chunks.length} sources trouvées`,
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
