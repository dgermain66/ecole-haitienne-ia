// =====================================================================
// WEB PUSH — Notifications push (VAPID)
// =====================================================================
// Pour générer les clés VAPID :
//   npx web-push generate-vapid-keys
// Puis ajoutez dans .env :
//   NEXT_PUBLIC_VAPID_PUBLIC_KEY="..."
//   VAPID_PRIVATE_KEY="..."
// =====================================================================

import webpush from 'web-push'
import { db } from '@/lib/db'

let configured = false

function ensureConfigured() {
  if (configured) return
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
  const privateKey = process.env.VAPID_PRIVATE_KEY
  const subject = process.env.VAPID_SUBJECT || 'mailto:contact@ecole-haitienne-ia.ht'

  if (!publicKey || !privateKey) {
    throw new Error('VAPID keys non configurées. Générez-les avec : npx web-push generate-vapid-keys')
  }

  webpush.setVapidDetails(subject, publicKey, privateKey)
  configured = true
}

export function isPushConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && !!process.env.VAPID_PRIVATE_KEY
}

// =====================================================================
// 1. S'ABONNER AUX NOTIFICATIONS
// =====================================================================

export async function subscribeToPush({
  userId,
  subscription,
  userAgent,
}: {
  userId: string
  subscription: webpush.PushSubscription
  userAgent?: string
}) {
  // Désactiver les anciens abonnements avec le même endpoint
  await db.pushSubscription.updateMany({
    where: { endpoint: subscription.endpoint },
    data: { isActive: false },
  })

  // Créer le nouvel abonnement
  const sub = await db.pushSubscription.create({
    data: {
      userId,
      endpoint: subscription.endpoint,
      keysP256dh: subscription.keys.p256dh,
      keysAuth: subscription.keys.auth,
      userAgent,
      platform: 'web',
      isActive: true,
    },
  })

  return sub
}

// =====================================================================
// 2. ENVOYER UNE NOTIFICATION À UN UTILISATEUR
// =====================================================================

export async function sendPushNotification({
  userId,
  title,
  body,
  url,
  tag,
  icon,
}: {
  userId: string
  title: string
  body: string
  url?: string
  tag?: string
  icon?: string
}): Promise<{ sent: number; failed: number }> {
  if (!isPushConfigured()) {
    throw new Error('Web Push non configuré. Ajoutez VAPID_PUBLIC_KEY et VAPID_PRIVATE_KEY dans .env')
  }

  ensureConfigured()

  const subs = await db.pushSubscription.findMany({
    where: { userId, isActive: true },
  })

  if (subs.length === 0) {
    return { sent: 0, failed: 0 }
  }

  const payload = JSON.stringify({
    title,
    body,
    url: url || '/',
    tag: tag || 'general',
    icon: icon || '/logo.svg',
    badge: '/logo.svg',
    requireInteraction: false,
    data: { url: url || '/', timestamp: Date.now() },
  })

  let sent = 0
  let failed = 0

  for (const sub of subs) {
    const pushSubscription: webpush.PushSubscription = {
      endpoint: sub.endpoint,
      keys: {
        p256dh: sub.keysP256dh,
        auth: sub.keysAuth,
      },
    }

    try {
      await webpush.sendNotification(pushSubscription, payload)
      sent++
    } catch (error: any) {
      console.error('[Push] Envoi échoué:', error.message)
      failed++

      // Si l'abonnement a expiré (410 Gone), le désactiver
      if (error.statusCode === 410 || error.statusCode === 404) {
        await db.pushSubscription.update({
          where: { id: sub.id },
          data: { isActive: false },
        })
      }
    }
  }

  return { sent, failed }
}

// =====================================================================
// 3. ENVOYER À TOUS LES UTILISATEURS (admin)
// =====================================================================

export async function broadcastPushNotification({
  title,
  body,
  url,
}: {
  title: string
  body: string
  url?: string
}): Promise<{ sent: number; failed: number }> {
  if (!isPushConfigured()) {
    throw new Error('Web Push non configuré')
  }

  ensureConfigured()

  const subs = await db.pushSubscription.findMany({
    where: { isActive: true },
    distinct: ['userId'],
  })

  let sent = 0
  let failed = 0

  for (const sub of subs) {
    const result = await sendPushNotification({
      userId: sub.userId,
      title,
      body,
      url,
    })
    sent += result.sent
    failed += result.failed
  }

  return { sent, failed }
}
