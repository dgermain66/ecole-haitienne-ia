import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/classes — list all classes (admin/teacher)
export async function GET() {
  const classes = await db.class.findMany({
    include: {
      level: true,
      school: true,
      _count: {
        select: {
          students: true,
          scheduleEntries: true,
          homeworks: true,
        },
      },
    },
    orderBy: { name: 'asc' },
  })

  return NextResponse.json({ classes })
}
