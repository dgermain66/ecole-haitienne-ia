import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/schedule — list schedule entries
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const classId = searchParams.get('classId')
  const teacherId = searchParams.get('teacherId')

  const where: any = { isActive: true }
  if (classId) where.classId = classId
  if (teacherId) where.teacherId = teacherId

  const entries = await db.scheduleEntry.findMany({
    where,
    include: {
      subject: true,
      class: { include: { level: true } },
      teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
    },
    orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
  })

  return NextResponse.json({ schedule: entries })
}

// POST — create schedule entry (admin/teacher)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { classId, teacherId, subjectId, dayOfWeek, startTime, endTime, room, type, recurrence } = await req.json()
    if (!subjectId || dayOfWeek === undefined || !startTime || !endTime) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 })
    }

    const entry = await db.scheduleEntry.create({
      data: {
        classId,
        teacherId,
        subjectId,
        dayOfWeek,
        startTime,
        endTime,
        room,
        type: type || 'course',
        recurrence: recurrence || 'weekly',
        schoolYear: '2025-2026',
      },
    })

    return NextResponse.json({ entry })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
