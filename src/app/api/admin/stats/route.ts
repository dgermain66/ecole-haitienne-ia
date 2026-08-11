import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  const [
    totalUsers,
    totalStudents,
    totalTeachers,
    totalParents,
    totalQuestions,
    pendingQuestions,
    totalExams,
    totalExamAttempts,
    totalLessons,
    totalCurriculums,
    activeAITutors,
  ] = await Promise.all([
    db.user.count(),
    db.student.count(),
    db.teacher.count(),
    db.parent.count(),
    db.question.count(),
    db.question.count({ where: { status: 'PENDING_REVIEW' } }),
    db.exam.count(),
    db.examAttempt.count(),
    db.lesson.count(),
    db.curriculum.count(),
    db.aITeacher.count({ where: { isActive: true } }),
  ])

  // Users by role
  const usersByRole = await db.user.groupBy({
    by: ['role'],
    _count: { _all: true },
  })

  // Questions by subject
  const questionsBySubject = await db.question.groupBy({
    by: ['subjectId'],
    _count: { _all: true },
  })

  // Recent exam attempts
  const recentAttempts = await db.examAttempt.findMany({
    take: 10,
    orderBy: { startedAt: 'desc' },
    include: {
      student: { include: { user: true } },
      exam: { include: { subject: true, level: true } },
    },
  })

  // Average exam score
  const attemptsWithScore = await db.examAttempt.findMany({
    where: { percentage: { not: null } },
    select: { percentage: true },
  })
  const avgScore = attemptsWithScore.length > 0
    ? attemptsWithScore.reduce((s, a) => s + (a.percentage || 0), 0) / attemptsWithScore.length
    : 0

  return NextResponse.json({
    totals: {
      users: totalUsers,
      students: totalStudents,
      teachers: totalTeachers,
      parents: totalParents,
      questions: totalQuestions,
      pendingQuestions,
      exams: totalExams,
      examAttempts: totalExamAttempts,
      lessons: totalLessons,
      curriculums: totalCurriculums,
      activeAITutors,
      avgScore: Math.round(avgScore * 10) / 10,
    },
    usersByRole: usersByRole.map((u) => ({ role: u.role, count: u._count._all })),
    questionsBySubject: await Promise.all(
      questionsBySubject.map(async (q) => ({
        subjectId: q.subjectId,
        subject: (await db.subject.findUnique({ where: { id: q.subjectId } }))?.name,
        count: q._count._all,
      }))
    ),
    recentAttempts: recentAttempts.map((a) => ({
      id: a.id,
      student: `${a.student.user.firstName} ${a.student.user.lastName}`,
      exam: a.exam.title,
      subject: a.exam.subject.name,
      score: a.score,
      percentage: a.percentage,
      status: a.status,
      startedAt: a.startedAt,
    })),
  })
}
