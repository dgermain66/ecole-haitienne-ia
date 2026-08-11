import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }
  if (!['TEACHER', 'SUPER_ADMIN', 'ADMIN'].includes(session.role)) {
    return NextResponse.json({ error: 'Permissions insuffisantes' }, { status: 403 })
  }

  const user = await db.user.findUnique({
    where: { id: session.id },
    include: { teacher: true },
  })

  if (!user?.teacher) {
    return NextResponse.json({ error: 'Profil enseignant introuvable' }, { status: 404 })
  }

  // Pending questions to validate
  const pendingQuestions = await db.question.findMany({
    where: { status: 'PENDING_REVIEW' },
    take: 20,
    orderBy: { createdAt: 'desc' },
    include: { subject: true },
  })

  // Questions validated by me
  const validatedCount = await db.question.count({
    where: { validatedById: user.teacher.id },
  })

  // Lessons authored by me
  const authoredLessons = await db.lesson.findMany({
    where: { authorId: user.teacher.id },
    take: 10,
    include: { chapter: { include: { unit: { include: { curriculum: { include: { level: true, subject: true } } } } } } },
    orderBy: { createdAt: 'desc' },
  })

  // Exam attempts in my subjects
  const subjectIds = JSON.parse(user.teacher.subjectIds || '[]') as string[]
  let examAttempts: any[] = []
  if (subjectIds.length > 0) {
    examAttempts = await db.examAttempt.findMany({
      where: { exam: { subjectId: { in: subjectIds } } },
      take: 15,
      orderBy: { startedAt: 'desc' },
      include: {
        exam: { include: { subject: true, level: true } },
        student: { include: { user: { select: { firstName: true, lastName: true } } } },
      },
    })
  }

  return NextResponse.json({
    teacher: user.teacher,
    pendingQuestions,
    validatedCount,
    authoredLessons,
    examAttempts,
    subjectIds,
  })
}
