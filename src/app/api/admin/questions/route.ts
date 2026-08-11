import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { generateQuestions } from '@/lib/ai-teacher'

// POST /api/admin/questions — generate questions via AI
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'TEACHER'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { levelCode, subjectCode, chapter, difficulty, count, type, lang } = await req.json()
    if (!levelCode || !subjectCode || !chapter || !difficulty || !count) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 })
    }

    const level = await db.level.findUnique({ where: { code: levelCode } })
    const subject = await db.subject.findUnique({ where: { code: subjectCode } })
    if (!level || !subject) {
      return NextResponse.json({ error: 'Niveau ou matière introuvable' }, { status: 404 })
    }

    const generated = await generateQuestions({
      subject: subject.name,
      level: level.name,
      chapter,
      difficulty,
      count,
      type: type || 'QCM',
      lang: lang || 'fr',
    })

    const source = await db.questionSource.upsert({
      where: { id: 'src-ai-generated' },
      update: { year: String(new Date().getFullYear()) },
      create: {
        id: 'src-ai-generated',
        title: 'Questions générées par IA',
        organization: 'École Haïtienne IA — Génération automatique',
        year: String(new Date().getFullYear()),
        isOfficial: false,
        licenseNote: 'Généré par IA, doit être validé avant publication',
      },
    })

    const existingCount = await db.question.count({ where: { code: { startsWith: `${subjectCode}-${levelCode}-AI-` } } })
    const saved: any[] = []
    for (let i = 0; i < generated.length; i++) {
      const q = generated[i]
      const code = `${subjectCode}-${levelCode}-AI-${String(existingCount + i + 1).padStart(4, '0')}`
      try {
        const row = await db.question.create({
          data: {
            code,
            levelId: level.id,
            subjectId: subject.id,
            sourceId: source.id,
            type: (q.type || type || 'QCM') as any,
            difficulty,
            prompt: q.prompt,
            options: q.options ? JSON.stringify(q.options) : null,
            correctAnswer: q.correctAnswer,
            explanation: q.explanation,
            points: q.points || 1,
            estimatedSeconds: q.estimatedSeconds || 60,
            language: lang || 'fr',
            status: 'PENDING_REVIEW',
            isOfficial: false,
            tags: JSON.stringify(['ia-generated', chapter.toLowerCase()]),
          },
        })
        saved.push({ id: row.id, code: row.code, prompt: row.prompt })
      } catch (e) {
        console.error('[generate-questions] save error', e)
      }
    }

    return NextResponse.json({
      generated: saved.length,
      questions: saved,
      message: `${saved.length} questions générées et mises en attente de validation`,
    })
  } catch (e: any) {
    console.error('[admin/questions]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// GET — list pending questions for validation
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'TEACHER'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') || 'PENDING_REVIEW'

  const questions = await db.question.findMany({
    where: { status: status as any },
    include: {
      subject: true,
      level: true,
      source: true,
    },
    orderBy: { createdAt: 'desc' },
    take: 100,
  })

  return NextResponse.json({ questions })
}

// PATCH — validate or reject a question
export async function PATCH(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'TEACHER'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { questionId, action } = await req.json()
    if (!questionId || !action) {
      return NextResponse.json({ error: 'questionId et action requis' }, { status: 400 })
    }

    const user = await db.user.findUnique({
      where: { id: session.id },
      include: { teacher: true },
    })

    const newStatus = action === 'validate' ? 'VALIDATED' : action === 'reject' ? 'REJECTED' : null
    if (!newStatus) return NextResponse.json({ error: 'Action inconnue' }, { status: 400 })

    const updated = await db.question.update({
      where: { id: questionId },
      data: {
        status: newStatus as any,
        validatedById: user?.teacher?.id,
        validatedAt: new Date(),
      },
    })

    return NextResponse.json({ question: updated })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
