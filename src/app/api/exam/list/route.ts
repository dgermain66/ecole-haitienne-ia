import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const levelCode = searchParams.get('level')
  const subjectCode = searchParams.get('subject')

  const where: any = { status: 'published' }
  if (levelCode) where.level = { code: levelCode }
  if (subjectCode) where.subject = { code: subjectCode }

  const exams = await db.exam.findMany({
    where,
    include: {
      level: true,
      subject: true,
      _count: { select: { questions: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ exams })
}
