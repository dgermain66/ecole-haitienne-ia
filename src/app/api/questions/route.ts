import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// PATCH /api/questions/validate — validate or reject a pending question
export async function PATCH(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }
  if (!['TEACHER', 'SUPER_ADMIN', 'ADMIN'].includes(session.role)) {
    return NextResponse.json({ error: 'Permissions insuffisantes' }, { status: 403 })
  }

  try {
    const { questionId, action, notes } = await req.json()
    // action: 'validate' | 'reject'
    
    const user = await db.user.findUnique({
      where: { id: session.id },
      include: { teacher: true },
    })

    const newStatus = action === 'validate' ? 'VALIDATED' : 'REJECTED'
    
    const updated = await db.question.update({
      where: { id: questionId },
      data: {
        status: newStatus,
        validatedById: user?.teacher?.id || null,
        validatedAt: new Date(),
        validationNotes: notes || null,
      },
    })

    return NextResponse.json({ question: updated, message: `Question ${newStatus === 'VALIDATED' ? 'validée' : 'rejetée'}` })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// GET /api/questions?status=PENDING_REVIEW — list questions
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') || 'PENDING_REVIEW'
  const limit = parseInt(searchParams.get('limit') || '50')

  const questions = await db.question.findMany({
    where: { status: status as any },
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: { subject: true, level: true },
  })

  return NextResponse.json({ questions })
}
