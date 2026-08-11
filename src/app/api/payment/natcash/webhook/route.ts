import { NextRequest, NextResponse } from 'next/server'
import { handleNatCashWebhook } from '@/lib/natcash-server'

// POST /api/payment/natcash/webhook — NatCash payment notifications
// ⚠️ Configurez cette URL dans votre dashboard NatCash Business
export async function POST(req: NextRequest) {
  try {
    const payload = await req.json()
    const result = await handleNatCashWebhook(payload)
    return NextResponse.json(result)
  } catch (e: any) {
    console.error('[natcash/webhook]', e)
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}
