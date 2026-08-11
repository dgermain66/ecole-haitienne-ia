// =====================================================================
// STRIPE — Intégration réelle
// =====================================================================
// Docs : https://stripe.com/docs/api
// Webhooks : https://dashboard.stripe.com/webhooks
// =====================================================================

import Stripe from 'stripe'
import { db } from '@/lib/db'
import { confirmPayment } from '@/lib/payment'

let stripeInstance: Stripe | null = null

export function getStripe(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) return null
  if (!stripeInstance) {
    stripeInstance = new Stripe(secretKey, {
      apiVersion: '2024-12-18.acacia',
      typescript: true,
    })
  }
  return stripeInstance
}

export function isStripeConfigured(): boolean {
  return !!process.env.STRIPE_SECRET_KEY && !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
}

// =====================================================================
// 1. CRÉER UNE SESSION DE PAIEMENT STRIPE CHECKOUT
// =====================================================================

export async function createStripeCheckoutSession({
  paymentId,
  planCode,
  planName,
  amount,
  currency,
  userId,
  userEmail,
  successUrl,
  cancelUrl,
}: {
  paymentId: string
  planCode: string
  planName: string
  amount: number
  currency: string // 'USD' ou 'EUR' (Stripe ne supporte pas HTG)
  userId: string
  userEmail: string
  successUrl?: string
  cancelUrl?: string
}): Promise<{ sessionUrl: string; sessionId: string }> {
  const stripe = getStripe()
  if (!stripe) throw new Error('Stripe non configuré. Ajoutez STRIPE_SECRET_KEY dans .env')

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const finalSuccessUrl = successUrl || `${appUrl}/pricing?status=success&payment=${paymentId}`
  const finalCancelUrl = cancelUrl || `${appUrl}/pricing?status=cancel`

  // Stripe requires amount in cents
  const amountInCents = Math.round(amount * 100)

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: currency.toLowerCase(),
          product_data: {
            name: planName,
            description: `Abonnement École Haïtienne IA — ${planName}`,
            metadata: { planCode, paymentId },
          },
          unit_amount: amountInCents,
        },
        quantity: 1,
      },
    ],
    customer_email: userEmail,
    client_reference_id: paymentId,
    metadata: {
      paymentId,
      planCode,
      userId,
      provider: 'stripe',
    },
    success_url: finalSuccessUrl,
    cancel_url: finalCancelUrl,
  })

  // Log
  await db.paymentLog.create({
    data: {
      paymentId,
      userId,
      provider: 'stripe',
      event: 'checkout.session.created',
      payload: JSON.stringify({ sessionId: session.id, amount, currency }),
    },
  })

  return {
    sessionUrl: session.url || '',
    sessionId: session.id,
  }
}

// =====================================================================
// 2. VÉRIFIER UN WEBHOOK STRIPE
// =====================================================================

export async function handleStripeWebhook(rawBody: string, signature: string): Promise<{ received: boolean; event?: any }> {
  const stripe = getStripe()
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!stripe || !webhookSecret) {
    throw new Error('Stripe webhook secret non configuré')
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret)
  } catch (err: any) {
    console.error('[Stripe] Webhook signature verification failed:', err.message)
    throw new Error(`Webhook signature invalide: ${err.message}`)
  }

  // Log
  await db.paymentLog.create({
    data: {
      provider: 'stripe',
      event: `webhook.${event.type}`,
      payload: JSON.stringify({ id: event.id, type: event.type }),
    },
  })

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const paymentId = session.client_reference_id || session.metadata?.paymentId
      if (!paymentId) break

      // Récupérer le payment pour avoir le providerTxId
      const payment = await db.payment.findUnique({ where: { id: paymentId } })
      if (!payment) break

      // Mettre à jour le providerTxId avec le session ID Stripe
      await db.payment.update({
        where: { id: paymentId },
        data: {
          providerTxId: session.id,
          metadata: JSON.stringify({
            ...(JSON.parse(payment.metadata || '{}')),
            stripeSessionId: session.id,
            stripePaymentIntent: session.payment_intent,
          }),
        },
      })

      // Confirmer le paiement (active l'abonnement)
      await confirmPayment({
        paymentId,
        providerTxId: session.id,
      })
      break
    }
    case 'payment_intent.payment_failed': {
      const intent = event.data.object as Stripe.PaymentIntent
      const paymentId = intent.metadata?.paymentId
      if (paymentId) {
        await db.payment.update({
          where: { id: paymentId },
          data: {
            status: 'failed',
            failureReason: intent.last_payment_error?.message || 'Échec de paiement',
          },
        })
      }
      break
    }
    default:
      // Événement non géré, on log seulement
      break
  }

  return { received: true, event: { id: event.id, type: event.type } }
}

// =====================================================================
// 3. RÉCUPÉRER LE STATUT D'UNE SESSION
// =====================================================================

export async function getStripeSessionStatus(sessionId: string) {
  const stripe = getStripe()
  if (!stripe) throw new Error('Stripe non configuré')
  const session = await stripe.checkout.sessions.retrieve(sessionId)
  return {
    id: session.id,
    status: session.status, // open, complete, expired
    paymentStatus: session.payment_status, // paid, unpaid, no_payment_required
    amountTotal: session.amount_total,
    currency: session.currency,
    customerEmail: session.customer_email,
  }
}
