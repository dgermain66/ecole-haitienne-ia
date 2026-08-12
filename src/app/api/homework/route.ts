import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'

// GET /api/homework — list homework visible to user
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const classId = searchParams.get('classId')
  const subjectId = searchParams.get('subjectId')
  const status = searchParams.get('status')

  const where: any = {}
  if (classId) where.classId = classId
  if (subjectId) where.subjectId = subjectId
  if (status) where.status = status

  const homeworks = await db.homework.findMany({
    where,
    include: {
      subject: true,
      class: { include: { level: true } },
      _count: { select: { submissions: true } },
    },
    orderBy: { dueAt: 'desc' },
    take: 50,
  })

  return NextResponse.json({ homeworks })
}

// POST — create homework (teacher/admin)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const { title, description, instructions, classId, subjectId, levelId, type, difficulty, dueAt, estimatedMinutes } = await req.json()
    if (!title || !description || !subjectId || !dueAt) {
      return NextResponse.json({ error: 'title, description, subjectId, dueAt requis' }, { status: 400 })
    }

    const user = await db.user.findUnique({
      where: { id: session.id },
      include: { teacher: true },
    })

    const hw = await db.homework.create({
      data: {
        title,
        description,
        instructions,
        classId,
        subjectId,
        levelId,
        type: type || 'homework',
        difficulty: difficulty || 'normal',
        dueAt: new Date(dueAt),
        estimatedMinutes,
        teacherId: user?.teacher?.id,
      },
    })

    return NextResponse.json({ homework: hw })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// PATCH — submit homework (student)
export async function PATCH(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  try {
    const { homeworkId, textContent, fileUrls } = await req.json()
    if (!homeworkId) return NextResponse.json({ error: 'homeworkId requis' }, { status: 400 })

    const user = await db.user.findUnique({
      where: { id: session.id },
      include: { student: true },
    })
    if (!user?.student) return NextResponse.json({ error: 'Profil élève introuvable' }, { status: 404 })

    const hw = await db.homework.findUnique({ where: { id: homeworkId } })
    if (!hw) return NextResponse.json({ error: 'Devoir introuvable' }, { status: 404 })

    const isLate = new Date() > hw.dueAt

    const submission = await db.homeworkSubmission.upsert({
      where: {
        homeworkId_studentId: {
          homeworkId,
          studentId: user.student.id,
        },
      },
      update: {
        textContent,
        fileUrls: JSON.stringify(fileUrls || []),
        isLate,
        submittedAt: new Date(),
        status: 'submitted',
      },
      create: {
        homeworkId,
        studentId: user.student.id,
        textContent,
        fileUrls: JSON.stringify(fileUrls || []),
        isLate,
        status: 'submitted',
      },
    })

    return NextResponse.json({ submission })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
