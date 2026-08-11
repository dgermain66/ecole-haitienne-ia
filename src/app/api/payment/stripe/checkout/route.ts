import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { getPlanByCode } from '@/lib/payment'
import { createStripeCheckoutSession, isStripeConfigured } from '@/lib/stripe-server'

// POST /api/payment/stripe/checkout — Create Stripe Checkout Session
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  if (!isStripeConfigured()) {
    return NextResponse.json({
      error: 'Stripe non configuré',
      mode: 'demo',
      message: 'Ajoutez STRIPE_SECRET_KEY et NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY dans .env pour activer les vrais paiements.',
    }, { status: 503 })
  }

  try {
    const { planCode } = await req.json()
    if (!planCode) {
      return NextResponse.json({ error: 'planCode requis' }, { status: 400 })
    }

    const plan = await getPlanByCode(planCode)
    if (!plan) {
      return NextResponse.json({ error: 'Plan introuvable' }, { status: 404 })
    }

    const user = await db.user.findUnique({ where: { id: session.id } })
    if (!user) {
      return NextResponse.json({ error: 'Utilisateur introuvable' }, { status: 404 })
    }

    // Créer le paiement en base (pending)
    const payment = await db.payment.create({
      data: {
        userId: session.id,
        planId: plan.id,
        amount: plan.priceUSD,
        currency: 'USD', // Stripe ne supporte pas HTG
        paymentMethod: 'card',
        provider: 'stripe',
        providerTxId: `STRIPE-PENDING-${Date.now()}`,
        status: 'pending',
        metadata: JSON.stringify({ planCode, provider: 'stripe' }),
      },
    })

    // Créer la session Stripe Checkout
    const result = await createStripeCheckoutSession({
      paymentId: payment.id,
      planCode: plan.code,
      planName: plan.name,
      amount: plan.priceUSD,
      currency: 'USD',
      userId: session.id,
      userEmail: user.email,
    })

    return NextResponse.json({
      sessionId: result.sessionId,
      url: result.sessionUrl,
      paymentId: payment.id,
    })
  } catch (e: any) {
    console.error('[stripe/checkout]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
