import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { getPlanByCode } from '@/lib/payment'
import { createNatCashPaymentRequest, isNatCashConfigured } from '@/lib/natcash-server'

// POST /api/payment/natcash/initiate — Initiate NatCash payment
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { planCode, userPhone } = await req.json()
    if (!planCode) {
      return NextResponse.json({ error: 'planCode requis' }, { status: 400 })
    }

    const plan = await getPlanByCode(planCode)
    if (!plan) {
      return NextResponse.json({ error: 'Plan introuvable' }, { status: 404 })
    }

    // Créer le paiement en base (pending)
    const payment = await db.payment.create({
      data: {
        userId: session.id,
        planId: plan.id,
        amount: plan.priceHTG,
        currency: 'HTG',
        paymentMethod: 'mobile_money',
        provider: 'natcash',
        providerTxId: `NATCASH-PENDING-${Date.now()}`,
        status: 'pending',
        metadata: JSON.stringify({ planCode, provider: 'natcash', userPhone }),
      },
    })

    // Demander à NatCash
    const result = await createNatCashPaymentRequest({
      paymentId: payment.id,
      planCode: plan.code,
      planName: plan.name,
      amount: plan.priceHTG,
      currency: 'HTG',
      userPhone,
      userId: session.id,
    })

    // Mettre à jour avec le natcashTxId
    await db.payment.update({
      where: { id: payment.id },
      data: { providerTxId: result.natcashTxId },
    })

    return NextResponse.json({
      paymentId: payment.id,
      natcashTxId: result.natcashTxId,
      status: result.status,
      instructions: result.instructions,
      ussd: result.ussd,
      qrCode: result.qrCode,
      isDemo: !isNatCashConfigured(),
    })
  } catch (e: any) {
    console.error('[natcash/initiate]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
