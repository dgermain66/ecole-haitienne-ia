import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/demo/admin/list — List all demo codes (admin only)
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') // active, used, expired, revoked
  const limit = parseInt(searchParams.get('limit') || '100')

  const where: any = {}
  if (status) where.status = status

  const codes = await db.demoAccessCode.findMany({
    where,
    include: {
      generatedBy: { select: { firstName: true, lastName: true } },
      usedBy: { select: { firstName: true, lastName: true, email: true } },
    },
    orderBy: { generatedAt: 'desc' },
    take: limit,
  })

  // Stats
  const stats = {
    total: await db.demoAccessCode.count(),
    active: await db.demoAccessCode.count({ where: { status: 'active' } }),
    used: await db.demoAccessCode.count({ where: { status: 'used' } }),
    expired: await db.demoAccessCode.count({ where: { status: 'expired' } }),
    revoked: await db.demoAccessCode.count({ where: { status: 'revoked' } }),
    convertedToPaid: await db.demoAccessCode.count({ where: { convertedToPaid: true } }),
  }

  return NextResponse.json({ codes, stats })
}
