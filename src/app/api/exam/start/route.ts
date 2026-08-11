import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { ExamMode } from '@prisma/client'

// GET /api/exam/start?examId=xxx — creates an ExamAttempt and returns questions
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const examId = searchParams.get('examId')
  if (!examId) {
    return NextResponse.json({ error: 'examId requis' }, { status: 400 })
  }

  const exam = await db.exam.findUnique({
    where: { id: examId },
    include: {
      questions: {
        orderBy: { order: 'asc' },
        include: { question: true },
      },
      level: true,
      subject: true,
    },
  })

  if (!exam) {
    return NextResponse.json({ error: 'Examen introuvable' }, { status: 404 })
  }

  // Get or create student
  const user = await db.user.findUnique({
    where: { id: session.id },
    include: { student: true },
  })
  if (!user?.student) {
    return NextResponse.json({ error: 'Profil élève introuvable' }, { status: 404 })
  }

  // Check if there's already an in-progress attempt
  let attempt = await db.examAttempt.findFirst({
    where: {
      examId: exam.id,
      studentId: user.student.id,
      status: 'IN_PROGRESS',
    },
    orderBy: { startedAt: 'desc' },
  })

  if (!attempt) {
    attempt = await db.examAttempt.create({
      data: {
        examId: exam.id,
        studentId: user.student.id,
        mode: exam.mode as ExamMode,
        maxScore: exam.totalPoints,
      },
    })
  }

  // Don't expose correct answers during the exam
  const questions = exam.questions.map((eq) => ({
    id: eq.question.id,
    examQuestionId: eq.id,
    order: eq.order,
    points: eq.points,
    type: eq.question.type,
    difficulty: eq.question.difficulty,
    prompt: eq.question.prompt,
    promptKreyol: eq.question.promptKreyol,
    context: eq.question.context,
    options: eq.question.options ? JSON.parse(eq.question.options) : null,
    estimatedSeconds: eq.question.estimatedSeconds,
  }))

  return NextResponse.json({
    attemptId: attempt.id,
    startedAt: attempt.startedAt,
    durationMin: exam.durationMin,
    mode: exam.mode,
    exam: {
      id: exam.id,
      code: exam.code,
      title: exam.title,
      description: exam.description,
      totalPoints: exam.totalPoints,
      passingScore: exam.passingScore,
      examType: exam.examType,
    },
    questions,
  })
}
