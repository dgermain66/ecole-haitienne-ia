import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, createToken, setSessionCookie } from '@/lib/auth'
import { UserRole } from '@prisma/client'

export async function POST(req: NextRequest) {
  try {
    const { email, password, firstName, lastName, role, levelCode } = await req.json()
    if (!email || !password || !firstName || !lastName || !role) {
      return NextResponse.json({ error: 'Tous les champs sont requis' }, { status: 400 })
    }

    const existing = await db.user.findUnique({ where: { email: email.toLowerCase().trim() } })
    if (existing) {
      return NextResponse.json({ error: 'Cet email est déjà utilisé' }, { status: 409 })
    }

    const passwordHash = await hashPassword(password)
    const user = await db.user.create({
      data: {
        email: email.toLowerCase().trim(),
        passwordHash,
        firstName,
        lastName,
        role: role as UserRole,
        preferredLang: 'fr',
        status: 'ACTIVE',
      },
    })

    // Create profile based on role
    if (role === 'STUDENT') {
      const level = levelCode ? await db.level.findUnique({ where: { code: levelCode } }) : null
      await db.student.create({
        data: {
          userId: user.id,
          matricule: `E-${Date.now()}`,
          levelId: level?.id,
          parentIds: JSON.stringify([]),
        },
      })
    } else if (role === 'TEACHER') {
      await db.teacher.create({
        data: {
          userId: user.id,
          subjectIds: JSON.stringify([]),
        },
      })
    } else if (role === 'PARENT') {
      await db.parent.create({
        data: {
          userId: user.id,
          studentIds: JSON.stringify([]),
        },
      })
    } else if (role === 'ADMIN' || role === 'SUPER_ADMIN') {
      await db.admin.create({
        data: {
          userId: user.id,
          level: 'admin',
          permissions: JSON.stringify(['view:all']),
        },
      })
    }

    const sessionUser = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      preferredLang: user.preferredLang,
      avatarUrl: user.avatarUrl,
    }
    const token = createToken(sessionUser)
    await setSessionCookie(token)

    return NextResponse.json({ user: sessionUser })
  } catch (e: any) {
    console.error('[auth/register]', e)
    return NextResponse.json({ error: 'Erreur serveur: ' + e.message }, { status: 500 })
  }
}
