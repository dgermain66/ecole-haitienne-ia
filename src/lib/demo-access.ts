// =====================================================================
// DEMO ACCESS — Codes d'accès temporaires (1 semaine)
// =====================================================================
// Workflow :
// 1. Utilisateur appelle le 509 3994-7674
// 2. Admin génère un code lié au numéro de téléphone
// 3. Utilisateur entre le code sur la page de démo
// 4. Code valide 7 jours
// 5. Après 7 jours, l'utilisateur doit payer
// 6. Le code ne peut être utilisé qu'une fois par numéro
// =====================================================================

import { db } from '@/lib/db'

const DEMO_DURATION_DAYS = 7
const DEMO_PHONE_NUMBER = '+509 3994-7674'

// Caractères pour générer les codes (pas de 0, O, I, 1 pour éviter la confusion)
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

// =====================================================================
// 1. GÉNÉRER UN CODE UNIQUE
// =====================================================================

export function generateDemoCode(): string {
  let code = ''
  for (let i = 0; i < 8; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
  }
  return code
}

// =====================================================================
// 2. CRÉER UN CODE D'ACCÈS DÉMO (admin)
// =====================================================================

export async function createDemoCode({
  phoneNumber,
  callerName,
  generatedById,
  notes,
}: {
  phoneNumber: string
  callerName?: string
  generatedById: string
  notes?: string
}): Promise<{ code: string; expiresAt: Date }> {
  // Normalize phone number
  const normalizedPhone = normalizePhone(phoneNumber)

  // Vérifier qu'il n'y a pas déjà un code actif pour ce numéro
  const existingActive = await db.demoAccessCode.findFirst({
    where: {
      phoneNumber: normalizedPhone,
      status: 'active',
      expiresAt: { gt: new Date() },
    },
  })

  if (existingActive) {
    throw new Error(`Un code actif existe déjà pour ${normalizedPhone} : ${existingActive.code} (expire le ${existingActive.expiresAt.toLocaleDateString('fr-FR')})`)
  }

  // Vérifier qu'il n'y a pas déjà un code utilisé dans les 30 derniers jours (anti-abus)
  const recentUsed = await db.demoAccessCode.findFirst({
    where: {
      phoneNumber: normalizedPhone,
      status: 'used',
      usedAt: { gt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    },
  })

  if (recentUsed) {
    throw new Error(`Ce numéro a déjà utilisé une démo récemment (le ${recentUsed.usedAt?.toLocaleDateString('fr-FR')}). Attendez 30 jours ou souscrivez à un plan payant.`)
  }

  // Générer un code unique
  let code = generateDemoCode()
  let attempts = 0
  while (attempts < 10) {
    const existing = await db.demoAccessCode.findUnique({ where: { code } })
    if (!existing) break
    code = generateDemoCode()
    attempts++
  }

  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + DEMO_DURATION_DAYS)

  const demoCode = await db.demoAccessCode.create({
    data: {
      code,
      phoneNumber: normalizedPhone,
      callerName,
      generatedById,
      expiresAt,
      notes,
    },
  })

  // Log
  await db.auditLog.create({
    data: {
      userId: generatedById,
      action: 'demo.code.generated',
      resource: 'demo_access_code',
      resourceId: demoCode.id,
      metadata: JSON.stringify({ phoneNumber: normalizedPhone, code, expiresAt }),
    },
  })

  return { code, expiresAt }
}

// =====================================================================
// 3. VALIDER UN CODE D'ACCÈS DÉMO
// =====================================================================

