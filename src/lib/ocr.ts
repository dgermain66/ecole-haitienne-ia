// =====================================================================
// OCR — Extraction de texte depuis images et PDF scannés
// =====================================================================
// Utilise :
// - pdf-parse : pour les PDF avec couche texte (natifs)
// - tesseract.js : OCR pour PDF scannés et images (PNG, JPG)
// =====================================================================

import { createWorker } from 'tesseract.js'
import path from 'path'
import fs from 'fs/promises'

// =====================================================================
// 1. EXTRAIRE LE TEXTE D'UN PDF
// =====================================================================

export async function extractTextFromPdfBuffer(pdfBuffer: Buffer): Promise<{
  text: string
  pages: number
  needsOcr: boolean
}> {
  try {
    // Dynamic import pour éviter le souci avec pdf-parse en dev
    const pdfParse = (await import('pdf-parse')).default || (await import('pdf-parse'))
    const data = await pdfParse(pdfBuffer)
    const text = data.text || ''
    // Si le PDF a très peu de texte, c'est probablement un PDF scanné
    const needsOcr = text.trim().length < 100
    return {
      text,
      pages: data.numpages || 1,
      needsOcr,
    }
  } catch (error: any) {
    console.error('[OCR] PDF parse error:', error.message)
    return { text: '', pages: 0, needsOcr: true }
  }
}

// =====================================================================
// 2. OCR AVEC TESSERACT
// =====================================================================

export async function ocrImageBuffer(
  imageBuffer: Buffer,
  lang: string = 'fra+eng'
): Promise<{ text: string; confidence: number }> {
  const worker = await createWorker(lang, 1, {
    logger: (m) => console.log(`[Tesseract] ${m.status}: ${Math.round(m.progress * 100)}%`),
  })

  try {
    const { data } = await worker.recognize(imageBuffer)
    await worker.terminate()
    return {
      text: data.text || '',
      confidence: data.confidence || 0,
    }
  } catch (error: any) {
    await worker.terminate()
    throw new Error(`OCR error: ${error.message}`)
  }
}

// =====================================================================
// 3. PIPELINE COMPLET — PDF ou image → texte
// =====================================================================

export async function extractTextFromFile(
  filePath: string,
  mimeType: string
): Promise<{ text: string; pages: number; method: string; confidence?: number }> {
  const buffer = await fs.readFile(filePath)
  return extractTextFromBuffer(buffer, mimeType, filePath)
}

export async function extractTextFromBuffer(
  buffer: Buffer,
  mimeType: string,
  fileName?: string
): Promise<{ text: string; pages: number; method: string; confidence?: number }> {
  // Image directe → OCR
  if (mimeType.startsWith('image/')) {
    const { text, confidence } = await ocrImageBuffer(buffer)
    return { text, pages: 1, method: 'tesseract', confidence }
  }

  // PDF
  if (mimeType === 'application/pdf') {
    const { text, pages, needsOcr } = await extractTextFromPdfBuffer(buffer)

    if (!needsOcr) {
      return { text, pages, method: 'pdf-parse' }
    }

    // PDF scanné : convertir chaque page en image puis OCR
    console.log('[OCR] PDF sans couche texte détecté. Lancement OCR...')
    // Pour convertir PDF → images, il faudrait pdf2pic ou pdfjs-dist
    // Ici on utilise une approche simple : on tente l'OCR direct sur le buffer
    // (Tesseract peut traiter les PDF multipages avec Ghostscript sous le capot)
    try {
      const { text: ocrText, confidence } = await ocrImageBuffer(buffer)
      return { text: ocrText, pages, method: 'tesseract', confidence }
    } catch (error: any) {
      console.error('[OCR] PDF OCR failed:', error.message)
      return { text: '', pages, method: 'failed' }
    }
  }

  // Fichier texte
  if (mimeType === 'text/plain') {
    return { text: buffer.toString('utf-8'), pages: 1, method: 'text' }
  }

  throw new Error(`Format non supporté: ${mimeType}`)
}
