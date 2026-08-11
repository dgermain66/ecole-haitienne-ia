import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { indexDocument } from '@/lib/rag'
import { extractTextFromBuffer } from '@/lib/ocr'
import path from 'path'
import fs from 'fs/promises'

// POST /api/rag/upload-pdf — Upload a PDF or image, extract text via OCR, index
export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['SUPER_ADMIN', 'ADMIN', 'TEACHER'].includes(session.role)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  try {
    const formData = await req.formData()
    const file = formData.get('file') as File
    const title = formData.get('title') as string
    const source = formData.get('source') as string
    const levelCode = formData.get('levelCode') as string
    const subjectCode = formData.get('subjectCode') as string
    const isOfficial = formData.get('isOfficial') === 'true'
    const language = (formData.get('language') as string) || 'fr'

    if (!file || !title || !source) {
      return NextResponse.json({ error: 'file, title, source requis' }, { status: 400 })
    }

    // Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Save file to /public/uploads (for audit)
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
    await fs.mkdir(uploadsDir, { recursive: true })
    const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`
    const filePath = path.join(uploadsDir, fileName)
    await fs.writeFile(filePath, buffer)

    // Extract text
    const mimeType = file.type || 'application/octet-stream'
    const extracted = await extractTextFromBuffer(buffer, mimeType, file.name)

    if (!extracted.text || extracted.text.trim().length < 50) {
      return NextResponse.json({
        error: 'Extraction de texte échouée ou trop peu de contenu',
        extracted: extracted.text.length,
        method: extracted.method,
      }, { status: 422 })
    }

    // Index in RAG
    const result = await indexDocument({
      title,
      content: extracted.text,
      source,
      sourceUrl: `/uploads/${fileName}`,
      levelCode: levelCode || undefined,
      subjectCode: subjectCode || undefined,
      documentType: 'curriculum',
      isOfficial,
      year: new Date().getFullYear().toString(),
      language,
      uploadedById: session.id,
    })

    // Log
    await db.auditLog.create({
      data: {
        userId: session.id,
        action: 'rag.document.upload.pdf',
        resource: 'document',
        resourceId: result.documentId,
        metadata: JSON.stringify({
          title, source, fileName,
          method: extracted.method,
          pages: extracted.pages,
          confidence: extracted.confidence,
        }),
      },
    })

    return NextResponse.json({
      success: true,
      documentId: result.documentId,
      chunkCount: result.chunkCount,
      extractedTextLength: extracted.text.length,
      method: extracted.method,
      confidence: extracted.confidence,
      message: `Document indexé : ${extracted.text.length} caractères extraits via ${extracted.method}${extracted.confidence ? ` (${Math.round(extracted.confidence)}% confiance)` : ''}`,
    })
  } catch (e: any) {
    console.error('[rag/upload-pdf]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
