'use client'

// =====================================================================
// VUES ÉLÈVE / COURS / AI TUTOR / EXAMENS / PHILOSOPHIE
// =====================================================================

import { useState, useEffect, useRef } from 'react'
import { useAppStore, navigate, t } from '@/lib/store'
import { apiFetch } from './views'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import ReactMarkdown from 'react-markdown'
import {
  BookOpen, Brain, Bot, Send, Lightbulb, FileText, Trophy, TrendingUp,
  Clock, CheckCircle2, XCircle, AlertCircle, Award, Target, RotateCw,
  Play, ChevronRight, PenLine, MessageSquare, Sparkles, BarChart3,
  Home, Calendar, GraduationCap, Loader2, ShieldAlert,
} from 'lucide-react'
import { toast } from 'sonner'

// =====================================================================
// STUDENT DASHBOARD
// =====================================================================
export function StudentDashboard() {
  const { user, lang } = useAppStore()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/dashboard').then((data) => {
      setStats(data.stats)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="container py-8 text-center text-slate-500">Chargement...</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t(lang, 'student.welcome')}, {user?.firstName} 👋
        </h1>
        <p className="text-slate-500 mt-1">{t(lang, 'student.today')} — {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={<BookOpen className="h-5 w-5" />} label="Leçons commencées" value={stats.totalLessons} color="emerald" />
          <StatCard icon={<CheckCircle2 className="h-5 w-5" />} label="Leçons terminées" value={stats.completedLessons} color="blue" />
          <StatCard icon={<FileText className="h-5 w-5" />} label="Examens passés" value={stats.examCount} color="purple" />
          <StatCard icon={<TrendingUp className="h-5 w-5" />} label="Moyenne examens" value={`${stats.examAvg}%`} color="amber" />
        </div>
      )}

      {/* Quick actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <ActionCard
          icon={<BookOpen className="h-6 w-6" />}
          title={t(lang, 'nav.courses')}
          description="Continuer mes leçons"
          color="emerald"
          onClick={() => navigate('courses')}
        />
        <ActionCard
          icon={<Bot className="h-6 w-6" />}
          title={t(lang, 'student.my_ai')}
          description="Demander de l'aide"
          color="blue"
          onClick={() => navigate('ai_tutor')}
        />
        <ActionCard
          icon={<FileText className="h-6 w-6" />}
          title={t(lang, 'student.exam_prep')}
          description="S'entraîner aux examens"
          color="purple"
          onClick={() => navigate('exam_list')}
        />
      </div>

      {/* Today's plan */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-emerald-600" />
            Mon plan d'apprentissage
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <PlanItem icon="📚" title="Mathématiques — 1re AF" subtitle="Leçon 6 : L'addition jusqu'à 5" progress={75} />
            <PlanItem icon="🤖" title="Session avec Prof. Marc Mathieu" subtitle="Poser une question sur les additions" />
            <PlanItem icon="📝" title="Examen blanc — Trimestre 1" subtitle="Prêt à passer l'examen" />
          </div>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-emerald-600" />
            Ma progression globale
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ProgressItem label="Mathématiques" value={75} color="emerald" />
            <ProgressItem label="Français" value={45} color="blue" />
            <ProgressItem label="Kreyòl" value={30} color="amber" />
            <ProgressItem label="Sciences" value={20} color="cyan" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: any; color: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className={`text-${color}-600`}>{icon}</span>
        </div>
        <div className="text-2xl font-bold text-slate-900 dark:text-slate-50">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </CardContent>
    </Card>
  )
}

function ActionCard({ icon, title, description, color, onClick }: any) {
  return (
    <Card className="hover:shadow-md transition cursor-pointer" onClick={onClick}>
      <CardContent className="p-4 flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-${color}-50 text-${color}-600`}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900 dark:text-slate-50">{title}</h3>
          <p className="text-xs text-slate-500">{description}</p>
        </div>
        <ChevronRight className="h-4 w-4 text-slate-400" />
      </CardContent>
    </Card>
  )
}

function PlanItem({ icon, title, subtitle, progress }: any) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-lg border hover:bg-slate-50 transition">
      <span className="text-2xl">{icon}</span>
      <div className="flex-1">
        <p className="font-medium text-sm text-slate-900 dark:text-slate-50">{title}</p>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
      {progress !== undefined && (
        <div className="w-32">
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-slate-500 mt-1 text-right">{progress}%</p>
        </div>
      )}
      <Button size="sm" variant="outline" onClick={() => navigate('courses')}>Continuer</Button>
    </div>
  )
}

function ProgressItem({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <span className="text-slate-500">{value}%</span>
      </div>
      <Progress value={value} className={`h-2`} />
    </div>
  )
}

