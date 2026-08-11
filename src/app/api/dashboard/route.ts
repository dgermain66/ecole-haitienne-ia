import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const user = await db.user.findUnique({
    where: { id: session.id },
    include: {
      student: {
        include: {
          level: true,
          class: true,
          progress: { include: { lesson: true }, take: 20 },
          examAttempts: {
            include: { exam: true },
            orderBy: { startedAt: 'desc' },
            take: 10,
          },
          grades: { orderBy: { createdAt: 'desc' }, take: 20 },
        },
      },
      teacher: { include: { assignments: { include: { class: true, subject: true } } } },
      parent: true,
      admin: true,
    },
  })

  if (!user) return NextResponse.json({ error: 'Utilisateur introuvable' }, { status: 404 })

  // For students: compute stats
  let stats = null
  if (user.student) {
    const totalLessons = user.student.progress.length
    const completedLessons = user.student.progress.filter(p => p.status === 'completed' || p.status === 'mastered').length
    const avgProgress = totalLessons > 0
      ? user.student.progress.reduce((s, p) => s + (p.percentage || 0), 0) / totalLessons
      : 0
    const examCount = user.student.examAttempts.length
    const examAvg = examCount > 0
      ? user.student.examAttempts.filter(a => a.percentage != null).reduce((s, a) => s + (a.percentage || 0), 0) / examCount
      : 0

    stats = {
      totalLessons,
      completedLessons,
      avgProgress: Math.round(avgProgress),
      examCount,
      examAvg: Math.round(examAvg),
    }
  }

  return NextResponse.json({ user, stats })
}
