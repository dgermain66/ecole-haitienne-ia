import { NextRequest, NextResponse } from 'next/server'
import { getStripeSessionStatus, isStripeConfigured } from '@/lib/stripe-server'

// GET /api/payment/stripe/session?sessionId=xxx — Get session status
export async function GET(req: NextRequest) {
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: 'Stripe non configuré' }, { status: 503 })
  }
  const { searchParams } = new URL(req.url)
  const sessionId = searchParams.get('sessionId')
  if (!sessionId) {
    return NextResponse.json({ error: 'sessionId requis' }, { status: 400 })
  }

  try {
    const status = await getStripeSessionStatus(sessionId)
    return NextResponse.json(status)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
