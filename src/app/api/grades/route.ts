import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/grades — list grades
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const studentId = searchParams.get('studentId')
  const subjectId = searchParams.get('subjectId')

  const where: any = {}
  if (studentId) where.studentId = studentId
  if (subjectId) where.subjectId = subjectId

  // Limit to own grades for students
  if (session.role === 'STUDENT') {
    const user = await db.user.findUnique({
      where: { id: session.id },
      include: { student: true },
    })
    if (!user?.student) return NextResponse.json({ grades: [] })
    where.studentId = user.student.id
  }

  const grades = await db.grade.findMany({
    where,
    include: {
      subject: true,
      student: { include: { user: { select: { firstName: true, lastName: true } } } },
    },
    orderBy: { createdAt: 'desc' },
    take: 100,
  })

  return NextResponse.json({ grades })
}

// POST — create grade (teacher/admin)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { studentId, subjectId, score, maxScore, weight, periodType, periodLabel, appreciation, levelId } = await req.json()
    if (!studentId || !subjectId || score === undefined || !maxScore) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 })
    }

    const grade = await db.grade.create({
      data: {
        studentId,
        subjectId,
        levelId,
        score,
        maxScore,
        weight: weight || 1,
        periodType: periodType || 'trimestre',
        periodLabel: periodLabel || 'Trimestre 1',
        appreciation,
      },
    })

    return NextResponse.json({ grade })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
