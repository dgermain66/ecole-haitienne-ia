import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'TEACHER') {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  const user = await db.user.findUnique({
    where: { id: session.id },
    include: {
      teacher: {
        include: {
          assignments: {
            include: {
              class: { include: { level: true, _count: { select: { students: true } } } },
              subject: true,
            },
          },
        },
      },
    },
  })
  if (!user?.teacher) {
    return NextResponse.json({ error: 'Profil enseignant introuvable' }, { status: 404 })
  }

  const subjectIds = user.teacher.assignments.map((a) => a.subjectId)
  const recentAttempts = await db.examAttempt.findMany({
    where: { exam: { subjectId: { in: subjectIds } } },
    take: 20,
    orderBy: { startedAt: 'desc' },
    include: {
      student: { include: { user: true, level: true } },
      exam: { include: { subject: true } },
    },
  })

  const validatedQuestions = await db.question.count({
    where: { validatedById: user.teacher.id },
  })

  return NextResponse.json({
    teacher: {
      id: user.teacher.id,
      name: `${user.firstName} ${user.lastName}`,
      subjectIds,
    },
    assignments: user.teacher.assignments.map((a) => ({
      id: a.id,
      class: a.class ? { name: a.class.name, level: a.class.level?.name, studentCount: a.class._count.students } : null,
      subject: { name: a.subject.name, code: a.subject.code },
      schoolYear: a.schoolYear,
    })),
    recentAttempts: recentAttempts.map((a) => ({
      id: a.id,
      student: `${a.student.user.firstName} ${a.student.user.lastName}`,
      level: a.student.level?.name,
      exam: a.exam.title,
      subject: a.exam.subject.name,
      percentage: a.percentage,
      passed: a.passed,
      status: a.status,
      startedAt: a.startedAt,
    })),
    validatedQuestions,
  })
}
