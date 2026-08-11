import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { DEFAULT_PLANS } from '@/lib/payment'

// GET /api/payment/plans — list public plans
export async function GET() {
  // Ensure plans exist
  for (const plan of DEFAULT_PLANS) {
    await db.plan.upsert({
      where: { code: plan.code },
      update: plan,
      create: plan,
    })
  }

  const plans = await db.plan.findMany({
    where: { isPublic: true, isActive: true },
    orderBy: { sortOrder: 'asc' },
  })

  return NextResponse.json({ plans })
}
