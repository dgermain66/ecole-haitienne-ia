import { NextRequest, NextResponse } from 'next/server'
import { confirmPayment } from '@/lib/payment'

// POST /api/payment/confirm — Confirm payment (mock — in prod: webhook from provider)
export async function POST(req: NextRequest) {
  try {
    const { paymentId, providerTxId } = await req.json()
    if (!paymentId || !providerTxId) {
      return NextResponse.json({ error: 'paymentId et providerTxId requis' }, { status: 400 })
    }

    const result = await confirmPayment({ paymentId, providerTxId })

    return NextResponse.json(result)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
