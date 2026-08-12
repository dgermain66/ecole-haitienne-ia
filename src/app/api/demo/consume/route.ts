import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { consumeDemoCode, getUserDemoAccess } from '@/lib/demo-access'

// POST /api/demo/consume — Use a demo code (mark as used by current user)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Vous devez créer un compte d\'abord' }, { status: 401 })
  }

  try {
    const { code } = await req.json()
    if (!code) {
      return NextResponse.json({ error: 'Code requis' }, { status: 400 })
    }

    // Check if user already has active demo
    const existingAccess = await getUserDemoAccess(session.id)
    if (existingAccess.hasAccess) {
      return NextResponse.json({
        error: 'Vous avez déjà un accès démo actif',
        expiresAt: existingAccess.expiresAt,
        daysRemaining: existingAccess.daysRemaining,
      }, { status: 400 })
    }

    // Get IP and device info
    const ipAddress = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown'
    const deviceFingerprint = req.headers.get('user-agent') || 'unknown'

    const result = await consumeDemoCode({
      code,
      userId: session.id,
      deviceFingerprint,
      ipAddress,
    })

    if (!result.success) {
      return NextResponse.json({ error: result.reason }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      expiresAt: result.expiresAt,
      message: 'Accès démo activé ! Vous avez 7 jours pour explorer la plateforme.',
    })
  } catch (e: any) {
    console.error('[demo/consume]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// GET — check current user's demo status
export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ hasAccess: false })
  }

  const access = await getUserDemoAccess(session.id)
  return NextResponse.json(access)
}
