import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { sendPushNotification, broadcastPushNotification, isPushConfigured } from '@/lib/push-server'

// POST /api/push/send — Send push notification
// Body: { userId?, title, body, url?, broadcast? }
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  if (!isPushConfigured()) {
    return NextResponse.json({
      error: 'Push non configuré',
      mode: 'demo',
    }, { status: 503 })
  }

  try {
    const { userId, title, body, url, broadcast } = await req.json()

    // Only admins can broadcast or send to other users
    const canBroadcast = ['SUPER_ADMIN', 'ADMIN'].includes(session.role)
    if (broadcast && !canBroadcast) {
      return NextResponse.json({ error: 'Diffusion réservée aux admins' }, { status: 403 })
    }
    if (userId && userId !== session.id && !canBroadcast) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
    }

    const result = broadcast
      ? await broadcastPushNotification({ title, body, url })
      : await sendPushNotification({
          userId: userId || session.id,
          title,
          body,
          url,
        })

    return NextResponse.json(result)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
