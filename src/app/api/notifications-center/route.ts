import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/notifications-center — list notifications + unread announcements
export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  // Get DB notifications
  const notifications = await db.notification.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })

  // Get unread announcements
  const userAudiences = ['all', session.role.toLowerCase()]
  const announcements = await db.announcement.findMany({
    where: {
      status: 'published',
      OR: [{ audience: { in: userAudiences } }, { isPublic: true }],
    },
    orderBy: [{ isPinned: 'desc' }, { publishAt: 'desc' }],
    take: 50,
  })

  const unreadAnnouncements = announcements.filter((a) => {
    const readBy: string[] = JSON.parse(a.readBy || '[]')
    return !readBy.includes(session.id)
  })

  const unreadCount = notifications.filter((n) => !n.isRead).length + unreadAnnouncements.length

  return NextResponse.json({
    notifications,
    unreadAnnouncements: unreadAnnouncements.map((a) => ({
      id: a.id,
      title: a.title,
      category: a.category,
      priority: a.priority,
      publishAt: a.publishAt,
    })),
    unreadCount,
  })
}

// PATCH — mark notification as read
export async function PATCH(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  try {
    const { notificationId } = await req.json()
    await db.notification.update({
      where: { id: notificationId, userId: session.id },
      data: { isRead: true },
    })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
