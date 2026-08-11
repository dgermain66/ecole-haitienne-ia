import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(req: Request) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const levelCode = searchParams.get('level')
  const subjectCode = searchParams.get('subject')

  if (!levelCode || !subjectCode) {
    return NextResponse.json({ error: 'level et subject requis' }, { status: 400 })
  }

  const level = await db.level.findUnique({ where: { code: levelCode } })
  const subject = await db.subject.findUnique({ where: { code: subjectCode } })
  if (!level || !subject) {
    return NextResponse.json({ error: 'Niveau ou matière introuvable' }, { status: 404 })
  }

  // Get 10 questions for placement test (mix of difficulties)
  const questions = await db.question.findMany({
    where: {
      levelId: level.id,
      subjectId: subject.id,
      status: 'VALIDATED',
    },
    take: 10,
    orderBy: { code: 'asc' },
    select: {
      id: true,
      code: true,
      type: true,
      difficulty: true,
      prompt: true,
      options: true,
      competencyId: true,
      points: true,
    },
  })

  return NextResponse.json({
    level,
    subject,
    questions,
  })
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { levelCode, subjectCode, answers } = await req.json()
    
    const level = await db.level.findUnique({ where: { code: levelCode } })
    const subject = await db.subject.findUnique({ where: { code: subjectCode } })
    if (!level || !subject) {
      return NextResponse.json({ error: 'Configuration invalide' }, { status: 400 })
    }

    // Get correct answers
    const questionIds = answers.map((a: any) => a.questionId)
    const questions = await db.question.findMany({
      where: { id: { in: questionIds } },
      select: { id: true, correctAnswer: true, competencyId: true, difficulty: true, code: true },
    })

    // Score per competency and per difficulty
    const byCompetency: Record<string, { correct: number; total: number }> = {}
    const byDifficulty: Record<string, { correct: number; total: number }> = {}
    let totalCorrect = 0

    for (const ans of answers) {
      const q = questions.find(qq => qq.id === ans.questionId)
      if (!q) continue
      const isCorrect = q.correctAnswer === ans.answer
      const competencyId = q.competencyId || 'general'
      const difficulty = q.difficulty || 'facile'

      if (!byCompetency[competencyId]) byCompetency[competencyId] = { correct: 0, total: 0 }
      byCompetency[competencyId].total++
      if (isCorrect) byCompetency[competencyId].correct++

      if (!byDifficulty[difficulty]) byDifficulty[difficulty] = { correct: 0, total: 0 }
      byDifficulty[difficulty].total++
      if (isCorrect) byDifficulty[difficulty].correct++

      if (isCorrect) totalCorrect++
    }

    const percentage = answers.length > 0 ? (totalCorrect / answers.length) * 100 : 0

    // Build recommendation
    const weakAreas = Object.entries(byCompetency)
      .map(([id, stats]) => ({ competencyId: id, percentage: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0 }))
      .filter(c => c.percentage < 60)
      .sort((a, b) => a.percentage - b.percentage)

    const recommendation = percentage >= 80
      ? 'Excellent niveau ! Tu peux passer au chapitre suivant.'
      : percentage >= 60
      ? 'Bon niveau, mais révise les points faibles avant de continuer.'
      : 'Niveau à renforcer. Refais les leçons sur les compétences faibles, puis repasse le test.'

    return NextResponse.json({
      totalCorrect,
      totalQuestions: answers.length,
      percentage: Math.round(percentage * 100) / 100,
      byCompetency,
      byDifficulty,
      weakAreas,
      recommendation,
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
