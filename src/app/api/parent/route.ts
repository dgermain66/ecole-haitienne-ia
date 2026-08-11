import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }
  if (session.role !== 'PARENT') {
    return NextResponse.json({ error: 'Profil parent requis' }, { status: 403 })
  }

  const user = await db.user.findUnique({
    where: { id: session.id },
    include: { parent: true },
  })

  if (!user?.parent) {
    return NextResponse.json({ error: 'Profil parent introuvable' }, { status: 404 })
  }

  const studentIds = JSON.parse(user.parent.studentIds || '[]') as string[]
  
  if (studentIds.length === 0) {
    return NextResponse.json({
      children: [],
      message: 'Aucun enfant lié à votre compte. Contactez l\'administration pour lier vos enfants.',
    })
  }

  const children = await db.student.findMany({
    where: { id: { in: studentIds } },
    include: {
      user: { select: { firstName: true, lastName: true, email: true } },
      level: true,
      class: true,
      progress: { include: { lesson: true } },
      examAttempts: {
        include: { exam: { include: { subject: true, level: true } } },
        orderBy: { startedAt: 'desc' },
        take: 10,
      },
      grades: {
        include: { subject: true },
        orderBy: { createdAt: 'desc' },
        take: 20,
      },
      attendance: { take: 20, orderBy: { date: 'desc' } },
      bulletins: { orderBy: { generatedAt: 'desc' }, take: 5 },
    },
  })

  // Compute stats per child
  const childrenWithStats = children.map(child => {
    const totalLessons = child.progress.length
    const completedLessons = child.progress.filter(p => p.status === 'completed' || p.status === 'mastered').length
    const avgProgress = totalLessons > 0
      ? child.progress.reduce((s, p) => s + (p.percentage || 0), 0) / totalLessons
      : 0
    const examCount = child.examAttempts.length
    const examAvg = examCount > 0
      ? child.examAttempts.filter(a => a.percentage != null).reduce((s, a) => s + (a.percentage || 0), 0) / examCount
      : 0
    const absences = child.attendance.filter(a => a.status === 'absent').length

    return {
      ...child,
      stats: {
        totalLessons,
        completedLessons,
        avgProgress: Math.round(avgProgress),
        examCount,
        examAvg: Math.round(examAvg),
        absences,
      },
    }
  })

  return NextResponse.json({
    parent: user.parent,
    children: childrenWithStats,
  })
}
