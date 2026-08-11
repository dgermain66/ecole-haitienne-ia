import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { chatWithAITeacher } from '@/lib/ai-teacher'

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { teacherCode, messages, context } = await req.json()
    if (!teacherCode || !messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'teacherCode et messages requis' }, { status: 400 })
    }

    const result = await chatWithAITeacher({
      teacherCode,
      messages,
      studentContext: context,
    })

    return NextResponse.json({ reply: result.content })
  } catch (e: any) {
    console.error('[ai/tutor]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
