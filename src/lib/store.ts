import { create } from 'zustand'

// =====================================================================
// STORE CLIENT — Routage SPA (single page app) + état UI
// =====================================================================

export type ViewKey =
  | 'home'
  | 'login'
  | 'register'
  | 'student_dashboard'
  | 'parent_dashboard'
  | 'teacher_dashboard'
  | 'admin_dashboard'
  | 'courses'
  | 'course_view'
  | 'lesson_view'
  | 'ai_tutor'
  | 'quiz_view'
  | 'exam_list'
  | 'exam_view'
  | 'exam_result'
  | 'philosophy_academy'
  | 'dissertation'
  | 'bulletin'
  | 'placement_test'
  | 'curriculum_browser'
  | 'profile'
  | 'settings'
  | 'install'
  | 'rag_admin'
  | 'pricing'
  | 'voice_demo'
  | 'push_settings'
  | 'proctored_exam'
  | 'announcements'
  | 'homework'
  | 'schedule'
  | 'calendar'
  | 'library'
  | 'discipline'
  | 'notifications_center'
  | 'help'
  | 'search'
  | 'classes'
  | 'grades'
  | 'attendance'
  | 'demo_access'
  | 'demo_admin'

export interface SessionUser {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  preferredLang: string
  avatarUrl?: string | null
}

interface AppState {
  // Auth
  user: SessionUser | null
  setUser: (u: SessionUser | null) => void

  // Routing (SPA)
  view: ViewKey
  setView: (v: ViewKey) => void

  // Params (pass data between views)
  params: Record<string, any>
  setParams: (p: Record<string, any>) => void

  // Langue
  lang: 'fr' | 'ht' | 'en'
  setLang: (l: 'fr' | 'ht' | 'en') => void

  // Theme
  theme: 'light' | 'dark'
  toggleTheme: () => void

  // Loading
  loading: boolean
  setLoading: (l: boolean) => void
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  setUser: (u) => set({ user: u }),

  view: 'home',
  setView: (view) => set({ view }),

  params: {},
  setParams: (params) => set({ params }),

  lang: 'fr',
  setLang: (lang) => set({ lang }),

  theme: 'light',
  toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),

  loading: false,
  setLoading: (loading) => set({ loading }),
}))

