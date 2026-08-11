// =====================================================================
// PAIEMENTS — Plans, abonnements, providers haïtiens
// =====================================================================
// Architecture prête pour :
// - Mobile Money (NatCash, MonCash, Digicel)
// - Cartes bancaires (Stripe, Sogebank)
// - Virement / espèces (mode école physique)
// =====================================================================

import { db } from '@/lib/db'

// =====================================================================
// 1. PLANS PAR DÉFAUT
// =====================================================================

export const DEFAULT_PLANS = [
  {
    code: 'free',
    name: 'Élève Gratuit',
    description: 'Accès de base pour un élève individuel',
    priceHTG: 0,
    priceUSD: 0,
    currency: 'HTG',
    interval: 'month',
    features: JSON.stringify([
      'access:cours_lecture',
      'access:quiz_basic',
      'access:ai_tutor_5_per_day',
      'access:bulletin_view',
    ]),
    isPublic: true,
    trialDays: 0,
    maxStudents: 1,
    sortOrder: 1,
  },
  {
    code: 'premium_monthly',
    name: 'Élève Premium (Mensuel)',
    description: 'Accès complet pour un élève — paiement mensuel',
    priceHTG: 500,
    priceUSD: 5,
    currency: 'HTG',
    interval: 'month',
    features: JSON.stringify([
      'access:cours_lecture',
      'access:all_quiz',
      'access:ai_tutor_unlimited',
      'access:exam_blanc',
      'access:simulation_officiel',
      'access:bulletin_pdf',
      'access:voice_mode',
      'access:offline_mode',
    ]),
    isPublic: true,
    trialDays: 7,
    maxStudents: 1,
    sortOrder: 2,
  },
  {
    code: 'premium_yearly',
    name: 'Élève Premium (Annuel)',
    description: 'Accès complet pour un élève — paiement annuel (2 mois offerts)',
    priceHTG: 5000,
    priceUSD: 50,
    currency: 'HTG',
    interval: 'year',
    features: JSON.stringify([
      'access:cours_lecture',
      'access:all_quiz',
      'access:ai_tutor_unlimited',
      'access:exam_blanc',
      'access:simulation_officiel',
      'access:bulletin_pdf',
      'access:voice_mode',
      'access:offline_mode',
    ]),
    isPublic: true,
    trialDays: 7,
    maxStudents: 1,
    sortOrder: 3,
  },
  {
    code: 'family_monthly',
    name: 'Famille (Mensuel)',
    description: 'Jusqu\'à 4 élèves d\'une même famille',
    priceHTG: 1500,
    priceUSD: 15,
    currency: 'HTG',
    interval: 'month',
    features: JSON.stringify([
      'access:cours_lecture',
      'access:all_quiz',
      'access:ai_tutor_unlimited',
      'access:exam_blanc',
      'access:bulletin_pdf',
      'access:voice_mode',
      'parent_dashboard',
      'max_4_students',
    ]),
    isPublic: true,
    trialDays: 7,
    maxStudents: 4,
    sortOrder: 4,
  },
  {
    code: 'school_monthly',
    name: 'École (Mensuel)',
    description: 'Licence pour une école — jusqu\'à 100 élèves',
    priceHTG: 25000,
    priceUSD: 250,
    currency: 'HTG',
    interval: 'month',
    features: JSON.stringify([
      'access:all_features',
      'admin_dashboard',
      'teacher_dashboard',
      'rag_upload',
      'question_generation_unlimited',
      'bulletin_school',
      'export_data',
      'priority_support',
    ]),
    isPublic: true,
    trialDays: 30,
    maxStudents: 100,
    sortOrder: 5,
  },
  {
    code: 'school_yearly',
    name: 'École (Annuel)',
    description: 'Licence annuelle pour une école — jusqu\'à 100 élèves (2 mois offerts)',
    priceHTG: 250000,
    priceUSD: 2500,
    currency: 'HTG',
    interval: 'year',
    features: JSON.stringify([
      'access:all_features',
      'admin_dashboard',
      'teacher_dashboard',
      'rag_upload',
      'question_generation_unlimited',
      'bulletin_school',
      'export_data',
      'priority_support',
    ]),
    isPublic: true,
    trialDays: 30,
    maxStudents: 100,
    sortOrder: 6,
  },
]

// =====================================================================
// 2. PROVIDERS DE PAIEMENT HAÏTIENS
// =====================================================================

