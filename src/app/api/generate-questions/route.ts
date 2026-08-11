import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { generateQuestions } from '@/lib/ai-teacher'

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }
  if (!['SUPER_ADMIN', 'ADMIN', 'TEACHER'].includes(session.role)) {
    return NextResponse.json({ error: 'Permissions insuffisantes' }, { status: 403 })
  }

  try {
    const { subject, level, chapter, difficulty, count, type, lang } = await req.json()
    if (!subject || !level || !chapter || !count) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 })
    }

    const questions = await generateQuestions({
      subject, level, chapter, difficulty,
      count: Math.min(count, 50),
      type: type || 'QCM',
      lang: lang || 'fr',
    })

    // Save questions to DB
    const levelRow = await db.level.findUnique({ where: { code: level } })
    const subjectRow = await db.subject.findUnique({ where: { code: subject } })
    const source = await db.questionSource.findUnique({ where: { id: 'src-pedagogique-1' } })

    if (!levelRow || !subjectRow || !source) {
      return NextResponse.json({ error: 'Configuration manquante' }, { status: 500 })
    }

    // Count existing questions to generate codes
    const existingCount = await db.question.count({
      where: { code: { startsWith: `${subject}-${level}-Q` } },
    })

    const saved = []
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      const code = `${subject}-${level}-Q${String(existingCount + i + 1).padStart(3, '0')}`
      try {
        const created = await db.question.create({
          data: {
            code,
            levelId: levelRow.id,
            subjectId: subjectRow.id,
            sourceId: source.id,
            type: (q.type || 'QCM') as any,
            difficulty: difficulty || 'facile',
            taxonomyLevel: 'application',
            prompt: q.prompt,
            options: q.options ? JSON.stringify(['A. ' + q.options[0], 'B. ' + q.options[1], 'C. ' + q.options[2], 'D. ' + q.options[3]]) : null,
            correctAnswer: q.correctAnswer,
            explanation: q.explanation,
            points: q.points || 1,
            estimatedSeconds: q.estimatedSeconds || 60,
            language: lang || 'fr',
            status: 'PENDING_REVIEW',
            isOfficial: false,
          },
        })
        saved.push(created)
      } catch (e) {
        console.error('Save question error:', e)
      }
    }

    return NextResponse.json({ 
      generated: saved.length,
      questions: saved,
      message: `${saved.length} questions créées avec statut "en attente de validation"`,
    })
  } catch (e: any) {
    console.error('[generate-questions]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
