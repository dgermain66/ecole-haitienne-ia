import { NextResponse } from 'next/server'
import { DEMO_CONFIG } from '@/lib/demo-access'

// GET /api/demo/status — public demo config (phone number, features)
export async function GET() {
  return NextResponse.json({
    phoneNumber: DEMO_CONFIG.phoneNumber,
    durationDays: DEMO_CONFIG.durationDays,
    features: DEMO_CONFIG.features,
    restrictions: DEMO_CONFIG.restrictions,
  })
}
