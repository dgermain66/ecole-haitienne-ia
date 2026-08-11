import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const levelCode = searchParams.get('level')
  const subjectCode = searchParams.get('subject')

  const where: any = {}
  if (levelCode) {
    where.level = { code: levelCode }
  }
  if (subjectCode) {
    where.subject = { code: subjectCode }
  }

  const curriculums = await db.curriculum.findMany({
    where,
    include: {
      level: true,
      subject: true,
      units: {
        orderBy: { order: 'asc' },
        include: {
          chapters: {
            orderBy: { order: 'asc' },
            include: {
              lessons: {
                orderBy: { order: 'asc' },
                select: {
                  id: true,
                  title: true,
                  titleKreyol: true,
                  slug: true,
                  order: true,
                  estimatedMinutes: true,
                  difficulty: true,
                  status: true,
                  content: true,
                  examples: true,
                  objectives: true,
                },
              },
            },
          },
        },
      },
    },
  })

  return NextResponse.json({ curriculums })
}
