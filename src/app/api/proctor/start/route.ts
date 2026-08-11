import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// POST /api/proctor/start — Start a proctoring session for an exam attempt
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { examAttemptId } = await req.json()
    if (!examAttemptId) {
      return NextResponse.json({ error: 'examAttemptId requis' }, { status: 400 })
    }

    // Verify the attempt belongs to the user
    const attempt = await db.examAttempt.findUnique({
      where: { id: examAttemptId },
      include: { student: true },
    })
    if (!attempt) {
      return NextResponse.json({ error: 'Tentative introuvable' }, { status: 404 })
    }
    if (attempt.student.userId !== session.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
    }

    // Check if proctor session already exists
    const existing = await db.proctorSession.findUnique({
      where: { examAttemptId },
    })
    if (existing) {
      return NextResponse.json({ proctorSession: existing })
    }

    const proctor = await db.proctorSession.create({
      data: {
        examAttemptId,
        userId: session.id,
        status: 'active',
      },
    })

    return NextResponse.json({ proctorSession: proctor })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
