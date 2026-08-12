import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/calendar — list school calendar events
export async function GET(req: NextRequest) {
  const session = await getSession()
  const { searchParams } = new URL(req.url)
  const from = searchParams.get('from')
  const to = searchParams.get('to')

  const where: any = {}
  if (from || to) {
    where.startDate = {}
    if (from) where.startDate.gte = new Date(from)
    if (to) where.startDate.lte = new Date(to)
  }

  if (!session) {
    where.isPublic = true
  } else {
    where.OR = [
      { isPublic: true },
      { audience: 'all' },
      { audience: session.role.toLowerCase() },
    ]
  }

  const events = await db.calendarEvent.findMany({
    where,
    orderBy: { startDate: 'asc' },
    take: 100,
  })

  return NextResponse.json({ events })
}

// POST — create event (admin/teacher)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { title, description, location, startDate, endDate, allDay, type, audience, classId, color, isPublic } = await req.json()
    if (!title || !startDate) return NextResponse.json({ error: 'title et startDate requis' }, { status: 400 })

    const event = await db.calendarEvent.create({
      data: {
        title,
        description,
        location,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        allDay: allDay ?? false,
        type: type || 'event',
        audience: audience || 'all',
        classId,
        color: color || '#059669',
        isPublic: isPublic || false,
        authorId: session.id,
      },
    })

    return NextResponse.json({ event })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
