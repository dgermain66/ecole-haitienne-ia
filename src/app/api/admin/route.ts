import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }
  if (!['SUPER_ADMIN', 'ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Permissions insuffisantes' }, { status: 403 })
  }

  const [users, students, teachers, parents, admins, schools, classes, levels, subjects, questions, exams, examAttempts] = await Promise.all([
    db.user.count(),
    db.student.count(),
    db.teacher.count(),
    db.parent.count(),
    db.admin.count(),
    db.school.count(),
    db.class.count(),
    db.level.findMany({ orderBy: { order: 'asc' } }),
    db.subject.count(),
    db.question.count(),
    db.exam.count(),
    db.examAttempt.count(),
  ])

  // Recent users
  const recentUsers = await db.user.findMany({
    orderBy: { createdAt: 'desc' },
    take: 10,
    select: { id: true, email: true, firstName: true, lastName: true, role: true, status: true, createdAt: true },
  })

  // Pending questions
  const pendingQuestions = await db.question.count({ where: { status: 'PENDING_REVIEW' } })

  // Recent exam attempts
  const recentExams = await db.examAttempt.findMany({
    orderBy: { startedAt: 'desc' },
    take: 10,
    include: {
      exam: { select: { title: true } },
      student: { include: { user: { select: { firstName: true, lastName: true } } } },
    },
  })

  return NextResponse.json({
    stats: {
      users, students, teachers, parents, admins, schools, classes,
      subjects, questions, exams, examAttempts,
      pendingQuestions,
    },
    levels,
    recentUsers,
    recentExams,
  })
}
