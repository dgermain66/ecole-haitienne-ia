import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// POST /api/proctor/violation — Report a proctoring violation
// Body: { proctorSessionId, type, details }
// type: tab_switch | window_blur | copy | paste | right_click | webcam_off | fullscreen_exit
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { proctorSessionId, type, details } = await req.json()
    if (!proctorSessionId || !type) {
      return NextResponse.json({ error: 'proctorSessionId et type requis' }, { status: 400 })
    }

    const proctor = await db.proctorSession.findUnique({
      where: { id: proctorSessionId },
    })
    if (!proctor || proctor.userId !== session.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
    }

    // Update counters
    const updates: any = {}
    if (type === 'tab_switch') updates.tabSwitches = { increment: 1 }
    else if (type === 'window_blur') updates.windowBlurs = { increment: 1 }
    else if (type === 'copy') updates.copyAttempts = { increment: 1 }
    else if (type === 'paste') updates.pasteAttempts = { increment: 1 }
    else if (type === 'right_click') updates.rightClicks = { increment: 1 }

    // Add to violations array
    const violations = JSON.parse(proctor.violations || '[]')
    violations.push({
      type,
      timestamp: new Date().toISOString(),
      details: details || '',
    })
    updates.violations = JSON.stringify(violations)
    updates.warnings = { increment: 1 }

    // If too many violations → flag
    const totalViolations = violations.length
    if (totalViolations >= 5) {
      updates.status = 'flagged'
    }
    if (totalViolations >= 10) {
      updates.status = 'terminated'
    }

    const updated = await db.proctorSession.update({
      where: { id: proctorSessionId },
      data: updates,
    })

    return NextResponse.json({
      proctorSession: updated,
      warning: totalViolations >= 5 ? 'Attention : trop de violations détectées.' : null,
      terminated: updated.status === 'terminated',
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
