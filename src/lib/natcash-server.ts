// =====================================================================
// NATCASH — Intégration Mobile Money Haïtien (BNC)
// =====================================================================
// NatCash est le service de mobile money de la Banque Nationale de Crédit (BNC).
//
// ⚠️ NOTE IMPORTANTE : L'API NatCash Business n'est pas publiquement documentée.
// Les paramètres officiels doivent être obtenus en contactant NatCash Business :
//   - Email : natcash@bnc.ht
//   - Téléphone : +509 2812-0000
//   - Site : https://www.natcash.net
//
// Cette implémentation suit le modèle standard des APIs de mobile money :
// 1. Création d'une demande de paiement (merchant → NatCash)
// 2. Notification push au client (USSD / app NatCash)
// 3. Webhook de confirmation après validation par le client
//
// En l'absence de credentials, le mode DÉMO simule le flux.
// =====================================================================

import { db } from '@/lib/db'
import { confirmPayment } from '@/lib/payment'

export function isNatCashConfigured(): boolean {
  return !!process.env.NATCASH_MERCHANT_ID && !!process.env.NATCASH_API_KEY
}

// =====================================================================
// 1. CRÉER UNE DEMANDE DE PAIEMENT NATCASH
// =====================================================================

export async function createNatCashPaymentRequest({
  paymentId,
  planCode,
  planName,
  amount,
  currency,
  userPhone,
  userId,
}: {
  paymentId: string
  planCode: string
  planName: string
  amount: number
  currency: string // HTG ou USD
  userPhone?: string // numéro NatCash du client (optionnel — sinon, il saisit lui-même)
  userId: string
}): Promise<{
  natcashTxId: string
  status: 'pending' | 'completed' | 'failed'
  instructions: string
  ussd?: string
  qrCode?: string
}> {
  const merchantId = process.env.NATCASH_MERCHANT_ID
  const apiKey = process.env.NATCASH_API_KEY
  const apiSecret = process.env.NATCASH_API_SECRET
  const baseUrl = process.env.NATCASH_API_BASE_URL || 'https://api.natcash.net'

  // Génère un ID de transaction unique
  const natcashTxId = `NC-${Date.now()}-${Math.floor(Math.random() * 10000)}`

  // Si NatCash n'est pas configuré → mode DÉMO
  if (!merchantId || !apiKey) {
    return {
      natcashTxId,
      status: 'pending',
      instructions: 'Mode démo : cliquez sur "Confirmer le paiement" pour simuler la validation.',
      ussd: '*114#',
    }
  }

  // =====================================================================
  // PAIEMENT RÉEL — Appel API NatCash
  // =====================================================================
  // ⚠️ Format exact à confirmer avec NatCash Business.
  // Hypothèse basée sur le standard des APIs mobile money :
  try {
    const body = {
      merchantId,
      merchantApiKey: apiKey,
      transactionId: natcashTxId,
      amount,
      currency,
      description: `${planName} — École Haïtienne IA`,
      customerMsisdn: userPhone,
      callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/natcash/webhook`,
      // Pour identifier le paiement dans le webhook
      reference: paymentId,
    }

    const response = await fetch(`${baseUrl}/v1/payments/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiSecret}`,
        'X-Merchant-Id': merchantId,
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error(`NatCash API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()

    // Log
    await db.paymentLog.create({
      data: {
        paymentId,
        userId,
        provider: 'natcash',
        event: 'payment.request.created',
        payload: JSON.stringify({ natcashTxId, amount, currency }),
      },
    })

    return {
      natcashTxId: data.transactionId || natcashTxId,
      status: 'pending',
      instructions: 'Composez *114# ou ouvrez l\'app NatCash pour valider la transaction.',
      ussd: '*114#',
      qrCode: data.qrCode,
    }
  } catch (error: any) {
    console.error('[NatCash] Erreur création paiement:', error)

    // En cas d'erreur API, on tombe en mode démo pour ne pas bloquer
    await db.paymentLog.create({
      data: {
        paymentId,
        userId,
        provider: 'natcash',
        event: 'payment.request.error',
        payload: JSON.stringify({ error: error.message }),
      },
    })

    return {
      natcashTxId,
      status: 'pending',
      instructions: 'Mode démo (API NatCash inaccessible). Cliquez sur "Confirmer" pour simuler.',
      ussd: '*114#',
    }
  }
}

// =====================================================================
// 2. VÉRIFIER LE STATUT D'UNE TRANSACTION NATCASH
// =====================================================================

export async function checkNatCashTransactionStatus(natcashTxId: string): Promise<{
  status: 'pending' | 'completed' | 'failed'
  amount?: number
  currency?: string
  paidAt?: Date
}> {
  const merchantId = process.env.NATCASH_MERCHANT_ID
  const apiKey = process.env.NATCASH_API_KEY
  const apiSecret = process.env.NATCASH_API_SECRET
  const baseUrl = process.env.NATCASH_API_BASE_URL || 'https://api.natcash.net'

  if (!merchantId || !apiKey) {
    // Mode démo
    return { status: 'pending' }
  }

  try {
    const response = await fetch(`${baseUrl}/v1/payments/${natcashTxId}/status`, {
      headers: {
        'Authorization': `Bearer ${apiSecret}`,
        'X-Merchant-Id': merchantId,
      },
    })

    if (!response.ok) {
      throw new Error(`Status check failed: ${response.status}`)
    }

    const data = await response.json()
    return {
      status: data.status === 'SUCCESS' ? 'completed' : data.status === 'FAILED' ? 'failed' : 'pending',
      amount: data.amount,
      currency: data.currency,
      paidAt: data.paidAt ? new Date(data.paidAt) : undefined,
    }
  } catch (error) {
    console.error('[NatCash] Erreur status check:', error)
    return { status: 'pending' }
  }
}

// =====================================================================
// 3. WEBHOOK NATCASH — Réception des notifications de paiement
// =====================================================================

export async function handleNatCashWebhook(payload: any): Promise<{ received: boolean; status?: string }> {
  // ⚠️ Format exact à confirmer avec NatCash Business.
  // Hypothèse standard : payload contient transactionId, status, reference

  const { transactionId, status, reference, amount, currency } = payload

  if (!transactionId || !reference) {
    return { received: false }
  }

  // Log
  await db.paymentLog.create({
    data: {
      paymentId: reference,
      provider: 'natcash',
      event: `webhook.${status}`,
      payload: JSON.stringify(payload),
    },
  })

  // Trouver le paiement par référence (= paymentId)
  const payment = await db.payment.findUnique({
    where: { id: reference },
    include: { plan: true },
  })

  if (!payment) {
    console.warn(`[NatCash Webhook] Paiement introuvable: ${reference}`)
    return { received: false }
  }

  // Mettre à jour le providerTxId
  await db.payment.update({
    where: { id: reference },
    data: {
      providerTxId: transactionId,
    },
  })

  // Si le paiement est confirmé, activer l'abonnement
  if (status === 'SUCCESS' || status === 'COMPLETED') {
    await confirmPayment({
      paymentId: reference,
      providerTxId: transactionId,
    })
  } else if (status === 'FAILED' || status === 'CANCELLED') {
    await db.payment.update({
      where: { id: reference },
      data: { status: 'failed' },
    })
  }

  return { received: true, status }
}
