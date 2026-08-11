'use client'

import { useState, useEffect, useCallback } from 'react'
import { apiFetch } from '@/components/views'

// =====================================================================
// WEB PUSH — Hook client
// =====================================================================

export function usePushNotifications() {
  const [isSupported, setIsSupported] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [vapidKey, setVapidKey] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      setIsSupported(false)
      return
    }
    setIsSupported(true)
    setPermission(Notification.permission)

    // Fetch VAPID public key
    apiFetch('/api/push/vapid-public-key').then((data) => {
      setVapidKey(data.publicKey)
      if (data.configured) {
        // Check existing subscription
        navigator.serviceWorker.ready.then((reg) => {
          reg.pushManager.getSubscription().then((sub) => {
            setIsSubscribed(!!sub)
          })
        })
      }
    }).catch(() => {})
  }, [])

  const subscribe = useCallback(async () => {
    if (!isSupported || !vapidKey) return
    setLoading(true)
    try {
      const permission = await Notification.requestPermission()
      setPermission(permission)
      if (permission !== 'granted') {
        throw new Error('Permission refusée')
      }

      const reg = await navigator.serviceWorker.ready
      const subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidKey),
      })

      await apiFetch('/api/push/subscribe', {
        method: 'POST',
        body: JSON.stringify(subscription),
      })

      setIsSubscribed(true)
      return true
    } catch (e: any) {
      console.error('[Push] Subscribe failed:', e)
      throw e
    } finally {
      setLoading(false)
    }
  }, [isSupported, vapidKey])

  const sendTest = useCallback(async () => {
    setLoading(true)
    try {
      await apiFetch('/api/push/send', {
        method: 'POST',
        body: JSON.stringify({
          title: '🧪 Test de notification',
          body: 'Si vous voyez ceci, les notifications push fonctionnent !',
          url: '/',
        }),
      })
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    isSupported,
    permission,
    isSubscribed,
    loading,
    subscribe,
    sendTest,
    vapidKeyAvailable: !!vapidKey,
  }
}

// Helper : convert VAPID key
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}
