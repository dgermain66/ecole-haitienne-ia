import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/parent/children — list children of current parent user
export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'PARENT') {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  const user = await db.user.findUnique({
    where: { id: session.id },
    include: { parent: true },
  })
  if (!user?.parent) {
    return NextResponse.json({ error: 'Profil parent introuvable' }, { status: 404 })
  }

  const childIds: string[] = JSON.parse(user.parent.studentIds || '[]')
  if (childIds.length === 0) {
    return NextResponse.json({ children: [] })
  }

  const children = await db.student.findMany({
    where: { id: { in: childIds } },
    include: {
      user: true,
      level: true,
      class: true,
      progress: { include: { lesson: true } },
      examAttempts: {
        include: { exam: { include: { subject: true, level: true } } },
        orderBy: { startedAt: 'desc' },
        take: 20,
      },
      grades: {
        include: { subject: true },
        orderBy: { createdAt: 'desc' },
        take: 20,
      },
      attendance: { orderBy: { date: 'desc' }, take: 20 },
      bulletins: { orderBy: { generatedAt: 'desc' } },
    },
  })

  const stats = children.map((c) => {
    const totalLessons = c.progress.length
    const completedLessons = c.progress.filter((p) => p.status === 'completed' || p.status === 'mastered').length
    const examCount = c.examAttempts.length
    const examAvg = examCount > 0
      ? c.examAttempts.filter((a) => a.percentage != null).reduce((s, a) => s + (a.percentage || 0), 0) / examCount
      : 0
    const absences = c.attendance.filter((a) => a.status === 'absent' || a.status === 'late').length

    return {
      id: c.id,
      firstName: c.user.firstName,
      lastName: c.user.lastName,
      email: c.user.email,
      level: c.level?.name || 'Non assigné',
      className: c.class?.name || 'Non assigné',
      totalLessons,
      completedLessons,
      examCount,
      examAvg: Math.round(examAvg * 10) / 10,
      absences,
      recentExams: c.examAttempts.slice(0, 5).map((a) => ({
        id: a.id,
        title: a.exam.title,
        subject: a.exam.subject.name,
        percentage: a.percentage,
        score: a.score,
        maxScore: a.maxScore,
        passed: a.passed,
        startedAt: a.startedAt,
      })),
      recentGrades: c.grades.slice(0, 5).map((g) => ({
        id: g.id,
        subject: g.subject.name,
        score: g.score,
        maxScore: g.maxScore,
        appreciation: g.appreciation,
        period: g.periodLabel,
      })),
      bulletins: c.bulletins,
    }
  })

  return NextResponse.json({ children: stats })
}
