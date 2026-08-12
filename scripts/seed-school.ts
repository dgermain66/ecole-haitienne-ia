// =====================================================================
// SEED ÉCOLE — Annonces, Calendrier, Bibliothèque, Devoirs, Présences
// =====================================================================
import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

async function main() {
  console.log('🌱 Seed École (annonces, calendrier, bibliothèque, devoirs)...')

  // 1. Annonces
  console.log('📢 Création d\'annonces...')
  const admin = await db.user.findFirst({ where: { role: 'ADMIN' } })
  if (admin) {
    const announcements = [
      {
        title: 'Bienvenue dans votre école numérique !',
        content: 'Bonjour à toutes et à tous ! L\'École Haïtienne IA est heureuse de vous accueillir pour cette nouvelle année scolaire 2025-2026. N\'hésitez pas à explorer les cours, passer des examens, et discuter avec vos professeurs IA.',
        category: 'general',
        audience: 'all',
        priority: 'high',
        isPinned: true,
      },
      {
        title: 'Simulations d\'examens 9e AF disponibles',
        content: 'Les simulations d\'examens officiels pour la 9e AF sont désormais disponibles en Mathématiques, Histoire et Sciences. Bonne chance à tous les élèves !',
        category: 'exam',
        audience: 'students',
        priority: 'normal',
      },
      {
        title: 'Réunion parents-professeurs — 15 septembre',
        content: 'Chers parents, une réunion parents-professeurs se tiendra le 15 septembre 2025 à 15h. Nous discuterons de la progression de vos enfants et des objectifs de l\'année.',
        category: 'event',
        audience: 'parents',
        priority: 'normal',
      },
      {
        title: 'Rappel : Devoirs de Mathématiques à rendre',
        content: 'N\'oubliez pas le devoir sur les fractions pour vendredi. Utilisez le professeur IA si vous avez besoin d\'aide !',
        category: 'general',
        audience: 'students',
        priority: 'normal',
      },
    ]

    for (const a of announcements) {
      const existing = await db.announcement.findFirst({ where: { title: a.title } })
      if (!existing) {
        await db.announcement.create({
          data: {
            ...a,
            authorId: admin.id,
            publishAt: new Date(),
            status: 'published',
          },
        })
        console.log(`  ✓ ${a.title.substring(0, 50)}...`)
      }
    }
  }

  // 2. Événements calendrier
  console.log('📅 Création d\'événements calendrier...')
  const existingEvents = await db.calendarEvent.count()
  if (existingEvents === 0) {
    const year = new Date().getFullYear()
    const events = [
      {
        title: 'Rentrée scolaire 2025-2026',
        description: 'Premier jour de cours pour tous les niveaux.',
        startDate: new Date(year, 8, 1), // Sept 1
        allDay: true,
        type: 'event',
        color: '#10b981',
        isPublic: true,
      },
      {
        title: 'Fête de la Vertières',
        description: 'Commémoration de la bataille de Vertières (18 novembre 1803).',
        startDate: new Date(year, 10, 18),
        allDay: true,
        type: 'holiday',
        color: '#dc2626',
        isPublic: true,
      },
      {
        title: 'Indépendance d\'Haïti',
        description: 'Célébration de l\'indépendance (1er janvier 1804).',
        startDate: new Date(year + 1, 0, 1),
        allDay: true,
        type: 'holiday',
        color: '#dc2626',
        isPublic: true,
      },
      {
        title: 'Drapeau et Université',
        description: 'Fête du drapeau haïtien (18 mai).',
        startDate: new Date(year, 4, 18),
        allDay: true,
        type: 'holiday',
        color: '#dc2626',
        isPublic: true,
      },
      {
        title: 'Examens trimestriels — Trimestre 1',
        description: 'Examens de fin du 1er trimestre pour tous les niveaux.',
        startDate: new Date(year, 11, 1),
        endDate: new Date(year, 11, 7),
        allDay: true,
        type: 'exam',
        color: '#f59e0b',
        isPublic: false,
      },
      {
        title: 'Réunion parents-professeurs',
        description: 'Réunion trimestrielle avec les parents.',
        startDate: new Date(year, 8, 15, 15, 0),
        endDate: new Date(year, 8, 15, 17, 0),
        allDay: false,
        type: 'meeting',
        audience: 'parents',
        color: '#3b82f6',
        isPublic: false,
      },
      {
        title: 'Vacances de Noël',
        description: 'Reprise des cours le 6 janvier.',
        startDate: new Date(year, 11, 22),
        endDate: new Date(year + 1, 0, 5),
        allDay: true,
        type: 'holiday',
        color: '#dc2626',
        isPublic: true,
      },
      {
        title: 'Carnaval',
        description: 'Festivals de carnaval.',
        startDate: new Date(year + 1, 1, 15),
        endDate: new Date(year + 1, 1, 18),
        allDay: true,
        type: 'holiday',
        color: '#8b5cf6',
        isPublic: true,
      },
      {
        title: 'Pâques',
        description: 'Vacances de Pâques.',
        startDate: new Date(year + 1, 2, 25),
        endDate: new Date(year + 1, 3, 1),
        allDay: true,
        type: 'holiday',
        color: '#dc2626',
        isPublic: true,
      },
      {
        title: 'Fête du Travail',
        description: '1er mai — fête du travail.',
        startDate: new Date(year + 1, 4, 1),
        allDay: true,
        type: 'holiday',
        color: '#dc2626',
        isPublic: true,
      },
      {
        title: 'Fête des Mères',
        description: 'Dernier dimanche de mai.',
        startDate: new Date(year + 1, 4, 30),
        allDay: true,
        type: 'event',
        color: '#ec4899',
        isPublic: true,
      },
      {
        title: 'Fin de l\'année scolaire',
        description: 'Dernier jour de cours.',
        startDate: new Date(year + 1, 6, 31),
        allDay: true,
        type: 'event',
        color: '#10b981',
        isPublic: true,
      },
    ]

    for (const e of events) {
      await db.calendarEvent.create({ data: e })
    }
    console.log(`  ✓ ${events.length} événements calendrier créés`)
  } else {
    console.log(`  ⏭ ${existingEvents} événements déjà existants`)
  }

  // 3. Ressources bibliothèque
  console.log('📚 Création de ressources bibliothèque...')
  const existingResources = await db.libraryResource.count()
  if (existingResources === 0) {
    const mathSubject = await db.subject.findUnique({ where: { code: 'MATH' } })
    const frSubject = await db.subject.findUnique({ where: { code: 'FR' } })
    const histSubject = await db.subject.findUnique({ where: { code: 'HIST' } })
    const philoSubject = await db.subject.findUnique({ where: { code: 'PHILO' } })
    const sciSubject = await db.subject.findUnique({ where: { code: 'SCI' } })

    const resources = [
      {
        title: 'Gouverneurs de la Rosée — Jacques Roumain',
        description: 'Roman haïtien classique. L\'histoire de Manuel et de la communauté paysanne qui cherche de l\'eau.',
        type: 'book',
        url: 'https://fr.wikipedia.org/wiki/Gouverneurs_de_la_Rosée',
        author: 'Jacques Roumain',
        year: '1944',
        language: 'fr',
        subjectId: frSubject?.id,
        levelCode: 'NS4',
        tags: JSON.stringify(['roman', 'haïtien', 'littérature']),
        thumbnailUrl: '📖',
      },
      {
        title: 'Le Théorème de Pythagore — Vidéo explicative',
        description: 'Vidéo de 8 minutes expliquant le théorème de Pythagore avec exemples concrets.',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=théorème+pythagore+cours',
        author: 'École Haïtienne IA',
        year: '2025',
        language: 'fr',
        subjectId: mathSubject?.id,
        levelCode: '9AF',
        tags: JSON.stringify(['géométrie', 'triangle rectangle']),
        thumbnailUrl: '📹',
      },
      {
        title: 'Histoire d\'Haïti — Documentaire complet',
        description: 'Documentaire retraçant l\'histoire d\'Haïti de 1492 à nos jours.',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=histoire+haïti+documentaire',
        author: 'Production Éducative',
        year: '2024',
        language: 'fr',
        subjectId: histSubject?.id,
        levelCode: '9AF',
        tags: JSON.stringify(['révolution', 'indépendance', 'Dessalines']),
        thumbnailUrl: '🎬',
      },
      {
        title: 'Méthode de la Dissertation Philosophique',
        description: 'Guide complet pour réussir la dissertation de philosophie au baccalauréat.',
        type: 'document',
        url: 'https://fr.wikipedia.org/wiki/Dissertation',
        author: 'École Haïtienne IA',
        year: '2025',
        language: 'fr',
        subjectId: philoSubject?.id,
        levelCode: 'NS4',
        tags: JSON.stringify(['dissertation', 'méthode', 'baccalauréat']),
        thumbnailUrl: '📄',
      },
      {
        title: 'Le Système Digestif — Animation 3D',
        description: 'Animation montrant le parcours des aliments dans le système digestif.',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=système+digestif+animation',
        author: 'Biologie Educative',
        year: '2024',
        language: 'fr',
        subjectId: sciSubject?.id,
        levelCode: '9AF',
        tags: JSON.stringify(['biologie', 'digestion', 'SVT']),
        thumbnailUrl: '🔬',
      },
      {
        title: 'Anténor Firmin — De l\'égalité des races humaines',
        description: 'Ouvrage fondateur de l\'anthropologie haïtienne (1885).',
        type: 'book',
        url: 'https://fr.wikipedia.org/wiki/Anténor_Firmin',
        author: 'Anténor Firmin',
        year: '1885',
        language: 'fr',
        subjectId: philoSubject?.id,
        levelCode: 'NS4',
        tags: JSON.stringify(['anthropologie', 'haïtien', 'philosophie']),
        thumbnailUrl: '📚',
      },
      {
        title: 'Aide-mémoire Mathématiques 9e AF',
        description: 'Résumé de toutes les formules importantes : fractions, équations, géométrie, statistiques.',
        type: 'document',
        url: '/uploads/math-9af-cheatsheet.pdf',
        author: 'École Haïtienne IA',
        year: '2025',
        language: 'fr',
        subjectId: mathSubject?.id,
        levelCode: '9AF',
        tags: JSON.stringify(['résumé', 'formules', 'révision']),
        thumbnailUrl: '📋',
      },
      {
        title: 'Code Noir de 1685',
        description: 'Texte historique : le Code Noir réglementant l\'esclavage dans les colonies françaises.',
        type: 'document',
        url: 'https://fr.wikipedia.org/wiki/Code_Noir',
        author: 'Louis XIV',
        year: '1685',
        language: 'fr',
        subjectId: histSubject?.id,
        levelCode: '9AF',
        tags: JSON.stringify(['source primaire', 'esclavage', 'Saint-Domingue']),
        thumbnailUrl: '📜',
      },
      {
        title: 'Cours de Kreyòl — Premières leçons',
        description: 'Apprendre à lire et écrire en kreyòl ayisyen.',
        type: 'document',
        url: 'https://fr.wikipedia.org/wiki/Créole_haïtien',
        author: 'École Haïtienne IA',
        year: '2025',
        language: 'ht',
        tags: JSON.stringify(['kreyòl', 'langue', 'alphabétisation']),
        thumbnailUrl: '🇭🇹',
      },
      {
        title: 'Atlas d\'Haïti — Cartes interactives',
        description: 'Cartes des 10 départements, relief, climat, et population d\'Haïti.',
        type: 'link',
        url: 'https://fr.wikipedia.org/wiki/Géographie_d%27Haïti',
        author: 'École Haïtienne IA',
        year: '2025',
        language: 'fr',
        subjectId: histSubject?.id,
        levelCode: '9AF',
        tags: JSON.stringify(['cartes', 'géographie', 'départements']),
        thumbnailUrl: '🗺️',
      },
    ]

    for (const r of resources) {
      await db.libraryResource.create({ data: r })
    }
    console.log(`  ✓ ${resources.length} ressources bibliothèque créées`)
  } else {
    console.log(`  ⏭ ${existingResources} ressources déjà existantes`)
  }

  // 4. Devoirs démo
  console.log('📝 Création de devoirs démo...')
  const existingHw = await db.homework.count()
  if (existingHw === 0) {
    const teacher = await db.teacher.findFirst()
    const mathSubject = await db.subject.findUnique({ where: { code: 'MATH' } })
    const level9AF = await db.level.findUnique({ where: { code: '9AF' } })

    if (teacher && mathSubject && level9AF) {
      const dueDate = new Date()
      dueDate.setDate(dueDate.getDate() + 7)

      await db.homework.create({
        data: {
          teacherId: teacher.id,
          subjectId: mathSubject.id,
          levelId: level9AF.id,
          title: 'Exercices sur les fractions',
          description: 'Faire les exercices 1 à 10 page 45 du manuel. Simplifier les fractions et effectuer les opérations.',
          instructions: '1. Simplifier les fractions\n2. Additionner les fractions\n3. Multiplier les fractions',
          type: 'exercise',
          difficulty: 'normal',
          dueAt: dueDate,
          estimatedMinutes: 45,
        },
      })

      const dueDate2 = new Date()
      dueDate2.setDate(dueDate2.getDate() + 14)

      await db.homework.create({
        data: {
          teacherId: teacher.id,
          subjectId: mathSubject.id,
          levelId: level9AF.id,
          title: 'Dissertation : Le théorème de Pythagore',
          description: 'Rédiger un paragraphe expliquant le théorème de Pythagore avec un exemple concret.',
          type: 'essay',
          difficulty: 'medium',
          dueAt: dueDate2,
          estimatedMinutes: 60,
        },
      })

      console.log('  ✓ 2 devoirs créés')
    }
  } else {
    console.log(`  ⏭ ${existingHw} devoirs déjà existants`)
  }

  // 5. Éléments d'emploi du temps démo
  console.log('🕐 Création d\'emploi du temps démo...')
  const existingSchedule = await db.scheduleEntry.count()
  if (existingSchedule === 0) {
    const mathSubject = await db.subject.findUnique({ where: { code: 'MATH' } })
    const frSubject = await db.subject.findUnique({ where: { code: 'FR' } })
    const histSubject = await db.subject.findUnique({ where: { code: 'HIST' } })
    const teacher = await db.teacher.findFirst()

    if (mathSubject && frSubject && histSubject && teacher) {
      // Lundi à Vendredi, 4 cours par jour
      const slots = [
        { day: 1, start: '08:00', end: '09:30', subject: mathSubject, room: 'Salle 101' },
        { day: 1, start: '09:45', end: '11:15', subject: frSubject, room: 'Salle 102' },
        { day: 1, start: '11:30', end: '13:00', subject: histSubject, room: 'Salle 103' },
        { day: 2, start: '08:00', end: '09:30', subject: frSubject, room: 'Salle 102' },
        { day: 2, start: '09:45', end: '11:15', subject: mathSubject, room: 'Salle 101' },
        { day: 3, start: '08:00', end: '09:30', subject: histSubject, room: 'Salle 103' },
        { day: 3, start: '09:45', end: '11:15', subject: frSubject, room: 'Salle 102' },
        { day: 4, start: '08:00', end: '09:30', subject: mathSubject, room: 'Salle 101' },
        { day: 4, start: '09:45', end: '11:15', subject: histSubject, room: 'Salle 103' },
        { day: 5, start: '08:00', end: '09:30', subject: frSubject, room: 'Salle 102' },
        { day: 5, start: '09:45', end: '11:15', subject: mathSubject, room: 'Salle 101' },
      ]

      for (const s of slots) {
        await db.scheduleEntry.create({
          data: {
            teacherId: teacher.id,
            subjectId: (s.subject as any).id,
            dayOfWeek: s.day,
            startTime: s.start,
            endTime: s.end,
            room: s.room,
            type: 'course',
            recurrence: 'weekly',
            schoolYear: '2025-2026',
          },
        })
      }
      console.log(`  ✓ ${slots.length} entrées d'emploi du temps créées`)
    }
  } else {
    console.log(`  ⏭ ${existingSchedule} entrées déjà existantes`)
  }

  // 6. Créer une classe démo
  console.log('🏫 Création d\'une classe démo...')
  const existingClass = await db.class.findFirst()
  if (!existingClass) {
    const level1AF = await db.level.findUnique({ where: { code: '1AF' } })
    if (level1AF) {
      await db.class.create({
        data: {
          name: '1re AF - Section A',
          levelId: level1AF.id,
          schoolYear: '2025-2026',
          capacity: 40,
        },
      })
      console.log('  ✓ Classe 1re AF - Section A créée')
    }
  } else {
    console.log('  ⏭ Classe déjà existante')
  }

  console.log('\n✅ Seed École terminé !')
}

main().catch((e) => {
  console.error('❌ Erreur:', e)
  process.exit(1)
}).finally(async () => {
  await db.$disconnect()
})
