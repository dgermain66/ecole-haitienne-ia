import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/announcements — list announcements visible to user
export async function GET(req: NextRequest) {
  const session = await getSession()
  const { searchParams } = new URL(req.url)
  const audience = searchParams.get('audience')

  if (!session) {
    // Public only
    const publicAnns = await db.announcement.findMany({
      where: { isPublic: true, status: 'published' },
      include: { author: { select: { firstName: true, lastName: true, role: true } } },
      orderBy: [{ isPinned: 'desc' }, { publishAt: 'desc' }],
      take: 20,
    })
    return NextResponse.json({ announcements: publicAnns })
  }

  // Build audience filter
  const userAudiences = ['all', session.role.toLowerCase()]
  const where: any = {
    status: 'published',
    OR: [
      { audience: { in: userAudiences } },
      { isPublic: true },
    ],
  }
  if (audience) where.audience = audience

  const announcements = await db.announcement.findMany({
    where,
    include: {
      author: { select: { firstName: true, lastName: true, role: true } },
    },
    orderBy: [{ isPinned: 'desc' }, { publishAt: 'desc' }],
    take: 50,
  })

  // Mark read status
  const annWithReadFlag = announcements.map((a) => {
    const readBy: string[] = JSON.parse(a.readBy || '[]')
    return { ...a, isRead: readBy.includes(session.id) }
  })

  return NextResponse.json({ announcements: annWithReadFlag })
}

// POST /api/announcements — create announcement (admin/teacher)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'TEACHER'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { title, content, category, audience, priority, isPinned, isPublic, expiresAt, levelCode } = await req.json()
    if (!title || !content) {
      return NextResponse.json({ error: 'title et content requis' }, { status: 400 })
    }

    const announcement = await db.announcement.create({
      data: {
        title,
        content,
        category: category || 'general',
        audience: audience || 'all',
        priority: priority || 'normal',
        isPinned: isPinned || false,
        isPublic: isPublic || false,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        levelCode,
        authorId: session.id,
        publishAt: new Date(),
      },
    })

    return NextResponse.json({ announcement })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// PATCH — mark as read
export async function PATCH(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  try {
    const { announcementId } = await req.json()
    const ann = await db.announcement.findUnique({ where: { id: announcementId } })
    if (!ann) return NextResponse.json({ error: 'Introuvable' }, { status: 404 })

    const readBy: string[] = JSON.parse(ann.readBy || '[]')
    if (!readBy.includes(session.id)) {
      readBy.push(session.id)
      await db.announcement.update({
        where: { id: announcementId },
        data: { readBy: JSON.stringify(readBy) },
      })
    }
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
