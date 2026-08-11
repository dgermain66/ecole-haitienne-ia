import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// POST /api/proctor/end — End proctoring session
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { proctorSessionId, status } = await req.json()
    if (!proctorSessionId) {
      return NextResponse.json({ error: 'proctorSessionId requis' }, { status: 400 })
    }

    const proctor = await db.proctorSession.findUnique({
      where: { id: proctorSessionId },
    })
    if (!proctor || proctor.userId !== session.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
    }

    const updated = await db.proctorSession.update({
      where: { id: proctorSessionId },
      data: {
        endedAt: new Date(),
        status: status || 'completed',
        webcamActive: false,
        fullscreenActive: false,
      },
    })

    return NextResponse.json({ proctorSession: updated })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
