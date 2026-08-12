import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/library — list library resources (public)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type')
  const subjectId = searchParams.get('subjectId')
  const levelCode = searchParams.get('levelCode')
  const q = searchParams.get('q')

  const where: any = { isPublic: true }
  if (type) where.type = type
  if (subjectId) where.subjectId = subjectId
  if (levelCode) where.levelCode = levelCode
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { description: { contains: q } },
      { author: { contains: q } },
    ]
  }

  const resources = await db.libraryResource.findMany({
    where,
    orderBy: { uploadedAt: 'desc' },
    take: 100,
  })

  return NextResponse.json({ resources })
}

// POST — create library resource (admin/teacher)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { title, description, type, url, author, publisher, year, language, subjectId, levelCode, tags, thumbnailUrl } = await req.json()
    if (!title || !url || !type) {
      return NextResponse.json({ error: 'title, url, type requis' }, { status: 400 })
    }

    const resource = await db.libraryResource.create({
      data: {
        title,
        description,
        type,
        url,
        author,
        publisher,
        year,
        language: language || 'fr',
        subjectId,
        levelCode,
        tags: JSON.stringify(tags || []),
        thumbnailUrl,
        uploadedById: session.id,
      },
    })

    return NextResponse.json({ resource })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