export const PAYMENT_PROVIDERS = [
  {
    code: 'natcash',
    name: 'NatCash',
    type: 'mobile_money',
    color: '#f59e0b',
    instructions: 'Composez *114# ou ouvrez l\'app NatCash pour valider la transaction',
    ussd: '*114#',
    icon: '📱',
    supportedCurrencies: ['HTG', 'USD'],
  },
  {
    code: 'moncash',
    name: 'MonCash',
    type: 'mobile_money',
    color: '#dc2626',
    instructions: 'Ouvrez l\'app MonCash de Digicel pour valider la transaction',
    ussd: '*202#',
    icon: '💰',
    supportedCurrencies: ['HTG', 'USD'],
  },
  {
    code: 'sogebank',
    name: 'Carte Sogebank',
    type: 'card',
    color: '#1e40af',
    instructions: 'Paiement sécurisé via Sogebank Online',
    icon: '💳',
    supportedCurrencies: ['HTG', 'USD'],
  },
  {
    code: 'unibank',
    name: 'Carte Unibank',
    type: 'card',
    color: '#0891b2',
    instructions: 'Paiement sécurisé via Unibank',
    icon: '💳',
    supportedCurrencies: ['HTG', 'USD'],
  },
  {
    code: 'stripe',
    name: 'Carte internationale (Stripe)',
    type: 'card',
    color: '#635bff',
    instructions: 'Visa, Mastercard, Amex — pour la diaspora',
    icon: '🌍',
    supportedCurrencies: ['USD', 'EUR'],
  },
  {
    code: 'cash_school',
    name: 'Espèces (à l\'école)',
    type: 'cash',
    color: '#10b981',
    instructions: 'Payez en espèces au secrétariat de l\'école. Apportez votre numéro d\'élève.',
    icon: '💵',
    supportedCurrencies: ['HTG', 'USD'],
  },
]

// =====================================================================
// 3. HELPERS — Plans & features
// =====================================================================

export async function getPlanByCode(code: string) {
  return db.plan.findUnique({ where: { code } })
}

export async function getPublicPlans() {
  return db.plan.findMany({
    where: { isPublic: true, isActive: true },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getUserActiveSubscription(userId: string) {
  return db.subscription.findFirst({
    where: { userId, status: 'active' },
    include: { plan: true },
    orderBy: { currentPeriodEnd: 'desc' },
  })
}

export function hasFeature(subscription: any, feature: string): boolean {
  if (!subscription?.plan?.features) return false
  const features: string[] = JSON.parse(subscription.plan.features || '[]')
  return features.includes(feature) || features.includes('access:all_features')
}

// =====================================================================
// 4. CRÉATION D'UN PAIEMENT (mock + provider hooks)
// =====================================================================

export async function createPaymentIntent({
  userId,
  planCode,
  providerCode,
  currency = 'HTG',
}: {
  userId: string
  planCode: string
  providerCode: string
  currency?: string
}): Promise<{ paymentId: string; providerTxId: string; amount: number; instructions: string }> {
  const plan = await getPlanByCode(planCode)
  if (!plan) throw new Error('Plan introuvable')

  const amount = currency === 'USD' ? plan.priceUSD : plan.priceHTG
  const providerTxId = `${providerCode.toUpperCase()}-${Date.now()}-${Math.floor(Math.random() * 10000)}`

  const payment = await db.payment.create({
    data: {
      userId,
      planId: plan.id,
      amount,
      currency,
      paymentMethod: PAYMENT_PROVIDERS.find((p) => p.code === providerCode)?.type || 'mobile_money',
      provider: providerCode,
      providerTxId,
      status: 'pending',
      metadata: JSON.stringify({ planCode, providerCode }),
    },
  })

  const provider = PAYMENT_PROVIDERS.find((p) => p.code === providerCode)
  const instructions = provider?.instructions || 'Suivez les instructions du provider.'

  return {
    paymentId: payment.id,
    providerTxId,
    amount,
    instructions,
  }
}

// =====================================================================
// 5. CONFIRMATION D'UN PAIEMENT (mock — en prod: webhook du provider)
// =====================================================================

export async function confirmPayment({
  paymentId,
  providerTxId,
}: {
  paymentId: string
  providerTxId: string
}): Promise<{ success: boolean; subscriptionId?: string; message: string }> {
  const payment = await db.payment.findUnique({
    where: { id: paymentId },
    include: { plan: true },
  })

  if (!payment) return { success: false, message: 'Paiement introuvable' }
  if (payment.status === 'completed') return { success: false, message: 'Paiement déjà complété' }

  // ⚠️ EN PRODUCTION : vérifier le statut du paiement auprès du provider ici
  // (API NatCash, MonCash, Stripe, etc.)
  // Pour le mock, on accepte automatiquement si le providerTxId correspond
  if (payment.providerTxId !== providerTxId) {
    return { success: false, message: 'ID de transaction invalide' }
  }

  // Marquer comme complété
  await db.payment.update({
    where: { id: paymentId },
    data: {
      status: 'completed',
      completedAt: new Date(),
    },
  })

  // Créer ou étendre l'abonnement
  const plan = payment.plan
  const now = new Date()
  const periodEnd = new Date(now)
  if (plan.interval === 'year') {
    periodEnd.setFullYear(periodEnd.getFullYear() + 1)
  } else if (plan.interval === 'month') {
    periodEnd.setMonth(periodEnd.getMonth() + 1)
  }

  // Désactiver les anciens abonnements actifs
  await db.subscription.updateMany({
    where: { userId: payment.userId, status: 'active' },
    data: { status: 'expired' },
  })

  const subscription = await db.subscription.create({
    data: {
      userId: payment.userId,
      planId: plan.id,
      status: 'active',
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
      payments: { connect: { id: paymentId } },
    },
  })

  return {
    success: true,
    subscriptionId: subscription.id,
    message: `Abonnement ${plan.name} activé jusqu'au ${periodEnd.toLocaleDateString('fr-FR')}`,
  }
}
