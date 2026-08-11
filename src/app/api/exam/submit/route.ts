import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { analyzeExamAttempt } from '@/lib/ai-teacher'

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { attemptId, answers } = await req.json()
    if (!attemptId || !answers) {
      return NextResponse.json({ error: 'attemptId et answers requis' }, { status: 400 })
    }

    const attempt = await db.examAttempt.findUnique({
      where: { id: attemptId },
      include: {
        exam: {
          include: {
            questions: {
              orderBy: { order: 'asc' },
              include: { question: true },
            },
            level: true,
            subject: true,
          },
        },
        student: true,
      },
    })

    if (!attempt) {
      return NextResponse.json({ error: 'Tentative introuvable' }, { status: 404 })
    }
    if (attempt.status === 'SUBMITTED' || attempt.status === 'GRADED') {
      return NextResponse.json({ error: 'Examen déjà soumis' }, { status: 400 })
    }

    // Grade each answer
    let totalScore = 0
    let maxScore = 0
    const detailedResults: any[] = []

    for (const ans of answers) {
      const examQ = attempt.exam.questions.find((q) => q.id === ans.examQuestionId)
      if (!examQ) continue

      const isCorrect = examQ.question.correctAnswer === ans.answer
      const pointsAwarded = isCorrect ? examQ.points : 0
      totalScore += pointsAwarded
      maxScore += examQ.points

      // Save student answer
      await db.studentAnswer.create({
        data: {
          attemptId: attempt.id,
          questionId: examQ.question.id,
          studentId: attempt.studentId,
          answer: ans.answer,
          isCorrect,
          pointsAwarded,
          feedback: isCorrect ? 'Correct !' : `Réponse attendue : ${examQ.question.correctAnswer}. ${examQ.question.explanation || ''}`,
        },
      })

      detailedResults.push({
        prompt: examQ.question.prompt,
        studentAnswer: ans.answer,
        correctAnswer: examQ.question.correctAnswer || '',
        isCorrect,
        points: pointsAwarded,
        maxPoints: examQ.points,
        explanation: examQ.question.explanation,
      })
    }

    const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0
    const passed = percentage >= attempt.exam.passingScore

    // Update attempt
    await db.examAttempt.update({
      where: { id: attempt.id },
      data: {
        submittedAt: new Date(),
        durationSec: Math.floor((Date.now() - attempt.startedAt.getTime()) / 1000),
        status: 'GRADED',
        score: totalScore,
        maxScore,
        percentage: Math.round(percentage * 100) / 100,
        passed,
      },
    })

    // Get AI analysis (best-effort, non-blocking)
    let aiAnalysis = null
    try {
      aiAnalysis = await analyzeExamAttempt({
        examTitle: attempt.exam.title,
        studentLevel: attempt.exam.level?.name || 'non précisé',
        subjectName: attempt.exam.subject.name,
        answers: detailedResults,
        questions: [],
      })

      await db.examAttempt.update({
        where: { id: attempt.id },
        data: {
          strengths: JSON.stringify(aiAnalysis.strengths || []),
          weaknesses: JSON.stringify(aiAnalysis.weaknesses || []),
          revisionPlan: JSON.stringify(aiAnalysis.revisionPlan || []),
          aiAnalysis: JSON.stringify(aiAnalysis),
        },
      })
    } catch (e) {
      console.error('[exam/submit] AI analysis failed:', e)
    }

    return NextResponse.json({
      score: totalScore,
      maxScore,
      percentage: Math.round(percentage * 100) / 100,
      passed,
      detailedResults,
      aiAnalysis,
    })
  } catch (e: any) {
    console.error('[exam/submit]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
