import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/discipline — list discipline records (admin/teacher/parent)
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const studentId = searchParams.get('studentId')

  const where: any = {}
  if (studentId) where.studentId = studentId

  // Parents can only see their children's records
  if (session.role === 'PARENT') {
    const parent = await db.parent.findFirst({ where: { userId: session.id } })
    if (!parent) return NextResponse.json({ records: [] })
    const childIds: string[] = JSON.parse(parent.studentIds || '[]')
    where.studentId = { in: childIds }
  }

  const records = await db.disciplineRecord.findMany({
    where,
    include: {
      student: { include: { user: { select: { firstName: true, lastName: true } } } },
      recordedBy: { select: { firstName: true, lastName: true } },
    },
    orderBy: { date: 'desc' },
    take: 100,
  })

  return NextResponse.json({ records })
}

// POST — create discipline record (teacher/admin)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { studentId, type, category, title, description, severity, sanction, sanctionDuration } = await req.json()
    if (!studentId || !type || !title || !description) {
      return NextResponse.json({ error: 'studentId, type, title, description requis' }, { status: 400 })
    }

    const record = await db.disciplineRecord.create({
      data: {
        studentId,
        recordedById: session.id,
        type,
        category: category || 'behavior',
        title,
        description,
        severity: severity || 'low',
        sanction,
        sanctionDuration,
      },
    })

    return NextResponse.json({ record })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
