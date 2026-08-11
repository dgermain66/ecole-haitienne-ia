import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { createPaymentIntent, PAYMENT_PROVIDERS } from '@/lib/payment'

// POST /api/payment/checkout — Create payment intent
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { planCode, providerCode, currency } = await req.json()
    if (!planCode || !providerCode) {
      return NextResponse.json({ error: 'planCode et providerCode requis' }, { status: 400 })
    }

    const validProvider = PAYMENT_PROVIDERS.find((p) => p.code === providerCode)
    if (!validProvider) {
      return NextResponse.json({ error: 'Provider invalide' }, { status: 400 })
    }

    const result = await createPaymentIntent({
      userId: session.id,
      planCode,
      providerCode,
      currency: currency || 'HTG',
    })

    return NextResponse.json({
      paymentId: result.paymentId,
      providerTxId: result.providerTxId,
      amount: result.amount,
      currency: currency || 'HTG',
      instructions: result.instructions,
      provider: validProvider,
    })
  } catch (e: any) {
    console.error('[payment/checkout]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// GET /api/payment/checkout — list providers
export async function GET() {
  return NextResponse.json({ providers: PAYMENT_PROVIDERS })
}
