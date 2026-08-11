import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { chatWithAITeacher } from '@/lib/ai-teacher'
import { retrieveRelevantChunks, buildRAGContext } from '@/lib/rag'

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { teacherCode, messages, context, useRAG = true } = await req.json()
    if (!teacherCode || !messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'teacherCode et messages requis' }, { status: 400 })
    }

    // RAG: retrieve relevant documents for the last user question
    let ragContext = ''
    let ragSources: any[] = []
    if (useRAG) {
      const lastUserMessage = [...messages].reverse().find((m: any) => m.role === 'user')
      if (lastUserMessage) {
        const chunks = await retrieveRelevantChunks((lastUserMessage as any).content, {
          subjectCode: context?.subjectCode,
          levelCode: context?.levelCode,
          limit: 3,
        })
        if (chunks.length > 0) {
          ragContext = buildRAGContext(chunks)
          ragSources = chunks.map((c) => ({
            title: c.documentTitle,
            source: c.source,
            isOfficial: c.isOfficial,
          }))
        }
      }
    }

    const result = await chatWithAITeacher({
      teacherCode,
      messages,
      studentContext: {
        ...context,
        ragContext,
      },
    })

    return NextResponse.json({
      reply: result.content,
      ragSources: ragSources.length > 0 ? ragSources : undefined,
      ragUsed: ragSources.length > 0,
    })
  } catch (e: any) {
    console.error('[ai/tutor]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
