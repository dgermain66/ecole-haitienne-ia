import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET || 'ecole-haitienne-ia-dev-secret-change-in-prod'
const SESSION_COOKIE = 'ehi_session'
const SESSION_DURATION_DAYS = 7

export interface SessionUser {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  preferredLang: string
  avatarUrl?: string | null
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function createToken(user: SessionUser): string {
  return jwt.sign(user, JWT_SECRET, { expiresIn: `${SESSION_DURATION_DAYS}d` })
}

export function verifyToken(token: string): SessionUser | null {
  try {
    return jwt.verify(token, JWT_SECRET) as SessionUser
  } catch {
    return null
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null
  return verifyToken(token)
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_DURATION_DAYS * 24 * 60 * 60,
    path: '/',
  })
}

export async function clearSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export async function getCurrentUser() {
  const session = await getSession()
  if (!session) return null
  const user = await db.user.findUnique({
    where: { id: session.id },
    include: {
      student: { include: { level: true, class: true } },
      teacher: true,
      parent: true,
      admin: true,
    },
  })
  return user
}

// Permission helper
export function can(user: SessionUser | null, action: string): boolean {
  if (!user) return false
  const role = user.role
  const rolePerms: Record<string, string[]> = {
    SUPER_ADMIN: ['*'],
    ADMIN: ['manage:users', 'manage:curriculum', 'manage:questions', 'manage:exams', 'view:all'],
    DIRECTOR: ['view:all', 'manage:curriculum', 'publish:bulletins'],
    TEACHER: ['create:course', 'create:question', 'validate:question', 'create:exam', 'view:students'],
    PARENT: ['view:own_children'],
    STUDENT: ['view:own', 'take:exam', 'use:ai_tutor'],
  }
  const perms = rolePerms[role] || []
  return perms.includes('*') || perms.includes(action)
}
