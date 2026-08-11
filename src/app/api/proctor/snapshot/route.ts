import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// POST /api/proctor/snapshot — Save webcam snapshot metadata
// Body: { proctorSessionId, score?, url? }
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { proctorSessionId, score, url } = await req.json()
    if (!proctorSessionId) {
      return NextResponse.json({ error: 'proctorSessionId requis' }, { status: 400 })
    }

    const proctor = await db.proctorSession.findUnique({
      where: { id: proctorSessionId },
    })
    if (!proctor || proctor.userId !== session.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
    }

    const updates: any = {
      webcamActive: true,
    }
    if (typeof score === 'number') {
      updates.faceDetectionScore = score
    }
    if (url) {
      updates.lastSnapshotUrl = url
    }

    const updated = await db.proctorSession.update({
      where: { id: proctorSessionId },
      data: updates,
    })

    return NextResponse.json({ proctorSession: updated })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
