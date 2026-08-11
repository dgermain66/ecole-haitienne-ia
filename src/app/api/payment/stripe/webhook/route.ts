import { NextRequest, NextResponse } from 'next/server'
import { handleStripeWebhook } from '@/lib/stripe-server'

// POST /api/payment/stripe/webhook — Stripe webhook
// ⚠️ Le body brut doit être reçu (pas de JSON.parse) pour vérifier la signature
export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get('stripe-signature')
    if (!signature) {
      return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
    }

    const rawBody = await req.text()

    const result = await handleStripeWebhook(rawBody, signature)
    return NextResponse.json(result)
  } catch (e: any) {
    console.error('[stripe/webhook]', e)
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}
