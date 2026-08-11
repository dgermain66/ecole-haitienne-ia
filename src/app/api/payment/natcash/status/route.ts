import { NextRequest, NextResponse } from 'next/server'
import { checkNatCashTransactionStatus, isNatCashConfigured } from '@/lib/natcash-server'

// GET /api/payment/natcash/status?txId=xxx — Check transaction status
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const txId = searchParams.get('txId')
  if (!txId) {
    return NextResponse.json({ error: 'txId requis' }, { status: 400 })
  }

  if (!isNatCashConfigured()) {
    return NextResponse.json({
      status: 'pending',
      message: 'Mode démo — NatCash API non configurée',
    })
  }

  try {
    const status = await checkNatCashTransactionStatus(txId)
    return NextResponse.json(status)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
