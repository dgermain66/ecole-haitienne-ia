import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/attendance — list attendance records
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const studentId = searchParams.get('studentId')
  const classId = searchParams.get('classId')
  const date = searchParams.get('date')

  const where: any = {}
  if (studentId) where.studentId = studentId
  if (date) {
    const d = new Date(date)
    const next = new Date(d)
    next.setDate(d.getDate() + 1)
    where.date = { gte: d, lt: next }
  }

  // Students: only their own attendance
  if (session.role === 'STUDENT') {
    const user = await db.user.findUnique({
      where: { id: session.id },
      include: { student: true },
    })
    if (!user?.student) return NextResponse.json({ attendance: [] })
    where.studentId = user.student.id
  }

  // Parents: only their children's
  if (session.role === 'PARENT') {
    const parent = await db.parent.findFirst({ where: { userId: session.id } })
    if (!parent) return NextResponse.json({ attendance: [] })
    const childIds: string[] = JSON.parse(parent.studentIds || '[]')
    where.studentId = { in: childIds }
  }

  const records = await db.attendance.findMany({
    where,
    include: {
      student: { include: { user: { select: { firstName: true, lastName: true } } } },
    },
    orderBy: { date: 'desc' },
    take: 100,
  })

  return NextResponse.json({ attendance: records })
}

// POST — record attendance (teacher/admin)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { studentId, date, status, subjectId, notes } = await req.json()
    if (!studentId || !date || !status) {
      return NextResponse.json({ error: 'studentId, date, status requis' }, { status: 400 })
    }

    const record = await db.attendance.create({
      data: {
        studentId,
        date: new Date(date),
        status,
        subjectId,
        notes,
      },
    })

    return NextResponse.json({ record })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
