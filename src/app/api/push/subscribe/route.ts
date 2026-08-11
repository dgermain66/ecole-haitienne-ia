import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { subscribeToPush, isPushConfigured } from '@/lib/push-server'

// POST /api/push/subscribe — Subscribe to push notifications
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  if (!isPushConfigured()) {
    return NextResponse.json({
      error: 'Push non configuré',
      mode: 'demo',
      message: 'Générez les clés VAPID avec : npx web-push generate-vapid-keys',
    }, { status: 503 })
  }

  try {
    const subscription = await req.json()
    if (!subscription?.endpoint || !subscription?.keys?.p256dh || !subscription?.keys?.auth) {
      return NextResponse.json({ error: 'Subscription invalide' }, { status: 400 })
    }

    const userAgent = req.headers.get('user-agent') || undefined
    await subscribeToPush({
      userId: session.id,
      subscription,
      userAgent,
    })

    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
