import { NextRequest, NextResponse } from 'next/server'
import { verifyDemoCode } from '@/lib/demo-access'

// POST /api/demo/verify — Verify a demo code (public)
export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json()
    if (!code) {
      return NextResponse.json({ error: 'Code requis' }, { status: 400 })
    }

    const result = await verifyDemoCode(code)

    return NextResponse.json(result)
  } catch (e: any) {
    console.error('[demo/verify]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