// Helper to navigate
export function navigate(view: ViewKey, params?: Record<string, any>) {
  const store = useAppStore.getState()
  store.setParams(params || {})
  store.setView(view)
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// =====================================================================
// I18N — Traductions FR / KREYÒL / EN
// =====================================================================

export const translations: Record<string, Record<string, string>> = {
  fr: {
    'app.title': 'École Haïtienne IA',
    'app.tagline': 'Apprendre. Comprendre. Réussir.',
    'app.subtitle': 'Une école numérique haïtienne, assistée par intelligence artificielle.',
    'nav.home': 'Accueil',
    'nav.courses': 'Cours',
    'nav.ai_tutor': 'Professeur IA',
    'nav.exams': 'Examens',
    'nav.philosophy': 'Académie de Philosophie',
    'nav.bulletin': 'Bulletin',
    'nav.dashboard': 'Tableau de bord',
    'nav.profile': 'Profil',
    'nav.logout': 'Déconnexion',
    'auth.login': 'Se connecter',
    'auth.register': 'Créer un compte',
    'auth.email': 'Email',
    'auth.password': 'Mot de passe',
    'auth.firstName': 'Prénom',
    'auth.lastName': 'Nom',
    'auth.role': 'Je suis...',
    'auth.role.student': 'Élève',
    'auth.role.parent': 'Parent',
    'auth.role.teacher': 'Enseignant',
    'auth.role.admin': 'Administrateur',
    'home.start_test': 'Commencer un test de positionnement',
    'home.explore': 'Explorer les cours',
    'home.talk_ai': 'Parler à mon professeur IA',
    'home.about': 'À propos de la plateforme',
    'student.welcome': 'Bonjour',
    'student.today': 'Aujourd\'hui',
    'student.progress': 'Progression',
    'student.math': 'Mathématiques',
    'student.exercise': 'Exercice',
    'student.exam_prep': 'Préparation examen',
    'student.my_ai': 'Mon professeur IA',
    'exam.tutor_mode': 'Mode Apprentissage',
    'exam.strict_mode': 'Mode Examen',
    'exam.start': 'Commencer l\'examen',
    'exam.submit': 'Soumettre',
    'exam.next': 'Suivant',
    'exam.previous': 'Précédent',
    'philosophy.title': 'Académie de Philosophie',
    'philosophy.generate_subject': 'Générer un sujet',
    'philosophy.write': 'Rédiger ma dissertation',
    'philosophy.evaluate': 'Évaluer ma dissertation',
    'footer.disclaimer': 'Plateforme pédagogique. Le contenu officiel provient des sources publiques du MENFP. Les examens blancs sont des simulations alignées sur les compétences connues, et non des prédictions de l\'examen officiel.',
  },
  ht: {
    'app.title': 'Lekòl Ayisyèn IA',
    'app.tagline': 'Aprann. Konprann. Reisi.',
    'app.subtitle': 'Yon lekòl dijital ayisyèn, ede pa entelijans atifisyèl.',
    'nav.home': 'Akèy',
    'nav.courses': 'Kou',
    'nav.ai_tutor': 'Profesè IA',
    'nav.exams': 'Egzamen',
    'nav.philosophy': 'Akademi Filozofi',
    'nav.bulletin': 'Bilten',
    'nav.dashboard': 'Tablo bò',
    'nav.profile': 'Pwofil',
    'nav.logout': 'Dekonekte',
    'auth.login': 'Konekte',
    'auth.register': 'Kreye kont',
    'auth.email': 'Imèl',
    'auth.password': 'Modpas',
    'auth.firstName': 'Non',
    'auth.lastName': 'Siyati',
    'auth.role': 'Mwen se...',
    'auth.role.student': 'Elèv',
    'auth.role.parent': 'Paran',
    'auth.role.teacher': 'Pwofesè',
    'auth.role.admin': 'Administratè',
    'home.start_test': 'Kòmanse yon tès pozisyònman',
    'home.explore': 'Eksplore kou yo',
    'home.talk_ai': 'Pale ak profesè IA mwen',
    'home.about': 'Sou platfòm la',
    'student.welcome': 'Bonjou',
    'student.today': 'Jodi a',
    'student.progress': 'Pwogresyon',
    'student.math': 'Matematik',
    'student.exercise': 'Egzèsis',
    'student.exam_prep': 'Preparasyon egzamen',
    'student.my_ai': 'Profesè IA mwen',
    'exam.tutor_mode': 'Mòd Aprantisaj',
    'exam.strict_mode': 'Mòd Egzamen',
    'exam.start': 'Kòmanse egzamen an',
    'exam.submit': 'Soumèt',
    'exam.next': 'Pwochen',
    'exam.previous': 'Anvan',
    'philosophy.title': 'Akademi Filozofi',
    'philosophy.generate_subject': 'Jenere yon sijè',
    'philosophy.write': 'Ekri disètasyon mwen',
    'philosophy.evaluate': 'Evalye disètasyon mwen',
    'footer.disclaimer': 'Platfòm pedagojik. Kontni ofisyèl la soti nan sous piblik MENFP. Egzamen blan yo se simulasyon ki aliye ak konpetans yo konnen, pa yo se prediksyon nan egzamen ofisyèl la.',
  },
  en: {
    'app.title': 'Haitian AI School',
    'app.tagline': 'Learn. Understand. Succeed.',
    'app.subtitle': 'A Haitian digital school, powered by AI.',
    'nav.home': 'Home',
    'nav.courses': 'Courses',
    'nav.ai_tutor': 'AI Teacher',
    'nav.exams': 'Exams',
    'nav.philosophy': 'Philosophy Academy',
    'nav.bulletin': 'Report Card',
    'nav.dashboard': 'Dashboard',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    'auth.login': 'Sign in',
    'auth.register': 'Create account',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.firstName': 'First name',
    'auth.lastName': 'Last name',
    'auth.role': 'I am...',
    'auth.role.student': 'Student',
    'auth.role.parent': 'Parent',
    'auth.role.teacher': 'Teacher',
    'auth.role.admin': 'Admin',
    'home.start_test': 'Start placement test',
    'home.explore': 'Explore courses',
    'home.talk_ai': 'Talk to my AI teacher',
    'home.about': 'About',
    'student.welcome': 'Hello',
    'student.today': 'Today',
    'student.progress': 'Progress',
    'student.math': 'Mathematics',
    'student.exercise': 'Exercise',
    'student.exam_prep': 'Exam prep',
    'student.my_ai': 'My AI teacher',
    'exam.tutor_mode': 'Learning mode',
    'exam.strict_mode': 'Exam mode',
    'exam.start': 'Start exam',
    'exam.submit': 'Submit',
    'exam.next': 'Next',
    'exam.previous': 'Previous',
    'philosophy.title': 'Philosophy Academy',
    'philosophy.generate_subject': 'Generate subject',
    'philosophy.write': 'Write my essay',
    'philosophy.evaluate': 'Evaluate my essay',
    'footer.disclaimer': 'Educational platform. Official content from MENFP public sources. Mock exams are simulations aligned with known competencies, not predictions of the official exam.',
  },
}

export function t(lang: 'fr' | 'ht' | 'en' = 'fr', key: string): string {
  return translations[lang]?.[key] || translations.fr[key] || key
}
