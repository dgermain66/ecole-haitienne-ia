import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { createDemoCode } from '@/lib/demo-access'

// POST /api/demo/admin/generate — Generate a demo code (admin only)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { phoneNumber, callerName, notes } = await req.json()
    if (!phoneNumber) {
      return NextResponse.json({ error: 'Numéro de téléphone requis' }, { status: 400 })
    }

    const result = await createDemoCode({
      phoneNumber,
      callerName,
      generatedById: session.id,
      notes,
    })

    return NextResponse.json({
      success: true,
      code: result.code,
      expiresAt: result.expiresAt,
      message: `Code généré pour ${phoneNumber}. Valable jusqu'au ${result.expiresAt.toLocaleDateString('fr-FR')}.`,
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}
