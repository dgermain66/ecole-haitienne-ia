'use client'

// =====================================================================
// COMPOSANTS UI PARTAGÉS — École Haïtienne IA
// =====================================================================

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore, navigate, t, ViewKey } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu'
import {
  GraduationCap, BookOpen, Brain, MessageSquare, PenLine,
  Home as HomeIcon, LogOut, Settings, User as UserIcon, Trophy,
  ChevronRight, ChevronLeft, Clock, Award, TrendingUp, AlertCircle,
  CheckCircle2, XCircle, Bot, Send, Lightbulb, FileText, Calendar,
  Bell, Mail, LayoutDashboard, Users, Library, ShieldCheck, Download,
  Database, Mic, Crown, BellRing, ShieldAlert, Megaphone, BookMarked,
  Library as LibraryIcon, Search, HelpCircle, School, CalendarDays,
  MoreVertical, ListChecks, ClipboardList, Sparkles, Phone, Key,
} from 'lucide-react'
import { toast } from 'sonner'

// =====================================================================
// FETCH HELPER
// =====================================================================
export async function apiFetch(path: string, options?: RequestInit) {
  const res = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || 'Erreur serveur')
  }
  return data
}

// =====================================================================
// HEADER + NAVIGATION
// =====================================================================
export function AppHeader() {
  const { user, view, lang, setLang, setView } = useAppStore()
  const router = useRouter()

  // Role-based dashboard view
  const dashboardView: ViewKey = user?.role === 'PARENT' ? 'parent_dashboard' :
    user?.role === 'TEACHER' ? 'teacher_dashboard' :
    (user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') ? 'admin_dashboard' :
    'student_dashboard'

  async function logout() {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' })
      useAppStore.getState().setUser(null)
      navigate('home')
      toast.success('Déconnexion réussie')
    } catch (e: any) {
      toast.error(e.message)
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-slate-950/80">
      <div className="container mx-auto flex h-16 items-center px-4">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2 font-bold text-emerald-700 hover:text-emerald-800 transition"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="hidden sm:inline text-lg">{t(lang, 'app.title')}</span>
        </button>

        {user && (
          <nav className="ml-4 hidden md:flex items-center gap-1 flex-1">
            <NavButton icon={<LayoutDashboard className="h-4 w-4" />} label={t(lang, 'nav.dashboard')} view={dashboardView} active={view === dashboardView} />
            <NavButton icon={<BookOpen className="h-4 w-4" />} label={t(lang, 'nav.courses')} view="courses" active={view === 'courses'} />
            {user.role === 'STUDENT' && (
              <>
                <NavButton icon={<Bot className="h-4 w-4" />} label="Prof IA" view="ai_tutor" active={view === 'ai_tutor'} />
                <NavButton icon={<FileText className="h-4 w-4" />} label="Examens" view="exam_list" active={view === 'exam_list'} />
                <NavButton icon={<Brain className="h-4 w-4" />} label="Philo" view="philosophy_academy" active={view === 'philosophy_academy'} />
              </>
            )}
            {(user.role === 'TEACHER' || user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
              <NavButton icon={<Database className="h-4 w-4" />} label="RAG" view="rag_admin" active={view === 'rag_admin'} />
            )}

            {/* Search */}
            <NavButton icon={<Search className="h-4 w-4" />} label="" view="search" active={view === 'search'} />

            {/* More menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">
                  <MoreVertical className="h-4 w-4" />
                  <span className="hidden lg:inline">Plus</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuLabel>École</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => navigate('announcements')}>
                  <Megaphone className="h-4 w-4 mr-2" /> Annonces
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('homework')}>
                  <BookMarked className="h-4 w-4 mr-2" /> Devoirs
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('schedule')}>
                  <Calendar className="h-4 w-4 mr-2" /> Emploi du temps
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('calendar')}>
                  <CalendarDays className="h-4 w-4 mr-2" /> Calendrier
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('library')}>
                  <Library className="h-4 w-4 mr-2" /> Bibliothèque
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('notifications_center')}>
                  <BellRing className="h-4 w-4 mr-2" /> Notifications
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {user.role === 'STUDENT' && (
                  <>
                    <DropdownMenuLabel>Élève</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigate('grades')}>
                      <Award className="h-4 w-4 mr-2" /> Notes
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('attendance')}>
                      <Users className="h-4 w-4 mr-2" /> Présences
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('bulletin')}>
                      <ClipboardList className="h-4 w-4 mr-2" /> Bulletin
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('discipline')}>
                      <ShieldAlert className="h-4 w-4 mr-2" /> Discipline
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('voice_demo')}>
                      <Mic className="h-4 w-4 mr-2" /> IA Vocale
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('pricing')}>
                      <Crown className="h-4 w-4 mr-2" /> Premium
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('push_settings')}>
                      <BellRing className="h-4 w-4 mr-2" /> Notifications Push
                    </DropdownMenuItem>
                  </>
                )}
                {(user.role === 'PARENT') && (
                  <>
                    <DropdownMenuLabel>Parent</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigate('grades')}>
                      <Award className="h-4 w-4 mr-2" /> Notes des enfants
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('attendance')}>
                      <Users className="h-4 w-4 mr-2" /> Présences
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('discipline')}>
                      <ShieldAlert className="h-4 w-4 mr-2" /> Discipline
                    </DropdownMenuItem>
                  </>
                )}
                {(user.role === 'TEACHER' || user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
                  <>
                    <DropdownMenuLabel>Enseignant / Admin</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigate('grades')}>
                      <Award className="h-4 w-4 mr-2" /> Saisir notes
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('attendance')}>
                      <ListChecks className="h-4 w-4 mr-2" /> Faire l'appel
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('classes')}>
                      <School className="h-4 w-4 mr-2" /> Classes
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('discipline')}>
                      <ShieldAlert className="h-4 w-4 mr-2" /> Discipline
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('demo_access')}>
                  <Sparkles className="h-4 w-4 mr-2" /> Accès démo (7 jours)
                </DropdownMenuItem>
                {(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN' || user.role === 'DIRECTOR') && (
                  <DropdownMenuItem onClick={() => navigate('demo_admin')}>
                    <Key className="h-4 w-4 mr-2" /> Gestion codes démo
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={() => navigate('install')}>
                  <Download className="h-4 w-4 mr-2" /> Installer l'app
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('help')}>
                  <HelpCircle className="h-4 w-4 mr-2" /> Aide & FAQ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        )}

        <div className="ml-auto flex items-center gap-2">
          <Select value={lang} onValueChange={(v) => setLang(v as any)}>
            <SelectTrigger className="w-[100px] h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fr">🇫🇷 FR</SelectItem>
              <SelectItem value="ht">🇭🇹 KRE</SelectItem>
              <SelectItem value="en">🇬🇧 EN</SelectItem>
            </SelectContent>
          </Select>

          {user ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('profile')}>
                <UserIcon className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">{user.firstName}</span>
              </Button>
              <Button variant="ghost" size="icon" onClick={logout} title={t(lang, 'nav.logout')}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={() => navigate('login')}>
              {t(lang, 'auth.login')}
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

function NavButton({ icon, label, view, active }: { icon: React.ReactNode; label: string; view: ViewKey; active: boolean }) {
  return (
    <button
      onClick={() => navigate(view)}
      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${
        active
          ? 'bg-emerald-100 text-emerald-800'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </button>
  )
}

// =====================================================================
// FOOTER
// =====================================================================
export function AppFooter() {
  const { lang } = useAppStore()
  return (
    <footer className="mt-auto border-t bg-slate-50 py-6 dark:bg-slate-900">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <GraduationCap className="h-5 w-5 text-emerald-600" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">{t(lang, 'app.title')}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto">
          {t(lang, 'footer.disclaimer')}
        </p>
        <p className="text-xs text-slate-400 mt-3">© 2026 {t(lang, 'app.title')} — Tous droits réservés.</p>
      </div>
    </footer>
  )
}

// =====================================================================
// HOME PAGE
// =====================================================================
export function HomePage() {
  const { lang, user } = useAppStore()

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* HERO */}
      <section className="text-center py-12 md:py-16">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-medium text-emerald-800 mb-6">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Plateforme pédagogique haïtienne — École complète avec programmes réels
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
          {t(lang, 'app.title')}
        </h1>
        <p className="text-xl md:text-2xl text-emerald-600 font-semibold italic mb-3">
          « {t(lang, 'app.tagline')} »
        </p>
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
          {t(lang, 'app.subtitle')}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {!user && (
            <>
              <Button size="lg" onClick={() => navigate('login')} className="bg-emerald-600 hover:bg-emerald-700">
                {t(lang, 'auth.login')}
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('register')}>
                {t(lang, 'auth.register')}
              </Button>
            </>
          )}
          <Button size="lg" variant="outline" onClick={() => navigate('placement_test')}>
            <TrendingUp className="h-4 w-4 mr-2" />
            {t(lang, 'home.start_test')}
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate('courses')}>
            <BookOpen className="h-4 w-4 mr-2" />
            {t(lang, 'home.explore')}
          </Button>
          {user && (
            <Button size="lg" variant="outline" onClick={() => navigate('ai_tutor')}>
              <Bot className="h-4 w-4 mr-2" />
              {t(lang, 'home.talk_ai')}
            </Button>
          )}
          <Button size="lg" variant="ghost" onClick={() => navigate('install')}>
            <Download className="h-4 w-4 mr-2" />
            Installer l'app
          </Button>
          <Button size="lg" variant="ghost" onClick={() => navigate('pricing')}>
            <Crown className="h-4 w-4 mr-2" />
            Tarifs
          </Button>
          <Button size="lg" variant="ghost" onClick={() => navigate('demo_access')}>
            <Sparkles className="h-4 w-4 mr-2" />
            Essayer la démo
          </Button>
        </div>
      </section>

      {/* STATS / FEATURES */}
      <section className="grid md:grid-cols-3 gap-6 py-12">
        <FeatureCard
          icon={<BookOpen className="h-8 w-8" />}
          title="Cours structurés"
          description="Du 1re AF à la NS4/Philosophie. Curriculum aligné sur les compétences. Cours en français, kreyòl, anglais."
          color="emerald"
        />
        <FeatureCard
          icon={<Bot className="h-8 w-8" />}
          title="Professeurs IA"
          description="Un professeur IA par matière. Pédagogue, patient, adapté à l'âge. Utilise des exemples haïtiens."
          color="blue"
        />
        <FeatureCard
          icon={<Award className="h-8 w-8" />}
          title="Examens blancs"
          description="Simulations d'examens officiels, examens trimestriels, corrections IA personnalisées."
          color="purple"
        />
        <FeatureCard
          icon={<Brain className="h-8 w-8" />}
          title="Académie de Philosophie"
          description="Apprendre à problématiser, argumenter, dissertation. Évaluation IA du raisonnement."
          color="rose"
        />
        <FeatureCard
          icon={<TrendingUp className="h-8 w-8" />}
          title="Apprentissage adaptatif"
          description="Test de positionnement, plan de révision personnalisé, progression par compétences."
          color="amber"
        />
        <FeatureCard
          icon={<Users className="h-8 w-8" />}
          title="Espaces dédiés"
          description="Élève, parent, enseignant, administrateur. Chacun a son tableau de bord."
          color="cyan"
        />
      </section>

      {/* DEMO ACCOUNTS */}
      {!user && (
        <section className="py-12">
          <Card className="bg-gradient-to-br from-emerald-50 to-blue-50 border-emerald-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                Comptes de démonstration
              </CardTitle>
              <CardDescription>Connectez-vous pour explorer les différents espaces</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                <DemoAccount role="Élève" email="eleve@demo.ht" />
                <DemoAccount role="Parent" email="parent@demo.ht" />
                <DemoAccount role="Enseignant" email="prof@demo.ht" />
                <DemoAccount role="Admin" email="admin@demo.ht" />
                <DemoAccount role="Super Admin" email="super@demo.ht" />
              </div>
              <p className="text-xs text-slate-500 mt-4">Mot de passe pour tous : <code className="bg-white px-2 py-0.5 rounded">demo123</code></p>
            </CardContent>
          </Card>
        </section>
      )}

      {/* SUBJECTS GRID */}
      <section className="py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Matières disponibles</h2>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
          {[
            { icon: '➗', name: 'Mathématiques', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
            { icon: '📖', name: 'Français', color: 'bg-blue-50 text-blue-700 border-blue-200' },
            { icon: '🇭🇹', name: 'Kreyòl', color: 'bg-amber-50 text-amber-700 border-amber-200' },
            { icon: '🏛️', name: 'Histoire', color: 'bg-red-50 text-red-700 border-red-200' },
            { icon: '🌍', name: 'Géographie', color: 'bg-violet-50 text-violet-700 border-violet-200' },
            { icon: '🔬', name: 'Sciences', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
            { icon: '💭', name: 'Philosophie', color: 'bg-purple-50 text-purple-700 border-purple-200' },
            { icon: '🧪', name: 'Chimie', color: 'bg-lime-50 text-lime-700 border-lime-200' },
            { icon: '💻', name: 'Informatique', color: 'bg-sky-50 text-sky-700 border-sky-200' },
            { icon: '🎨', name: 'Arts', color: 'bg-pink-50 text-pink-700 border-pink-200' },
          ].map((s, i) => (
            <button
              key={i}
              onClick={() => navigate('courses', { preselectSubject: s.name })}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition hover:scale-105 hover:shadow-md ${s.color}`}
            >
              <span className="text-3xl mb-1">{s.icon}</span>
              <span className="text-xs font-medium text-center">{s.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* LEVELS */}
      <section className="py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Niveaux scolaires</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {['1re AF', '2e AF', '3e AF', '4e AF', '5e AF', '6e AF', '7e AF', '8e AF', '9e AF', 'NS1', 'NS2', 'NS3', 'NS4', 'Philosophie'].map((lvl, i) => (
            <Badge key={i} variant="outline" className="px-3 py-1 text-sm">
              {lvl}
            </Badge>
          ))}
        </div>
        <p className="text-center text-sm text-slate-500 mt-4">
          Prototype actuel : <strong>1re AF Math</strong>, <strong>9e AF Math</strong>, <strong>NS4 Philosophie</strong>
        </p>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  return (
    <Card className="hover:shadow-md transition">
      <CardHeader>
        <div className={`mb-2 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-${color}-50 text-${color}-600`}>
          {icon}
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
      </CardContent>
    </Card>
  )
}

function DemoAccount({ role, email }: { role: string; email: string }) {
  const fillLogin = () => {
    navigate('login', { prefillEmail: email })
  }
  return (
    <button onClick={fillLogin} className="flex items-center justify-between p-3 rounded-lg bg-white border hover:bg-emerald-50 transition text-left">
      <div>
        <p className="font-medium text-slate-800">{role}</p>
        <p className="text-xs text-slate-500">{email}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-slate-400" />
    </button>
  )
}

// =====================================================================
// AUTH PAGES
// =====================================================================
export function LoginPage() {
  const { lang, params } = useAppStore()
  const [email, setEmail] = useState(params.prefillEmail || '')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      useAppStore.getState().setUser(res.user)
      toast.success(`Bienvenue, ${res.user.firstName} !`)
      const role = res.user.role
      const targetView = role === 'PARENT' ? 'parent_dashboard' :
                         role === 'TEACHER' ? 'teacher_dashboard' :
                         role === 'ADMIN' || role === 'SUPER_ADMIN' ? 'admin_dashboard' :
                         'student_dashboard'
      navigate(targetView)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
            <GraduationCap className="h-7 w-7 text-emerald-700" />
          </div>
          <CardTitle>{t(lang, 'auth.login')}</CardTitle>
          <CardDescription>{t(lang, 'app.title')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{t(lang, 'auth.email')}</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="eleve@demo.ht" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t(lang, 'auth.password')}</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="demo123" />
            </div>
            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
              {loading ? 'Connexion...' : t(lang, 'auth.login')}
            </Button>
          </form>
          <div className="text-center text-sm text-slate-500 mt-4">
            Pas de compte ?{' '}
            <button onClick={() => navigate('register')} className="text-emerald-600 hover:underline">
              {t(lang, 'auth.register')}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function RegisterPage() {
  const { lang } = useAppStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [role, setRole] = useState('STUDENT')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, firstName, lastName, role }),
      })
      useAppStore.getState().setUser(res.user)
      toast.success('Compte créé avec succès !')
      const r = res.user.role
      const targetView = r === 'PARENT' ? 'parent_dashboard' :
                         r === 'TEACHER' ? 'teacher_dashboard' :
                         r === 'ADMIN' || r === 'SUPER_ADMIN' ? 'admin_dashboard' :
                         'student_dashboard'
      navigate(targetView)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <Card>
        <CardHeader className="text-center">
          <CardTitle>{t(lang, 'auth.register')}</CardTitle>
          <CardDescription>Créez votre compte gratuit</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="firstName">{t(lang, 'auth.firstName')}</Label>
                <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">{t(lang, 'auth.lastName')}</Label>
                <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t(lang, 'auth.email')}</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t(lang, 'auth.password')}</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
            </div>
            <div className="space-y-2">
              <Label>{t(lang, 'auth.role')}</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="STUDENT">{t(lang, 'auth.role.student')}</SelectItem>
                  <SelectItem value="PARENT">{t(lang, 'auth.role.parent')}</SelectItem>
                  <SelectItem value="TEACHER">{t(lang, 'auth.role.teacher')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
              {loading ? 'Création...' : t(lang, 'auth.register')}
            </Button>
          </form>
          <div className="text-center text-sm text-slate-500 mt-4">
            Déjà inscrit ?{' '}
            <button onClick={() => navigate('login')} className="text-emerald-600 hover:underline">
              {t(lang, 'auth.login')}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
