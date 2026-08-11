import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/bulletin?studentId=xxx&period=trimestre1
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const studentId = searchParams.get('studentId')
  const period = searchParams.get('period') || 'trimestre1'
  const year = searchParams.get('year') || '2025-2026'

  if (!studentId) {
    return NextResponse.json({ error: 'studentId requis' }, { status: 400 })
  }

  // Permission check: parent linked to student, or admin, or student themselves
  const user = await db.user.findUnique({
    where: { id: session.id },
    include: { parent: true, student: true, admin: true },
  })
  
  const isParent = user?.parent && JSON.parse(user.parent.studentIds || '[]').includes(studentId)
  const isSelf = user?.student?.id === studentId
  const isAdmin = user?.admin || session.role === 'SUPER_ADMIN'
  
  if (!isParent && !isSelf && !isAdmin) {
    return NextResponse.json({ error: 'Accès non autorisé à ce bulletin' }, { status: 403 })
  }

  const student = await db.student.findUnique({
    where: { id: studentId },
    include: {
      user: { select: { firstName: true, lastName: true, email: true } },
      level: true,
      class: true,
      school: true,
      grades: {
        where: { periodLabel: { contains: period } },
        include: { subject: true },
      },
      examAttempts: {
        where: { status: 'GRADED' },
        include: { exam: { include: { subject: true } } },
        orderBy: { startedAt: 'desc' },
      },
      attendance: { take: 100 },
      progress: true,
    },
  })

  if (!student) {
    return NextResponse.json({ error: 'Élève introuvable' }, { status: 404 })
  }

  // Build grades by subject
  const gradesBySubject: Record<string, any> = {}
  for (const g of student.grades) {
    const subjectName = g.subject.name
    if (!gradesBySubject[subjectName]) {
      gradesBySubject[subjectName] = { subject: subjectName, grades: [], avg: 0, max: 20 }
    }
    gradesBySubject[subjectName].grades.push({
      score: g.score,
      max: g.maxScore,
      appreciation: g.appreciation,
    })
  }

  // Calculate averages
  const subjectAverages: Array<{ subject: string; average: number; appreciation: string }> = []
  let globalSum = 0
  let subjectCount = 0
  
  for (const subj of Object.values(gradesBySubject) as any[]) {
    if (subj.grades.length > 0) {
      const avg = subj.grades.reduce((s: number, g: any) => s + (g.score / g.max) * 20, 0) / subj.grades.length
      subj.average = Math.round(avg * 100) / 100
      subjectAverages.push({
        subject: subj.subject,
        average: subj.average,
        appreciation: subj.average >= 16 ? 'Très bien' : subj.average >= 14 ? 'Bien' : subj.average >= 12 ? 'Assez bien' : subj.average >= 10 ? 'Passable' : 'Insuffisant',
      })
      globalSum += subj.average
      subjectCount++
    }
  }

  const globalAverage = subjectCount > 0 ? globalSum / subjectCount : 0
  const absences = student.attendance.filter(a => a.status === 'absent').length

  const bulletin = {
    student: {
      firstName: student.user.firstName,
      lastName: student.user.lastName,
      matricule: student.matricule,
      level: student.level?.name || '',
      class: student.class?.name || '',
      school: student.school?.name || 'École Haïtienne IA',
    },
    period,
    year,
    subjects: subjectAverages,
    globalAverage: Math.round(globalAverage * 100) / 100,
    absences,
    appreciation: globalAverage >= 16 ? 'Excellent trimestre' :
                 globalAverage >= 14 ? 'Très bon trimestre' :
                 globalAverage >= 12 ? 'Bon trimestre, efforts à poursuivre' :
                 globalAverage >= 10 ? 'Trimestre acceptable, des progrès sont nécessaires' :
                 'Trimestre insuffisant, un renforcement est nécessaire',
    recommendation: globalAverage >= 14 
      ? 'Continue ainsi, tu es sur la bonne voie !'
      : 'Concentre-toi sur les matières où tes notes sont basses.',
    generatedAt: new Date().toISOString(),
  }

  return NextResponse.json(bulletin)
}

// POST /api/bulletin — generate/save a bulletin
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { studentId, periodType, periodLabel, schoolYear } = await req.json()
    
    const existing = await db.bulletin.findFirst({
      where: { studentId, periodType, periodLabel, schoolYear },
    })
    
    if (existing) {
      return NextResponse.json({ bulletin: existing, message: 'Bulletin déjà existant' })
    }

    const bulletin = await db.bulletin.create({
      data: {
        studentId,
        periodType,
        periodLabel,
        schoolYear,
        status: 'draft',
      },
    })

    return NextResponse.json({ bulletin })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
