import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { getUserActiveSubscription } from '@/lib/payment'

// GET /api/payment/subscription — current user subscription
export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const subscription = await getUserActiveSubscription(session.id)
  if (!subscription) {
    return NextResponse.json({ subscription: null, hasPremium: false })
  }

  return NextResponse.json({
    subscription: {
      id: subscription.id,
      planCode: subscription.plan.code,
      planName: subscription.plan.name,
      status: subscription.status,
      startedAt: subscription.startedAt,
      currentPeriodEnd: subscription.currentPeriodEnd,
      features: JSON.parse(subscription.plan.features || '[]'),
    },
    hasPremium: subscription.plan.code !== 'free',
  })
}
