import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { evaluateDissertation, generatePhilosophySubjects } from '@/lib/ai-teacher'

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { action, subject, studentText, theme, count } = await req.json()

    if (action === 'generate_subjects') {
      const subjects = await generatePhilosophySubjects({ theme, count: count || 3 })
      return NextResponse.json({ subjects })
    }

    if (action === 'evaluate') {
      if (!subject || !studentText) {
        return NextResponse.json({ error: 'Sujet et texte requis' }, { status: 400 })
      }
      const result = await evaluateDissertation({ subject, studentText })
      return NextResponse.json(result)
    }

    return NextResponse.json({ error: 'Action inconnue' }, { status: 400 })
  } catch (e: any) {
    console.error('[philosophy]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
