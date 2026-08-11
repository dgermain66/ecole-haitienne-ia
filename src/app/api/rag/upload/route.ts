import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { indexDocument } from '@/lib/rag'

// POST /api/rag/upload — Upload a pedagogical document (text content)
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'TEACHER'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const {
      title,
      content,
      source,
      sourceUrl,
      levelCode,
      subjectCode,
      chapterHint,
      documentType,
      isOfficial,
      licenseNote,
      year,
      language,
    } = await req.json()

    if (!title || !content || !source) {
      return NextResponse.json({ error: 'title, content, source requis' }, { status: 400 })
    }
    if (content.length < 100) {
      return NextResponse.json({ error: 'Contenu trop court (min 100 caractères)' }, { status: 400 })
    }

    const result = await indexDocument({
      title,
      content,
      source,
      sourceUrl,
      levelCode,
      subjectCode,
      chapterHint,
      documentType,
      isOfficial: isOfficial ?? false,
      licenseNote,
      year,
      language: language || 'fr',
      uploadedById: session.id,
    })

    // Log activity
    await db.auditLog.create({
      data: {
        userId: session.id,
        action: 'rag.document.upload',
        resource: 'document',
        resourceId: result.documentId,
        metadata: JSON.stringify({ title, source, levelCode, subjectCode }),
      },
    })

    return NextResponse.json({
      success: true,
      documentId: result.documentId,
      chunkCount: result.chunkCount,
      message: `Document indexé avec ${result.chunkCount} chunks`,
    })
  } catch (e: any) {
    console.error('[rag/upload]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// GET — list documents
export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const levelCode = searchParams.get('level')
  const subjectCode = searchParams.get('subject')
  const officialOnly = searchParams.get('official') === 'true'

  const where: any = { status: 'indexed' }
  if (levelCode) where.levelCode = levelCode
  if (subjectCode) where.subjectCode = subjectCode
  if (officialOnly) where.isOfficial = true

  const documents = await db.document.findMany({
    where,
    select: {
      id: true,
      title: true,
      source: true,
      sourceUrl: true,
      levelCode: true,
      subjectCode: true,
      documentType: true,
      isOfficial: true,
      year: true,
      pages: true,
      uploadedAt: true,
    },
    orderBy: { uploadedAt: 'desc' },
    take: 100,
  })

  return NextResponse.json({ documents })
}
