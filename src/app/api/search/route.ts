import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/search — global search across lessons, questions, resources, announcements
export async function GET(req: NextRequest) {
  const session = await getSession()
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q')?.trim()
  if (!q || q.length < 2) return NextResponse.json({ results: [] })

  const results: any = {
    lessons: [],
    questions: [],
    resources: [],
    announcements: [],
  }

  // Lessons
  results.lessons = await db.lesson.findMany({
    where: {
      OR: [
        { title: { contains: q } },
        { content: { contains: q } },
      ],
      status: 'published',
    },
    select: {
      id: true,
      title: true,
      slug: true,
      estimatedMinutes: true,
      difficulty: true,
    },
    take: 10,
  })

  // Questions
  results.questions = await db.question.findMany({
    where: {
      prompt: { contains: q },
      status: 'VALIDATED',
    },
    select: {
      id: true,
      code: true,
      prompt: true,
      difficulty: true,
    },
    take: 10,
  })

  // Library resources
  results.resources = await db.libraryResource.findMany({
    where: {
      isPublic: true,
      OR: [
        { title: { contains: q } },
        { description: { contains: q } },
      ],
    },
    select: { id: true, title: true, type: true, url: true, thumbnailUrl: true },
    take: 10,
  })

  // Announcements
  results.announcements = await db.announcement.findMany({
    where: {
      status: 'published',
      OR: [
        { title: { contains: q } },
        { content: { contains: q } },
        ...(session ? [{ isPublic: true }] : [{ isPublic: true }]),
      ],
    },
    select: { id: true, title: true, content: true, category: true, publishAt: true },
    take: 10,
  })

  const total = results.lessons.length + results.questions.length + results.resources.length + results.announcements.length

  return NextResponse.json({ results, total })
}
