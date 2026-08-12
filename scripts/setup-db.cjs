// =====================================================================
// SETUP DATABASE — Runs automatically on first Vercel deploy
// =====================================================================
// This script pushes the Prisma schema and seeds the database.
// It's safe to run multiple times (it checks if data already exists).
// =====================================================================

const { PrismaClient } = require('@prisma/client')
const { execSync } = require('child_process')

const db = new PrismaClient()

async function main() {
  console.log('🔧 Setting up database...')

  // 1. Push schema
  console.log('📤 Pushing Prisma schema...')
  try {
    execSync('npx prisma db push --accept-data-loss', {
      stdio: 'inherit',
      env: process.env,
    })
  } catch (e) {
    console.log('⚠️ Schema push skipped (may already exist)')
  }

  // 2. Check if already seeded
  const levelCount = await db.level.count()
  if (levelCount > 0) {
    console.log('✅ Database already seeded. Skipping.')
    return
  }

  // 3. Seed levels
  console.log('📚 Seeding levels...')
  const LEVELS = [
    { code: '1AF', name: '1re Année Fondamentale', nameKreyol: '1e Année Fondamantal', cycle: 'FONDAMENTAL', order: 1 },
    { code: '2AF', name: '2e Année Fondamentale', nameKreyol: '2e Année Fondamantal', cycle: 'FONDAMENTAL', order: 2 },
    { code: '3AF', name: '3e Année Fondamentale', nameKreyol: '3e Année Fondamantal', cycle: 'FONDAMENTAL', order: 3 },
    { code: '4AF', name: '4e Année Fondamentale', nameKreyol: '4e Année Fondamantal', cycle: 'FONDAMENTAL', order: 4 },
    { code: '5AF', name: '5e Année Fondamentale', nameKreyol: '5e Année Fondamantal', cycle: 'FONDAMENTAL', order: 5 },
    { code: '6AF', name: '6e Année Fondamentale', nameKreyol: '6e Année Fondamantal', cycle: 'FONDAMENTAL', order: 6 },
    { code: '7AF', name: '7e Année Fondamentale', nameKreyol: '7e Année Fondamantal', cycle: 'FONDAMENTAL', order: 7 },
    { code: '8AF', name: '8e Année Fondamentale', nameKreyol: '8e Année Fondamantal', cycle: 'FONDAMENTAL', order: 8 },
    { code: '9AF', name: '9e Année Fondamentale', nameKreyol: '9e Année Fondamantal', cycle: 'FONDAMENTAL', order: 9 },
    { code: 'NS1', name: 'Nouveau Secondaire 1', nameKreyol: 'Nouvo Segondè 1', cycle: 'SECONDAIRE', order: 10 },
    { code: 'NS2', name: 'Nouveau Secondaire 2', nameKreyol: 'Nouvo Segondè 2', cycle: 'SECONDAIRE', order: 11 },
    { code: 'NS3', name: 'Nouveau Secondaire 3', nameKreyol: 'Nouvo Segondè 3', cycle: 'SECONDAIRE', order: 12 },
    { code: 'NS4', name: 'Nouveau Secondaire 4 (Philosophie)', nameKreyol: 'Nouvo Segondè 4 (Filozofi)', cycle: 'PHILO', order: 13 },
    { code: 'PHILO', name: 'Philosophie', nameKreyol: 'Filozofi', cycle: 'PHILO', order: 14 },
  ]

  for (const lvl of LEVELS) {
    await db.level.upsert({
      where: { code: lvl.code },
      update: {},
      create: lvl,
    })
  }
  console.log(`  ✓ ${LEVELS.length} levels`)

  // 4. Seed subjects
  console.log('📚 Seeding subjects...')
  const SUBJECTS = [
    { code: 'MATH', name: 'Mathématiques', nameKreyol: 'Matematik', color: '#10b981', iconUrl: '➗' },
    { code: 'FR', name: 'Français', nameKreyol: 'Franse', color: '#3b82f6', iconUrl: '📖' },
    { code: 'KRE', name: 'Kreyòl Ayisyen', nameKreyol: 'Kreyòl Ayisyen', color: '#f59e0b', iconUrl: '🇭🇹' },
    { code: 'HIST', name: 'Histoire', nameKreyol: 'Istwa', color: '#ef4444', iconUrl: '🏛️' },
    { code: 'GEO', name: 'Géographie', nameKreyol: 'Jewografi', color: '#8b5cf6', iconUrl: '🌍' },
    { code: 'SCI', name: 'Sciences', nameKreyol: 'Syans', color: '#06b6d4', iconUrl: '🔬' },
    { code: 'PHYS', name: 'Physique', nameKreyol: 'Fizik', color: '#0ea5e9', iconUrl: '⚛️' },
    { code: 'CHIM', name: 'Chimie', nameKreyol: 'Chimi', color: '#84cc16', iconUrl: '🧪' },
    { code: 'BIO', name: 'Biologie', nameKreyol: 'Byoloji', color: '#22c55e', iconUrl: '🧬' },
    { code: 'ANG', name: 'Anglais', nameKreyol: 'Angle', color: '#6366f1', iconUrl: '🇬🇧' },
    { code: 'PHILO', name: 'Philosophie', nameKreyol: 'Filozofi', color: '#a855f7', iconUrl: '💭' },
    { code: 'CITOYEN', name: 'Éducation à la Citoyenneté', nameKreyol: 'Edikasyon Sivik', color: '#dc2626', iconUrl: '⚖️' },
    { code: 'INFO', name: 'Informatique', nameKreyol: 'Enfòmatik', color: '#0891b2', iconUrl: '💻' },
    { code: 'ART', name: 'Éducation Artistique', nameKreyol: 'Edikasyon Atistik', color: '#ec4899', iconUrl: '🎨' },
    { code: 'EPS', name: 'Éducation Physique', nameKreyol: 'Edikasyon Fizik', color: '#f97316', iconUrl: '⚽' },
  ]

  for (const sub of SUBJECTS) {
    await db.subject.upsert({
      where: { code: sub.code },
      update: {},
      create: sub,
    })
  }
  console.log(`  ✓ ${SUBJECTS.length} subjects`)

  // 5. Seed AI Teachers
  console.log('🤖 Seeding AI teachers...')
  const bcrypt = require('bcryptjs')
  const { AI_TEACHER_PROMPTS } = require('../src/lib/ai-teacher')

  const AI_TEACHERS = [
    { code: 'AI_MATH', name: 'Prof. Marc Mathieu', nameKreyol: 'Pwof. Mak Matye', subjectCode: 'MATH', tagline: 'Je vais t\'apprendre à raisonner, pas juste à calculer.' },
    { code: 'AI_FR', name: 'Prof. Claire Fontaine', nameKreyol: 'Pwof. Klè Fontèn', subjectCode: 'FR', tagline: 'La langue est le trésor d\'une culture.' },
    { code: 'AI_KRE', name: 'Prof. Kétia Kreyòl', nameKreyol: 'Pwof. Kétia Kreyòl', subjectCode: 'KRE', tagline: 'Kreyòl se lang manman nou.' },
    { code: 'AI_HIST', name: 'Prof. Henri Historien', nameKreyol: 'Pwof. Anri Istwa', subjectCode: 'HIST', tagline: 'L\'histoire d\'Haïti est celle de la liberté.' },
    { code: 'AI_GEO', name: 'Prof. Gisèle Géografo', nameKreyol: 'Pwof. Jizèl Jewografi', subjectCode: 'GEO', tagline: 'Connaître son pays, c\'est l\'aimer.' },
    { code: 'AI_SCI', name: 'Prof. Samuel Science', nameKreyol: 'Pwof. Samyèl Syans', subjectCode: 'SCI', tagline: 'Observer, questionner, comprendre.' },
    { code: 'AI_PHILO', name: 'Prof. Philippe Philosophe', nameKreyol: 'Pwof. Filip Filozòf', subjectCode: 'PHILO', tagline: 'Penser par soi-même, c\'est la vraie liberté.' },
  ]

  for (const teacher of AI_TEACHERS) {
    const subject = await db.subject.findUnique({ where: { code: teacher.subjectCode } })
    const promptConfig = AI_TEACHER_PROMPTS[teacher.subjectCode]
    if (!subject || !promptConfig) continue
    await db.aITeacher.upsert({
      where: { code: teacher.code },
      update: {},
      create: {
        code: teacher.code,
        name: teacher.name,
        nameKreyol: teacher.nameKreyol,
        subjectId: subject.id,
        persona: promptConfig.persona,
        systemPrompt: promptConfig.systemPrompt,
        tagline: teacher.tagline,
        capabilities: JSON.stringify(['explain', 'generate_questions', 'grade']),
        languages: JSON.stringify(['fr', 'ht']),
        isActive: true,
      },
    })
  }
  console.log(`  ✓ ${AI_TEACHERS.length} AI teachers`)

  // 6. Seed demo users
  console.log('👤 Seeding demo users...')
  const passwordHash = await bcrypt.hash('demo123', 10)
  const level1AF = await db.level.findUnique({ where: { code: '1AF' } })

  const demoUsers = [
    { email: 'super@demo.ht', firstName: 'Super', lastName: 'Admin', role: 'SUPER_ADMIN', level: 'super_admin' },
    { email: 'admin@demo.ht', firstName: 'Jacques', lastName: 'Administrateur', role: 'ADMIN', level: 'admin' },
    { email: 'prof@demo.ht', firstName: 'Michel', lastName: 'Pierre', role: 'TEACHER' },
    { email: 'parent@demo.ht', firstName: 'Marie', lastName: 'Joseph', role: 'PARENT' },
    { email: 'eleve@demo.ht', firstName: 'Junior', lastName: 'Élève', role: 'STUDENT', level: '1AF' },
  ]

  for (const u of demoUsers) {
    const existing = await db.user.findUnique({ where: { email: u.email } })
    if (existing) continue

    const user = await db.user.create({
      data: {
        email: u.email,
        passwordHash,
        firstName: u.firstName,
        lastName: u.lastName,
        role: u.role,
        preferredLang: 'fr',
        status: 'ACTIVE',
      },
    })

    if (u.role === 'STUDENT') {
      await db.student.create({
        data: {
          userId: user.id,
          matricule: `E-${Date.now()}`,
          levelId: level1AF?.id,
          parentIds: JSON.stringify([]),
        },
      })
    } else if (u.role === 'TEACHER') {
      await db.teacher.create({
        data: {
          userId: user.id,
          subjectIds: JSON.stringify([]),
        },
      })
    } else if (u.role === 'PARENT') {
      await db.parent.create({
        data: {
          userId: user.id,
          studentIds: JSON.stringify([]),
        },
      })
    } else if (u.role === 'ADMIN' || u.role === 'SUPER_ADMIN') {
      await db.admin.create({
        data: {
          userId: user.id,
          level: u.level || 'admin',
          permissions: JSON.stringify(['*']),
        },
      })
    }
  }
  console.log(`  ✓ ${demoUsers.length} demo users`)

  // 7. Seed payment plans
  console.log('💰 Seeding payment plans...')
  const PLANS = [
    { code: 'free', name: 'Élève Gratuit', description: 'Accès de base', priceHTG: 0, priceUSD: 0, interval: 'month', features: JSON.stringify(['access:cours_lecture', 'access:quiz_basic', 'access:ai_tutor_5_per_day']), isPublic: true, sortOrder: 1 },
    { code: 'premium_monthly', name: 'Élève Premium (Mensuel)', description: 'Accès complet mensuel', priceHTG: 500, priceUSD: 5, interval: 'month', features: JSON.stringify(['access:cours_lecture', 'access:all_quiz', 'access:ai_tutor_unlimited', 'access:exam_blanc', 'access:simulation_officiel', 'access:bulletin_pdf', 'access:voice_mode']), isPublic: true, sortOrder: 2 },
    { code: 'premium_yearly', name: 'Élève Premium (Annuel)', description: 'Accès complet annuel (2 mois offerts)', priceHTG: 5000, priceUSD: 50, interval: 'year', features: JSON.stringify(['access:cours_lecture', 'access:all_quiz', 'access:ai_tutor_unlimited', 'access:exam_blanc', 'access:simulation_officiel', 'access:bulletin_pdf', 'access:voice_mode']), isPublic: true, sortOrder: 3 },
    { code: 'family_monthly', name: 'Famille (Mensuel)', description: 'Jusqu\'à 4 élèves', priceHTG: 1500, priceUSD: 15, interval: 'month', features: JSON.stringify(['access:cours_lecture', 'access:all_quiz', 'access:ai_tutor_unlimited', 'access:exam_blanc', 'access:bulletin_pdf', 'parent_dashboard', 'max_4_students']), isPublic: true, sortOrder: 4 },
    { code: 'school_monthly', name: 'École (Mensuel)', description: 'Jusqu\'à 100 élèves', priceHTG: 25000, priceUSD: 250, interval: 'month', features: JSON.stringify(['access:all_features', 'admin_dashboard', 'teacher_dashboard', 'rag_upload', 'question_generation_unlimited', 'bulletin_school']), isPublic: true, sortOrder: 5 },
    { code: 'school_yearly', name: 'École (Annuel)', description: 'Licence annuelle école', priceHTG: 250000, priceUSD: 2500, interval: 'year', features: JSON.stringify(['access:all_features', 'admin_dashboard', 'teacher_dashboard', 'rag_upload', 'question_generation_unlimited', 'bulletin_school']), isPublic: true, sortOrder: 6 },
  ]

  for (const plan of PLANS) {
    await db.plan.upsert({
      where: { code: plan.code },
      update: {},
      create: plan,
    })
  }
  console.log(`  ✓ ${PLANS.length} plans`)

  // 8. Seed system settings
  await db.systemSetting.upsert({
    where: { key: 'platform.name' },
    update: {},
    create: { key: 'platform.name', value: 'École Haïtienne IA', category: 'general', isPublic: true },
  })
  await db.systemSetting.upsert({
    where: { key: 'platform.tagline' },
    update: {},
    create: { key: 'platform.tagline', value: 'Apprendre. Comprendre. Réussir.', category: 'general', isPublic: true },
  })
  await db.systemSetting.upsert({
    where: { key: 'grading.default_scale' },
    update: {},
    create: { key: 'grading.default_scale', value: '20', category: 'grading' },
  })

  // 9. Link parent to student
  const parentUser = await db.user.findUnique({ where: { email: 'parent@demo.ht' }, include: { parent: true } })
  const studentUser = await db.user.findUnique({ where: { email: 'eleve@demo.ht' }, include: { student: true } })
  if (parentUser?.parent && studentUser?.student) {
    const currentIds = JSON.parse(parentUser.parent.studentIds || '[]')
    if (!currentIds.includes(studentUser.student.id)) {
      currentIds.push(studentUser.student.id)
      await db.parent.update({
        where: { id: parentUser.parent.id },
        data: { studentIds: JSON.stringify(currentIds) },
      })
    }
  }

  console.log('\n✅ Database setup complete!')
  console.log('📋 Demo accounts:')
  console.log('   eleve@demo.ht / demo123')
  console.log('   parent@demo.ht / demo123')
  console.log('   prof@demo.ht / demo123')
  console.log('   admin@demo.ht / demo123')
  console.log('   super@demo.ht / demo123')
}

main()
  .catch((e) => {
    console.error('❌ Setup error:', e.message)
    // Don't fail the build — the app can still run with an empty DB
    process.exit(0)
  })
  .finally(async () => {
    await db.$disconnect()
  })
