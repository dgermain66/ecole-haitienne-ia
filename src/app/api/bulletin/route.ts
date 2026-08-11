import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/bulletin?studentId=xxx&period=trimestre1
// Generates a bulletin (report card) for the student
export async function GET(req: Request) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const studentId = searchParams.get('studentId')
  if (!studentId) {
    return NextResponse.json({ error: 'studentId requis' }, { status: 400 })
  }

  // Check permissions: own student, parent of student, teacher, or admin
  const user = await db.user.findUnique({
    where: { id: session.id },
    include: {
      student: true,
      parent: true,
      teacher: true,
      admin: true,
    },
  })

  const student = await db.student.findUnique({
    where: { id: studentId },
    include: {
      user: true,
      level: true,
      class: { include: { school: true } },
      grades: {
        include: { subject: true },
        orderBy: { createdAt: 'desc' },
      },
      examAttempts: {
        include: { exam: { include: { subject: true } } },
        orderBy: { startedAt: 'desc' },
      },
      progress: { include: { lesson: true } },
      attendance: { orderBy: { date: 'desc' } },
    },
  })

  if (!student) {
    return NextResponse.json({ error: 'Élève introuvable' }, { status: 404 })
  }

  // Permission check
  const isOwn = user?.student?.id === student.id
  const isParent = user?.parent && JSON.parse(user.parent.studentIds || '[]').includes(student.id)
  const isAdmin = user?.admin || user?.role === 'SUPER_ADMIN'
  if (!isOwn && !isParent && !isAdmin) {
    return NextResponse.json({ error: 'Non autorisé à voir ce bulletin' }, { status: 403 })
  }

  // Compute grades by subject
  const gradesBySubject: Record<string, any[]> = {}
  for (const g of student.grades) {
    const key = g.subjectId
    if (!gradesBySubject[key]) gradesBySubject[key] = []
    gradesBySubject[key].push(g)
  }

  const subjectsWithGrades = await Promise.all(
    Object.entries(gradesBySubject).map(async ([subjectId, grades]) => {
      const subject = grades[0].subject
      const avg = grades.reduce((s, g) => s + (g.score / g.maxScore) * 20, 0) / grades.length
      return {
        subjectId,
        subjectName: subject.name,
        subjectCode: subject.code,
        grades: grades.map((g) => ({
          score: g.score,
          maxScore: g.maxScore,
          period: g.periodLabel,
          appreciation: g.appreciation,
          normalized: (g.score / g.maxScore) * 20,
        })),
        average20: Math.round(avg * 100) / 100,
        averagePct: Math.round((avg / 20) * 1000) / 10,
        appreciation: avg >= 16 ? 'Excellent' : avg >= 14 ? 'Très bien' : avg >= 12 ? 'Bien' : avg >= 10 ? 'Passable' : 'Insuffisant',
      }
    })
  )

  const overallAvg20 = subjectsWithGrades.length > 0
    ? subjectsWithGrades.reduce((s, sub) => s + sub.average20, 0) / subjectsWithGrades.length
    : 0

  const totalAbsences = student.attendance.filter((a) => a.status === 'absent').length
  const totalLate = student.attendance.filter((a) => a.status === 'late').length

  const examAvg = student.examAttempts.filter((a) => a.percentage != null).length > 0
    ? student.examAttempts.filter((a) => a.percentage != null).reduce((s, a) => s + (a.percentage || 0), 0) /
      student.examAttempts.filter((a) => a.percentage != null).length
    : 0

  const totalLessons = student.progress.length
  const completedLessons = student.progress.filter((p) => p.status === 'completed' || p.status === 'mastered').length

  const bulletin = {
    school: {
      name: student.class?.school?.name || 'École Haïtienne IA',
      address: student.class?.school?.address || 'Port-au-Prince, Haïti',
      year: new Date().getFullYear().toString() + '-' + (new Date().getFullYear() + 1).toString(),
    },
    student: {
      id: student.id,
      matricule: student.matricule,
      firstName: student.user.firstName,
      lastName: student.user.lastName,
      level: student.level?.name || 'Non assigné',
      className: student.class?.name || 'Non assigné',
    },
    period: {
      type: 'Trimestriel',
      label: 'Trimestre 1',
      generatedAt: new Date().toISOString(),
    },
    subjects: subjectsWithGrades,
    summary: {
      overallAverage20: Math.round(overallAvg20 * 100) / 100,
      overallAveragePct: Math.round((overallAvg20 / 20) * 1000) / 10,
      appreciation: overallAvg20 >= 16 ? 'Excellent travail' :
                    overallAvg20 >= 14 ? 'Très bon trimestre' :
                    overallAvg20 >= 12 ? 'Bon trimestre, continuez ainsi' :
                    overallAvg20 >= 10 ? 'Trimestre acceptable, des efforts à fournir' :
                    'Trimestre insuffisant, un suivi renforcé est nécessaire',
      examAverage: Math.round(examAvg * 10) / 10,
      absences: totalAbsences,
      late: totalLate,
      totalLessons,
      completedLessons,
      lessonProgressPct: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
    },
    recommendations: [
      overallAvg20 < 10 ? 'Renforcer les bases dans les matières faibles' : 'Maintenir le rythme de travail',
      totalAbsences > 5 ? 'Améliorer l\'assiduité' : null,
      examAvg < 50 ? 'Travailler la préparation aux examens' : null,
    ].filter(Boolean),
  }

  return NextResponse.json({ bulletin })
}