export async function verifyDemoCode(
  code: string,
  options: { deviceFingerprint?: string; ipAddress?: string } = {}
): Promise<{
  valid: boolean
  reason?: string
  expiresAt?: Date
  daysRemaining?: number
  demoCodeId?: string
}> {
  const normalizedCode = code.trim().toUpperCase()

  const demoCode = await db.demoAccessCode.findUnique({
    where: { code: normalizedCode },
  })

  if (!demoCode) {
    return { valid: false, reason: 'Code introuvable. Vérifiez votre saisie.' }
  }

  // Vérifier le statut
  if (demoCode.status === 'used') {
    return {
      valid: false,
      reason: 'Ce code a déjà été utilisé. Chaque code ne peut servir qu\'une seule fois. Appelez le 509 3994-7674 pour un nouveau code, ou souscrivez à un plan payant.',
    }
  }

  if (demoCode.status === 'revoked') {
    return { valid: false, reason: 'Ce code a été révoqué par l\'administrateur.' }
  }

  if (demoCode.status === 'expired') {
    return { valid: false, reason: 'Ce code a expiré. Souscrivez à un plan payant pour continuer.' }
  }

  // Vérifier l'expiration
  const now = new Date()
  if (now > demoCode.expiresAt) {
    await db.demoAccessCode.update({
      where: { id: demoCode.id },
      data: { status: 'expired' },
    })
    return { valid: false, reason: 'Ce code a expiré. Souscrivez à un plan payant pour continuer.' }
  }

  const daysRemaining = Math.ceil((demoCode.expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  return {
    valid: true,
    expiresAt: demoCode.expiresAt,
    daysRemaining,
    demoCodeId: demoCode.id,
  }
}

// =====================================================================
// 4. MARQUER UN CODE COMME UTILISÉ (lié à un user)
// =====================================================================

export async function consumeDemoCode({
  code,
  userId,
  deviceFingerprint,
  ipAddress,
}: {
  code: string
  userId: string
  deviceFingerprint?: string
  ipAddress?: string
}): Promise<{ success: boolean; expiresAt?: Date; reason?: string }> {
  const normalizedCode = code.trim().toUpperCase()

  const demoCode = await db.demoAccessCode.findUnique({
    where: { code: normalizedCode },
  })

  if (!demoCode) {
    return { success: false, reason: 'Code introuvable' }
  }

  if (demoCode.status === 'used') {
    return { success: false, reason: 'Code déjà utilisé' }
  }

  if (demoCode.status === 'revoked' || demoCode.status === 'expired') {
    return { success: false, reason: `Code ${demoCode.status}` }
  }

  // Vérifier expiration
  const now = new Date()
  if (now > demoCode.expiresAt) {
    await db.demoAccessCode.update({
      where: { id: demoCode.id },
      data: { status: 'expired' },
    })
    return { success: false, reason: 'Code expiré' }
  }

  // Marquer comme utilisé
  await db.demoAccessCode.update({
    where: { id: demoCode.id },
    data: {
      status: 'used',
      usedById: userId,
      usedAt: now,
      deviceFingerprint,
      ipAddress,
    },
  })

  // Log
  await db.auditLog.create({
    data: {
      userId,
      action: 'demo.code.used',
      resource: 'demo_access_code',
      resourceId: demoCode.id,
      metadata: JSON.stringify({ code: normalizedCode, phoneNumber: demoCode.phoneNumber }),
    },
  })

  return { success: true, expiresAt: demoCode.expiresAt }
}

// =====================================================================
// 5. VÉRIFIER SI UN USER A UN ACCÈS DÉMO ACTIF
// =====================================================================

export async function getUserDemoAccess(userId: string): Promise<{
  hasAccess: boolean
  expiresAt?: Date
  daysRemaining?: number
  demoCode?: string
}> {
  const demoCode = await db.demoAccessCode.findFirst({
    where: {
      usedById: userId,
      status: 'used',
      expiresAt: { gt: new Date() },
    },
    orderBy: { usedAt: 'desc' },
  })

  if (!demoCode) {
    return { hasAccess: false }
  }

  const now = new Date()
  const daysRemaining = Math.ceil((demoCode.expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  return {
    hasAccess: true,
    expiresAt: demoCode.expiresAt,
    daysRemaining,
    demoCode: demoCode.code,
  }
}

// =====================================================================
// 6. RÉVOQUER UN CODE (admin)
// =====================================================================

export async function revokeDemoCode(codeId: string, adminId: string): Promise<void> {
  await db.demoAccessCode.update({
    where: { id: codeId },
    data: { status: 'revoked' },
  })

  await db.auditLog.create({
    data: {
      userId: adminId,
      action: 'demo.code.revoked',
      resource: 'demo_access_code',
      resourceId: codeId,
    },
  })
}

// =====================================================================
// HELPERS
// =====================================================================

export function normalizePhone(phone: string): string {
  // Remove spaces, dashes, parentheses
  let normalized = phone.replace(/[\s\-()]/g, '')
  // If starts with 509, add +
  if (normalized.startsWith('509') && !normalized.startsWith('+')) {
    normalized = '+' + normalized
  }
  // If starts with 0, replace with +509
  if (normalized.startsWith('0')) {
    normalized = '+509' + normalized.substring(1)
  }
  return normalized
}

export function formatPhone(phone: string): string {
  // Format +509XXXXXXXX → +509 XXXX-XXXX
  const normalized = normalizePhone(phone)
  if (normalized.startsWith('+509') && normalized.length === 12) {
    return `+509 ${normalized.substring(4, 8)}-${normalized.substring(8)}`
  }
  return normalized
}

export const DEMO_CONFIG = {
  phoneNumber: DEMO_PHONE_NUMBER,
  durationDays: DEMO_DURATION_DAYS,
  features: [
    'Accès à TOUS les cours (1re AF à NS4/Philosophie)',
    'Professeurs IA (5 questions par jour en démo)',
    'Examens blancs (limités à 2 par jour)',
    'Bibliothèque de ressources',
    'Mode hors ligne (PWA)',
    'IA vocale (lecture des réponses)',
  ],
  restrictions: [
    'Pas de mode examen surveillé (nécessite Premium)',
    'Pas de simulations d\'examens officiels (nécessite Premium)',
    'Pas de génération de questions par IA',
    'Pas de bulletins PDF (nécessite Premium)',
    'Pas de notifications push (nécessite Premium)',
  ],
}