// =====================================================================
// COURSES BROWSER
// =====================================================================
export function CoursesView() {
  const { params } = useAppStore()
  const [curriculums, setCurriculums] = useState<any[]>([])
  const [selectedLevel, setSelectedLevel] = useState('1AF')
  const [selectedSubject, setSelectedSubject] = useState('MATH')
  const [loading, setLoading] = useState(true)
  const [selectedLesson, setSelectedLesson] = useState<any>(null)

  useEffect(() => {
    let active = true
    apiFetch(`/api/curriculum?level=${selectedLevel}&subject=${selectedSubject}`)
      .then((data) => {
        if (active) {
          setCurriculums(data.curriculums || [])
          setLoading(false)
        }
      })
      .catch(() => active && setLoading(false))
    return () => { active = false }
  }, [selectedLevel, selectedSubject])

  function openLesson(lesson: any) {
    navigate('lesson_view', { lesson })
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">📚 Explorer les cours</h1>
        <p className="text-slate-500">Choisissez votre niveau et votre matière pour accéder aux leçons.</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Niveau scolaire</Label>
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1AF">1re AF</SelectItem>
                  <SelectItem value="2AF">2e AF</SelectItem>
                  <SelectItem value="3AF">3e AF</SelectItem>
                  <SelectItem value="4AF">4e AF</SelectItem>
                  <SelectItem value="5AF">5e AF</SelectItem>
                  <SelectItem value="6AF">6e AF</SelectItem>
                  <SelectItem value="7AF">7e AF</SelectItem>
                  <SelectItem value="8AF">8e AF</SelectItem>
                  <SelectItem value="9AF">9e AF</SelectItem>
                  <SelectItem value="NS1">NS1</SelectItem>
                  <SelectItem value="NS2">NS2</SelectItem>
                  <SelectItem value="NS3">NS3</SelectItem>
                  <SelectItem value="NS4">NS4 (Philosophie)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Matière</Label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="MATH">➗ Mathématiques</SelectItem>
                  <SelectItem value="FR">📖 Français</SelectItem>
                  <SelectItem value="KRE">🇭🇹 Kreyòl</SelectItem>
                  <SelectItem value="HIST">🏛️ Histoire</SelectItem>
                  <SelectItem value="GEO">🌍 Géographie</SelectItem>
                  <SelectItem value="SCI">🔬 Sciences</SelectItem>
                  <SelectItem value="PHILO">💭 Philosophie (NS4)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Curriculum */}
      {loading ? (
        <div className="text-center py-8 text-slate-500">Chargement...</div>
      ) : curriculums.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 dark:text-slate-50 mb-1">Curriculum en préparation</h3>
            <p className="text-sm text-slate-500">
              Le contenu pour {selectedLevel} / {selectedSubject} sera bientôt disponible.
              <br />
              <strong>Disponible actuellement :</strong> 1re AF Mathématiques, 9e AF Mathématiques.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {curriculums.map((c) => (
            <div key={c.id}>
              <div className="mb-3">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {c.subject.name} — {c.level.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {c.isOfficial ? 'Curriculum officiel' : 'Curriculum pédagogique complémentaire'}
                  {!c.isOfficial && ' — non officiel MENFP'}
                </p>
              </div>
              <Accordion type="multiple" className="space-y-2">
                {c.units.map((u: any) => (
                  <AccordionItem key={u.id} value={u.id} className="border rounded-lg px-4">
                    <AccordionTrigger className="hover:no-underline">
                      <div className="text-left">
                        <p className="font-semibold text-slate-900 dark:text-slate-50">{u.title}</p>
                        {u.titleKreyol && <p className="text-xs text-slate-500">{u.titleKreyol}</p>}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2 pt-2">
                        {u.chapters.map((ch: any) => (
                          <div key={ch.id} className="border-l-2 border-emerald-200 pl-3">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{ch.title}</p>
                            <div className="space-y-1">
                              {ch.lessons.map((l: any) => (
                                <button
                                  key={l.id}
                                  onClick={() => openLesson(l)}
                                  className="w-full text-left p-2 rounded-md hover:bg-emerald-50 transition flex items-center justify-between text-sm"
                                >
                                  <span className="flex items-center gap-2">
                                    <Play className="h-3 w-3 text-emerald-600" />
                                    {l.title}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs">{l.estimatedMinutes} min</Badge>
                                    <Badge variant="outline" className="text-xs capitalize">{l.difficulty.replace('_', ' ')}</Badge>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// =====================================================================
// LESSON VIEW
// =====================================================================
export function LessonView() {
  const { params } = useAppStore()
  const lesson = params.lesson
  const [showAiTutor, setShowAiTutor] = useState(false)

  if (!lesson) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <AlertCircle className="h-12 w-12 mx-auto mb-3 text-amber-500" />
        <p>Aucune leçon sélectionnée.</p>
        <Button onClick={() => navigate('courses')} className="mt-4">Retour aux cours</Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button variant="ghost" size="sm" onClick={() => navigate('courses')} className="mb-4">
        ← Retour aux cours
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="capitalize">{lesson.difficulty?.replace('_', ' ')}</Badge>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="h-3 w-3" /> {lesson.estimatedMinutes} min
            </span>
          </div>
          <CardTitle className="text-2xl">{lesson.title}</CardTitle>
          {lesson.titleKreyol && <CardDescription>{lesson.titleKreyol}</CardDescription>}
        </CardHeader>
        <CardContent>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <ReactMarkdown>{lesson.content || ''}</ReactMarkdown>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-4">
          <Button variant="outline" onClick={() => navigate('courses')}>← Précédent</Button>
          <Button onClick={() => navigate('ai_tutor', { lessonTitle: lesson.title })}>
            <Bot className="h-4 w-4 mr-2" /> Demander au Professeur IA
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700">Suivant →</Button>
        </CardFooter>
      </Card>

      <div className="mt-4 text-center">
        <Button variant="outline" onClick={() => navigate('exam_list')}>
          <FileText className="h-4 w-4 mr-2" /> Passer un examen sur ce sujet
        </Button>
      </div>
    </div>
  )
}

// =====================================================================
// AI TUTOR CHAT
// =====================================================================
export function AITutorView() {
  const { params, user } = useAppStore()
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    {
      role: 'assistant',
      content: `Bonjour ${user?.firstName || ''} ! 👋 Je suis ton professeur IA. Je suis là pour t'aider à comprendre, pas pour faire le travail à ta place. Dis-moi sur quoi tu travailles aujourd'hui !`,
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState('MATH')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  async function send() {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input }
    setMessages((m) => [...m, userMsg])
    const userInput = input
    setInput('')
    setLoading(true)

    try {
      const res = await apiFetch('/api/ai/tutor', {
        method: 'POST',
        body: JSON.stringify({
          teacherCode: selectedTeacher,
          messages: [...messages.filter(m => m.role !== 'system'), userMsg],
          context: {
            lessonTitle: params.lessonTitle,
            mode: 'tutor',
            lang: 'fr',
          },
        }),
      })
      setMessages((m) => [...m, { role: 'assistant', content: res.reply }])
    } catch (e: any) {
      toast.error(e.message)
      setMessages((m) => [...m, { role: 'assistant', content: "Désolé, je n'ai pas pu répondre. Réessaie dans un instant." }])
    } finally {
      setLoading(false)
    }
  }

  const teachers = [
    { code: 'MATH', name: 'Prof. Marc Mathieu', icon: '➗', color: 'emerald' },
    { code: 'FR', name: 'Prof. Claire Fontaine', icon: '📖', color: 'blue' },
    { code: 'KRE', name: 'Prof. Kétia Kreyòl', icon: '🇭🇹', color: 'amber' },
    { code: 'HIST', name: 'Prof. Henri Historien', icon: '🏛️', color: 'red' },
    { code: 'GEO', name: 'Prof. Gisèle Géografo', icon: '🌍', color: 'violet' },
    { code: 'SCI', name: 'Prof. Samuel Science', icon: '🔬', color: 'cyan' },
    { code: 'PHILO', name: 'Prof. Philippe Philosophe', icon: '💭', color: 'purple' },
  ]

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="mb-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Bot className="h-6 w-6 text-emerald-600" />
          Mon Professeur IA
        </h1>
        <p className="text-sm text-slate-500">Choisissez votre matière et posez vos questions.</p>
      </div>

      {/* Teacher selection */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {teachers.map((tch) => (
          <button
            key={tch.code}
            onClick={() => setSelectedTeacher(tch.code)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition whitespace-nowrap ${
              selectedTeacher === tch.code
                ? `bg-${tch.color}-50 border-${tch.color}-400 text-${tch.color}-700`
                : 'border-slate-200 hover:bg-slate-50 text-slate-600'
            }`}
          >
            <span className="text-lg">{tch.icon}</span>
            <span className="text-sm font-medium">{tch.name}</span>
          </button>
        ))}
      </div>

      {/* Chat */}
      <Card className="flex flex-col h-[60vh]">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                <Bot className="h-5 w-5 text-emerald-700" />
              </div>
              <div>
                <p className="font-semibold">{teachers.find(t => t.code === selectedTeacher)?.name}</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> En ligne
                </p>
              </div>
            </div>
            <Badge variant="outline" className="text-emerald-700 border-emerald-300">
              <Lightbulb className="h-3 w-3 mr-1" /> Mode Apprentissage
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
          <div ref={scrollRef} className="h-full overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    m.role === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-sm'
                  }`}
                >
                  <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                    {m.content}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl px-4 py-3 rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" />
                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="border-t p-3">
          <div className="flex w-full gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
              placeholder="Posez votre question..."
              disabled={loading}
            />
            <Button onClick={send} disabled={loading || !input.trim()} className="bg-emerald-600 hover:bg-emerald-700">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>

      <p className="text-xs text-slate-400 mt-3 text-center">
        💡 Le professeur IA guide sans donner toujours la réponse. Sois patient, pose des questions si tu ne comprends pas.
      </p>
    </div>
  )
}

// =====================================================================
// EXAM LIST
// =====================================================================
export function ExamListView() {
  const [exams, setExams] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filterLevel, setFilterLevel] = useState('1AF')

  useEffect(() => {
    let active = true
    apiFetch(`/api/exam/list?level=${filterLevel}`).then((data) => {
      if (active) {
        setExams(data.exams || [])
        setLoading(false)
      }
    }).catch(() => active && setLoading(false))
    return () => { active = false }
  }, [filterLevel])

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">📝 Examens et simulations</h1>
        <p className="text-slate-500">Examens blancs, simulations d'examens officiels et tests par chapitre.</p>
      </div>

      <div className="mb-4 flex gap-2 flex-wrap">
        {['1AF', '9AF'].map((lvl) => (
          <Button
            key={lvl}
            variant={filterLevel === lvl ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterLevel(lvl)}
            className={filterLevel === lvl ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
          >
            {lvl === '1AF' ? '1re AF' : '9e AF'} Math
          </Button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-8">Chargement...</div>
      ) : exams.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <p>Aucun examen disponible pour ce niveau.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {exams.map((exam) => (
            <Card key={exam.id} className="hover:shadow-md transition">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{exam.title}</CardTitle>
                    <CardDescription>{exam.description}</CardDescription>
                  </div>
                  <ExamTypeBadge type={exam.examType} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="text-center">
                    <Clock className="h-4 w-4 mx-auto text-slate-400 mb-1" />
                    <p className="font-semibold">{exam.durationMin} min</p>
                    <p className="text-xs text-slate-500">Durée</p>
                  </div>
                  <div className="text-center">
                    <Target className="h-4 w-4 mx-auto text-slate-400 mb-1" />
                    <p className="font-semibold">{exam.totalPoints} pts</p>
                    <p className="text-xs text-slate-500">Points</p>
                  </div>
                  <div className="text-center">
                    <CheckCircle2 className="h-4 w-4 mx-auto text-slate-400 mb-1" />
                    <p className="font-semibold">{exam.passingScore}%</p>
                    <p className="text-xs text-slate-500">Réussite</p>
                  </div>
                </div>
                <div className="text-xs text-slate-500 mt-3 flex items-center gap-1">
                  <FileText className="h-3 w-3" /> {exam._count?.questions || 0} questions
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                  onClick={() => navigate('exam_view', { examId: exam.id, exam })}
                >
                  <Play className="h-4 w-4 mr-2" /> Commencer
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => navigate('proctored_exam', { examId: exam.id })}
                  title="Examen surveillé : webcam, anti-triche, plein écran"
                >
                  <ShieldAlert className="h-4 w-4 mr-2" /> Mode Surveillé
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Card className="mt-6 bg-amber-50 border-amber-200">
        <CardContent className="p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-800">
            <strong>Important :</strong> Les simulations d'examens officiels sont alignées sur les compétences et la structure publiquement connues.
            Elles ne prétendent <em>pas</em> prédire les questions réelles de l'examen officiel.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ExamTypeBadge({ type }: { type: string }) {
  const config: Record<string, { label: string; variant: any }> = {
    SIMULATION_OFFICIEL: { label: 'Simulation Officiel', variant: 'default' },
    TRIMESTRIEL: { label: 'Trimestriel', variant: 'secondary' },
    CHAPITRE: { label: 'Chapitre', variant: 'outline' },
    DISSERTATION: { label: 'Dissertation', variant: 'outline' },
  }
  const c = config[type] || { label: type, variant: 'outline' }
  return <Badge variant={c.variant} className={type === 'SIMULATION_OFFICIEL' ? 'bg-purple-100 text-purple-700 border-purple-300' : ''}>{c.label}</Badge>
}

// =====================================================================
// EXAM VIEW (taking exam)
// =====================================================================
export function ExamView() {
  const { params } = useAppStore()
  const [examData, setExamData] = useState<any>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [currentIdx, setCurrentIdx] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [timeLeft, setTimeLeft] = useState<number>(0)
  const [result, setResult] = useState<any>(null)

  useEffect(() => {
    if (!params.examId) {
      navigate('exam_list')
      return
    }
    apiFetch(`/api/exam/start?examId=${params.examId}`)
      .then((data) => {
        setExamData(data)
        setTimeLeft(data.durationMin * 60)
        setLoading(false)
      })
      .catch((e) => {
        toast.error(e.message)
        navigate('exam_list')
      })
  }, [params.examId])

  useEffect(() => {
    if (!examData || result) return
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer)
          submitExam()
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [examData, result])

  async function submitExam() {
    if (!examData) return
    setSubmitting(true)
    try {
      const formatted = Object.entries(answers).map(([eqId, ans]) => ({
        examQuestionId: eqId,
        answer: ans,
      }))
      const res = await apiFetch('/api/exam/submit', {
        method: 'POST',
        body: JSON.stringify({
          attemptId: examData.attemptId,
          answers: formatted,
        }),
      })
      setResult(res)
      toast.success(`Examen soumis ! Score: ${res.percentage}%`)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="container py-8 text-center">Chargement de l'examen...</div>

  if (result) {
    return <ExamResultView result={result} examTitle={examData?.exam?.title} onBack={() => navigate('exam_list')} />
  }

  const questions = examData?.questions || []
  const currentQ = questions[currentIdx]
  const progress = ((currentIdx + 1) / questions.length) * 100
  const answeredCount = Object.keys(answers).length

  return (
    <div className="container mx-auto px-4 py-6 max-w-3xl">
      {/* Header with timer */}
      <Card className="mb-4 sticky top-16 z-30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="font-semibold">{examData.exam.title}</h2>
              <p className="text-xs text-slate-500">Question {currentIdx + 1} sur {questions.length} • {answeredCount} répondues</p>
            </div>
            <div className={`text-xl font-mono font-bold ${timeLeft < 60 ? 'text-red-600' : 'text-slate-700'}`}>
              <Clock className="inline h-4 w-4 mr-1" />
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Mode Strict warning */}
      {examData.mode === 'STRICT' && (
        <Card className="mb-4 bg-red-50 border-red-200">
          <CardContent className="p-3 flex items-center gap-2 text-sm text-red-800">
            <AlertCircle className="h-4 w-4" />
            <strong>Mode Examen Strict :</strong> Aucune aide disponible. Les réponses seront verrouillées après soumission.
          </CardContent>
        </Card>
      )}

      {/* Question */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline">Question {currentQ.order}</Badge>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="capitalize">{currentQ.difficulty.replace('_', ' ')}</Badge>
              <Badge variant="outline">{currentQ.points} pts</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-medium mb-4">{currentQ.prompt}</p>
          {currentQ.options && (
            <div className="space-y-2">
              {currentQ.options.map((opt: string, i: number) => {
                const letter = opt.charAt(0)
                const isSelected = answers[currentQ.examQuestionId] === letter
                return (
                  <button
                    key={i}
                    onClick={() => setAnswers((a) => ({ ...a, [currentQ.examQuestionId]: letter }))}
                    className={`w-full text-left p-3 rounded-lg border-2 transition flex items-center gap-3 ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs font-bold ${
                      isSelected ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300'
                    }`}>
                      {letter}
                    </span>
                    <span className="text-sm">{opt.substring(3)}</span>
                  </button>
                )
              })}
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t pt-4 flex justify-between">
          <Button
            variant="outline"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => i - 1)}
          >
            ← Précédent
          </Button>
          {currentIdx < questions.length - 1 ? (
            <Button onClick={() => setCurrentIdx((i) => i + 1)} className="bg-emerald-600 hover:bg-emerald-700">
              Suivant →
            </Button>
          ) : (
            <Button onClick={submitExam} disabled={submitting} className="bg-emerald-600 hover:bg-emerald-700">
              {submitting ? 'Correction...' : 'Soumettre l\'examen'}
            </Button>
          )}
        </CardFooter>
      </Card>

      {/* Question palette */}
      <div className="mt-4">
        <p className="text-xs text-slate-500 mb-2">Navigation rapide :</p>
        <div className="flex flex-wrap gap-1">
          {questions.map((q: any, i: number) => (
            <button
              key={q.id}
              onClick={() => setCurrentIdx(i)}
              className={`h-8 w-8 rounded text-xs font-medium border ${
                answers[q.examQuestionId]
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                  : 'bg-white border-slate-200 text-slate-500'
              } ${i === currentIdx ? 'ring-2 ring-emerald-400' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ExamResultView({ result, examTitle, onBack }: any) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Card className="mb-6">
        <CardHeader className="text-center">
          <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full ${
            result.passed ? 'bg-emerald-100' : 'bg-red-100'
          }`}>
            {result.passed ? (
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            ) : (
              <AlertCircle className="h-8 w-8 text-red-600" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {result.passed ? 'Examen réussi ! 🎉' : 'Peut mieux faire 💪'}
          </CardTitle>
          <CardDescription>{examTitle}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-6">
            <div className="text-5xl font-bold text-slate-900 dark:text-slate-50">
              {result.percentage}%
            </div>
            <p className="text-lg text-slate-600 mt-1">
              {result.score} / {result.maxScore} points
            </p>
          </div>
          <Progress value={result.percentage} className="h-3" />
        </CardContent>
      </Card>

      {/* AI Analysis */}
      {result.aiAnalysis && (
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="h-5 w-5" /> Forces
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-sm">
                {result.aiAnalysis.strengths?.map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-700">
                <AlertCircle className="h-5 w-5" /> À améliorer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-sm">
                {result.aiAnalysis.weaknesses?.map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">!</span>
                    {s}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {result.aiAnalysis?.revisionPlan?.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-600" /> Plan de révision personnalisé
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {result.aiAnalysis.revisionPlan.map((item: any, i: number) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.topic}</p>
                  </div>
                  <Badge variant="outline">{item.duration}</Badge>
                </div>
              ))}
            </div>
            {result.aiAnalysis.recommendation && (
              <p className="text-sm text-slate-600 mt-4 italic">💡 {result.aiAnalysis.recommendation}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Detailed answers */}
      <Card>
        <CardHeader>
          <CardTitle>Correction détaillée</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <div className="space-y-3">
              {result.detailedResults.map((r: any, i: number) => (
                <div key={i} className={`p-3 rounded-lg border ${
                  r.isCorrect ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'
                }`}>
                  <div className="flex items-start gap-2">
                    {r.isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{r.prompt}</p>
                      <p className="text-xs mt-1">
                        Votre réponse : <span className={r.isCorrect ? 'text-emerald-700 font-medium' : 'text-red-700 line-through'}>{r.studentAnswer}</span>
                        {!r.isCorrect && (
                          <>
                            {' '}→ Bonne réponse : <span className="text-emerald-700 font-medium">{r.correctAnswer}</span>
                          </>
                        )}
                      </p>
                      {r.explanation && (
                        <p className="text-xs text-slate-600 mt-1 italic">💡 {r.explanation}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <div className="mt-6 flex gap-3 justify-center">
        <Button variant="outline" onClick={onBack}>← Retour aux examens</Button>
        <Button onClick={() => navigate('ai_tutor')} className="bg-emerald-600 hover:bg-emerald-700">
          <Bot className="h-4 w-4 mr-2" /> Demander de l'aide au professeur IA
        </Button>
      </div>
    </div>
  )
}

// =====================================================================
// PHILOSOPHY ACADEMY
// =====================================================================
export function PhilosophyAcademyView() {
  const [subjects, setSubjects] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<string>('')
  const [studentText, setStudentText] = useState('')
  const [evaluation, setEvaluation] = useState<any>(null)
  const [evaluating, setEvaluating] = useState(false)

  async function generateSubjects(theme?: string) {
    setLoading(true)
    try {
      const res = await apiFetch('/api/ai/evaluate-dissertation', {
        method: 'POST',
        body: JSON.stringify({ action: 'generate_subjects', theme, count: 3 }),
      })
      setSubjects(res.subjects || [])
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function evaluate() {
    if (!selectedSubject || !studentText.trim()) {
      toast.error('Choisissez un sujet et rédigez votre dissertation')
      return
    }
    setEvaluating(true)
    setEvaluation(null)
    try {
      const res = await apiFetch('/api/ai/evaluate-dissertation', {
        method: 'POST',
        body: JSON.stringify({
          action: 'evaluate',
          subject: selectedSubject,
          studentText,
        }),
      })
      setEvaluation(res)
      toast.success(`Évaluation terminée : ${res.score}/100`)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setEvaluating(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1 text-xs font-medium text-purple-800 mb-4">
          <Sparkles className="h-3 w-3" /> NS4 — Philosophie
        </div>
        <h1 className="text-4xl font-bold mb-2 flex items-center justify-center gap-2">
          <Brain className="h-9 w-9 text-purple-600" />
          Académie de Philosophie
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Apprendre à problématiser, argumenter, construire une dissertation philosophique.
          L'IA évalue votre raisonnement, pas votre mémorisation.
        </p>
      </div>

      {/* Sujets suggérés manuels */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>📝 Sujets de dissertation (exemples pédagogiques)</CardTitle>
          <CardDescription>
            Ces sujets sont des exemples d'entraînement, <strong>pas des prédictions</strong> de l'examen officiel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-3 mb-4">
            {[
              'La liberté consiste-t-elle à faire ce que l\'on veut ?',
              'La science nous permet-elle de tout connaître ?',
              'Peut-on être juste sans être libre ?',
              'La vérité dépend-elle de l\'opinion ?',
              'Le travail nous libère-t-il ?',
              'La conscience est-elle une malédiction ?',
            ].map((s, i) => (
              <button
                key={i}
                onClick={() => setSelectedSubject(s)}
                className={`p-3 rounded-lg border-2 text-left text-sm transition ${
                  selectedSubject === s
                    ? 'border-purple-500 bg-purple-50 text-purple-900'
                    : 'border-slate-200 hover:border-purple-200 hover:bg-purple-50/30'
                }`}
              >
                <span className="text-purple-600 mr-2">«</span>{s}<span className="text-purple-600 ml-1">»</span>
              </button>
            ))}
          </div>
          <Button onClick={() => generateSubjects()} variant="outline" disabled={loading}>
            <Sparkles className="h-4 w-4 mr-2" /> Générer 3 nouveaux sujets avec l'IA
          </Button>

          {subjects.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-xs text-slate-500 mb-2">Sujets générés par l'IA :</p>
              {subjects.map((s, i) => (
                <div key={i} className="p-3 rounded-lg bg-purple-50/50 border border-purple-200">
                  <button onClick={() => setSelectedSubject(s.subject)} className="text-left w-full">
                    <p className="font-medium text-purple-900">« {s.subject} »</p>
                    <p className="text-xs text-purple-700 mt-1">Thème : {s.theme}</p>
                    <p className="text-xs text-slate-600 mt-1">Problématique : {s.problematic}</p>
                    {s.plan && <p className="text-xs text-slate-500 mt-1 italic">Plan : {s.plan}</p>}
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Rédaction */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PenLine className="h-5 w-5 text-purple-600" />
            Rédiger ma dissertation
          </CardTitle>
          {selectedSubject && (
            <CardDescription className="text-purple-700 font-medium">
              Sujet : « {selectedSubject} »
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <Textarea
            value={studentText}
            onChange={(e) => setStudentText(e.target.value)}
            placeholder="Rédigez votre dissertation ici. Structure recommandée : Introduction (amorce, définition, problématique, plan) → Développement (thèse, antithèse, synthèse avec exemples et références) → Conclusion (bilan, ouverture)."
            className="min-h-[400px] font-serif"
          />
          <p className="text-xs text-slate-500 mt-2">{studentText.length} caractères • ~{Math.round(studentText.split(/\s+/).filter(Boolean).length)} mots</p>
        </CardContent>
        <CardFooter>
          <Button onClick={evaluate} disabled={evaluating || !studentText.trim()} className="w-full bg-purple-600 hover:bg-purple-700">
            {evaluating ? (
              <>
                <Sparkles className="h-4 w-4 mr-2 animate-spin" /> Évaluation en cours...
              </>
            ) : (
              <>
                <Award className="h-4 w-4 mr-2" /> Évaluer ma dissertation
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Résultat */}
      {evaluation && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Évaluation de votre dissertation
            </CardTitle>
            <CardDescription>Note globale</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className={`text-6xl font-bold ${
                evaluation.score >= 14 ? 'text-emerald-600' :
                evaluation.score >= 10 ? 'text-amber-500' : 'text-red-500'
              }`}>
                {evaluation.score}<span className="text-2xl text-slate-400">/20</span>
              </div>
              <p className="text-sm text-slate-500 mt-1">
                {evaluation.score >= 14 ? 'Excellent travail !' :
                 evaluation.score >= 10 ? 'Travail acceptable, à améliorer.' :
                 'Insuffisant, retravaillez la méthode.'}
              </p>
            </div>

            {/* Grille par critère */}
            <div className="space-y-3 mb-6">
              <CriteriaBar label="Problématisation" value={evaluation.problematicScore} />
              <CriteriaBar label="Plan" value={evaluation.planScore} />
              <CriteriaBar label="Argumentation" value={evaluation.argumentationScore} />
              <CriteriaBar label="Exemples/Références" value={evaluation.examplesScore} />
              <CriteriaBar label="Conclusion" value={evaluation.conclusionScore} />
              <CriteriaBar label="Style" value={evaluation.styleScore} />
              {evaluation.comprehensionScore && (
                <CriteriaBar label="Compréhension philosophique" value={evaluation.comprehensionScore} />
              )}
            </div>

            {evaluation.feedback && (
              <div className="p-4 rounded-lg bg-purple-50 border border-purple-200 mb-4">
                <p className="text-sm text-purple-900">{evaluation.feedback}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="font-semibold text-emerald-700 mb-2 text-sm">✓ Points forts</p>
                <ul className="space-y-1 text-sm">
                  {evaluation.strengths?.map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-red-700 mb-2 text-sm">→ À améliorer</p>
                <ul className="space-y-1 text-sm">
                  {evaluation.improvements?.map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Methodology card */}
      <Card className="mt-6 bg-slate-50">
        <CardHeader>
          <CardTitle className="text-lg">📚 Méthode de la dissertation philosophique</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible>
            <AccordionItem value="intro">
              <AccordionTrigger>1. Introduction</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Amorce : citation, fait, question</li>
                  <li>Définition des termes du sujet</li>
                  <li>Problématisation : quelle tension le sujet soulève-t-il ?</li>
                  <li>Annonce du plan</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="dev">
              <AccordionTrigger>2. Développement</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Plan dialectique : Thèse → Antithèse → Synthèse</li>
                  <li>Chaque partie = un argument + un exemple + une référence philosophique</li>
                  <li>Références : Platon, Aristote, Descartes, Kant, Hegel, Sartre...</li>
                  <li>Philosophes haïtiens : Anténor Firmin, Jean Price-Mars</li>
                  <li>Transitions entre parties</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="concl">
              <AccordionTrigger>3. Conclusion</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Bilan : répondre à la question posée</li>
                  <li>Ouverture : soulever une nouvelle question liée</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}

function CriteriaBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <span className="text-slate-600">{value}/20</span>
      </div>
      <Progress value={(value / 20) * 100} className="h-2" />
    </div>
  )
}

// =====================================================================
// PLACEMENT TEST (with real questions)
// =====================================================================
export function PlacementTestView() {
  const [currentSubject, setCurrentSubject] = useState('MATH')
  const [phase, setPhase] = useState<'intro' | 'testing' | 'results'>('intro')
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const tests: Record<string, { code: string; chapter: string; name: string }[]> = {
    MATH: [
      { code: '9AF', chapter: 'Fractions', name: 'Fractions' },
      { code: '9AF', chapter: 'Géométrie', name: 'Géométrie (Pythagore, aires)' },
      { code: '9AF', chapter: 'Équations', name: 'Équations du 1er degré' },
      { code: '9AF', chapter: 'Statistiques', name: 'Statistiques' },
    ],
    FR: [
      { code: '9AF', chapter: 'Grammaire', name: 'Grammaire' },
      { code: '9AF', chapter: 'Conjugaison', name: 'Conjugaison' },
      { code: '9AF', chapter: 'Orthographe', name: 'Orthographe' },
    ],
    HIST: [
      { code: '9AF', chapter: 'Révolution haïtienne', name: 'Révolution haïtienne (1791-1804)' },
      { code: '9AF', chapter: 'Histoire moderne', name: 'Histoire XIXe-XXe siècle' },
    ],
  }

  async function startTest(chapter: string, levelCode: string) {
    setLoading(true)
    setPhase('testing')
    setCurrentQuestionIdx(0)
    setAnswers({})
    setResult(null)
    
    // Fetch questions from existing bank for this chapter
    try {
      // For now we use existing exam list — a real impl would search by chapter
      // Use the 9AF Math or HIST simulation exam as a sample
      const examCode = currentSubject === 'MATH' ? 'EXAM-MATH-9AF-SIMULATION' :
                       currentSubject === 'HIST' ? 'EXAM-HIST-9AF-SIMULATION' : null
      
      if (!examCode) {
        toast.error('Test de positionnement pas encore disponible pour cette matière. Essayez Mathématiques ou Histoire.')
        setPhase('intro')
        setLoading(false)
        return
      }

      // Find exam by code
      const examList = await apiFetch(`/api/exam/list?level=9AF`)
      const exam = examList.exams?.find((e: any) => e.code === examCode)
      if (!exam) {
        toast.error('Examen introuvable')
        setPhase('intro')
        setLoading(false)
        return
      }

      // Start the exam attempt
      const data = await apiFetch(`/api/exam/start?examId=${exam.id}`)
      setResult({ examData: data, chapterName: chapter })
      setLoading(false)
    } catch (e: any) {
      toast.error(e.message)
      setPhase('intro')
      setLoading(false)
    }
  }

  // Render the placement test as a mini exam
  if (phase === 'testing' && result?.examData) {
    const ed = result.examData
    const questions = ed.questions || []
    const currentQ = questions[currentQuestionIdx]
    const answeredCount = Object.keys(answers).length

    return (
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="font-semibold">Test de positionnement — {currentSubject}</h2>
                <p className="text-xs text-slate-500">Question {currentQuestionIdx + 1} sur {questions.length}</p>
              </div>
              <Badge variant="outline" className="bg-emerald-100 text-emerald-700 border-emerald-300">
                {answeredCount} répondues
              </Badge>
            </div>
            <Progress value={((currentQuestionIdx + 1) / questions.length) * 100} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Badge variant="outline">Question {currentQ?.order}</Badge>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium mb-4">{currentQ?.prompt}</p>
            {currentQ?.options && (
              <div className="space-y-2">
                {currentQ.options.map((opt: string, i: number) => {
                  const letter = opt.charAt(0)
                  const isSelected = answers[currentQ.examQuestionId] === letter
                  return (
                    <button
                      key={i}
                      onClick={() => setAnswers((a) => ({ ...a, [currentQ.examQuestionId]: letter }))}
                      className={`w-full text-left p-3 rounded-lg border-2 transition flex items-center gap-3 ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs font-bold ${
                        isSelected ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300'
                      }`}>{letter}</span>
                      <span className="text-sm">{opt.substring(3)}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </CardContent>
          <CardFooter className="border-t pt-4 flex justify-between">
            <Button variant="outline" disabled={currentQuestionIdx === 0} onClick={() => setCurrentQuestionIdx((i) => i - 1)}>
              ← Précédent
            </Button>
            {currentQuestionIdx < questions.length - 1 ? (
              <Button onClick={() => setCurrentQuestionIdx((i) => i + 1)} className="bg-emerald-600 hover:bg-emerald-700">
                Suivant →
              </Button>
            ) : (
              <Button onClick={async () => {
                try {
                  const formatted = Object.entries(answers).map(([eqId, ans]) => ({ examQuestionId: eqId, answer: ans }))
                  const res = await apiFetch('/api/exam/submit', {
                    method: 'POST',
                    body: JSON.stringify({ attemptId: ed.attemptId, answers: formatted }),
                  })
                  setResult({ ...result, examResult: res })
                  setPhase('results')
                  toast.success('Test terminé !')
                } catch (e: any) {
                  toast.error(e.message)
                }
              }} className="bg-emerald-600 hover:bg-emerald-700">
                Terminer le test
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    )
  }

  if (phase === 'results' && result?.examResult) {
    const r = result.examResult
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="mb-6">
          <CardHeader className="text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <TrendingUp className="h-8 w-8 text-emerald-600" />
            </div>
            <CardTitle className="text-2xl">Diagnostic de positionnement</CardTitle>
            <CardDescription>{result.chapterName}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-emerald-700">{r.percentage}%</div>
              <p className="text-lg text-slate-600 mt-1">{r.score}/{r.maxScore} points</p>
            </div>
            <Progress value={r.percentage} className="h-3" />
          </CardContent>
        </Card>

        {r.aiAnalysis && (
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-emerald-700 text-lg flex items-center gap-2"><CheckCircle2 className="h-5 w-5" /> Forces</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-sm">
                  {r.aiAnalysis.strengths?.map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-2"><span className="text-emerald-500 mt-1">✓</span>{s}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-red-700 text-lg flex items-center gap-2"><AlertCircle className="h-5 w-5" /> À renforcer</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-sm">
                  {r.aiAnalysis.weaknesses?.map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-2"><span className="text-red-500 mt-1">!</span>{s}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {r.aiAnalysis?.revisionPlan?.length > 0 && (
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-emerald-600" /> Plan de révision personnalisé</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {r.aiAnalysis.revisionPlan.map((item: any, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">{i + 1}</span>
                    <div className="flex-1"><p className="text-sm font-medium">{item.topic}</p></div>
                    <Badge variant="outline">{item.duration}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => { setPhase('intro'); setResult(null) }}>Nouveau test</Button>
          <Button onClick={() => navigate('courses')} className="bg-emerald-600 hover:bg-emerald-700">
            <BookOpen className="h-4 w-4 mr-2" /> Commencer les cours
          </Button>
        </div>
      </div>
    )
  }

  // Intro
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
          <Target className="h-8 w-8 text-emerald-600" />
          Test de positionnement
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Évaluez vos compétences par matière. Le système créera un plan de révision personnalisé.
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>1. Choisissez votre matière</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {[
              { code: 'MATH', name: 'Mathématiques', icon: '➗', color: 'emerald' },
              { code: 'FR', name: 'Français', icon: '📖', color: 'blue' },
              { code: 'HIST', name: 'Histoire', icon: '🏛️', color: 'red' },
            ].map((s) => (
              <button
                key={s.code}
                onClick={() => setCurrentSubject(s.code)}
                className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 ${
                  currentSubject === s.code ? `border-emerald-500 bg-emerald-50` : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="text-3xl">{s.icon}</span>
                <span className="font-medium text-sm">{s.name}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Compétences à évaluer</CardTitle>
          <CardDescription>Cliquez sur « Démarrer » pour commencer le test.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tests[currentSubject]?.map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-xs text-slate-500">Niveau évalué : {t.code}</p>
                </div>
                <Button size="sm" onClick={() => startTest(t.chapter, t.code)} disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Play className="h-3 w-3 mr-1" /> Démarrer</>}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6 bg-emerald-50 border-emerald-200">
        <CardContent className="p-4 flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-emerald-900">
            <p className="font-semibold mb-1">💡 Comment fonctionne le test ?</p>
            <p>Vous répondez à des questions issues de la banque pédagogique. À la fin, vous recevez un diagnostic précis par compétence, avec un plan de révision ciblé.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// =====================================================================
// PROFILE / GENERIC PAGES
// =====================================================================
export function ProfileView() {
  const { user } = useAppStore()
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>👤 Mon profil</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <Label>Nom complet</Label>
              <p className="text-lg font-medium">{user?.firstName} {user?.lastName}</p>
            </div>
            <div>
              <Label>Email</Label>
              <p>{user?.email}</p>
            </div>
            <div>
              <Label>Rôle</Label>
              <Badge>{user?.role}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
