import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { revokeDemoCode } from '@/lib/demo-access'

// POST /api/demo/admin/revoke — Revoke a demo code (admin only)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { codeId } = await req.json()
    if (!codeId) {
      return NextResponse.json({ error: 'codeId requis' }, { status: 400 })
    }

    await revokeDemoCode(codeId, session.id)

    return NextResponse.json({ success: true, message: 'Code révoqué' })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
