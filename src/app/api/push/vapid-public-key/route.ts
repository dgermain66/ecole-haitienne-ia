import { NextResponse } from 'next/server'
import { isPushConfigured } from '@/lib/push-server'

// GET /api/push/vapid-public-key — Get VAPID public key for client
export async function GET() {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
  return NextResponse.json({
    publicKey: publicKey || null,
    configured: isPushConfigured(),
  })
}
