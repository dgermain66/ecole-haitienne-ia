'use client'

// =====================================================================
// VUES PARENT / ENSEIGNANT / ADMIN / GÉNÉRATION / BULLETIN / PLACEMENT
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
import {
  BookOpen, Brain, Bot, FileText, Trophy, TrendingUp, Clock, CheckCircle2,
  XCircle, AlertCircle, Award, Target, RotateCw, Play, ChevronRight, PenLine,
  Sparkles, BarChart3, Home, Calendar, Users, Library, ShieldCheck, MessageSquare,
  GraduationCap, FilePlus, Check, X, RefreshCw, Settings,
} from 'lucide-react'
import { toast } from 'sonner'

// =====================================================================
// PARENT DASHBOARD
// =====================================================================
export function ParentDashboard() {
  const { lang } = useAppStore()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedChildIdx, setSelectedChildIdx] = useState(0)

  useEffect(() => {
    apiFetch('/api/parent').then((d) => {
      setData(d)
      setLoading(false)
    }).catch((e) => {
      toast.error(e.message)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="container py-8 text-center">Chargement...</div>

  if (!data?.children || data.children.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Card>
          <CardContent className="p-8 text-center">
            <Users className="h-12 w-12 text-slate-400 mx-auto mb-3" />
            <h2 className="font-semibold text-lg mb-2">Aucun enfant lié</h2>
            <p className="text-sm text-slate-500 mb-4">
              Votre compte parent n'a pas encore d'enfant associé. Contactez l'administration de l'école
              pour lier vos enfants à votre compte.
            </p>
            <Button variant="outline" onClick={() => navigate('student_dashboard')}>Retour</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const child = data.children[selectedChildIdx]

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Users className="h-7 w-7 text-emerald-600" />
          Espace Parent
        </h1>
        <p className="text-slate-500">Suivez la progression de vos enfants.</p>
      </div>

      {/* Child selector */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {data.children.map((c: any, i: number) => (
          <button
            key={c.id}
            onClick={() => setSelectedChildIdx(i)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition whitespace-nowrap ${
              i === selectedChildIdx
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
              {c.user.firstName.charAt(0)}{c.user.lastName.charAt(0)}
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">{c.user.firstName} {c.user.lastName}</p>
              <p className="text-xs text-slate-500">{c.level?.name}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatBox icon={<BookOpen className="h-5 w-5" />} label="Leçons commencées" value={child.stats.totalLessons} color="emerald" />
        <StatBox icon={<CheckCircle2 className="h-5 w-5" />} label="Leçons terminées" value={child.stats.completedLessons} color="blue" />
        <StatBox icon={<FileText className="h-5 w-5" />} label="Examens passés" value={child.stats.examCount} color="purple" />
        <StatBox icon={<TrendingUp className="h-5 w-5" />} label="Moyenne examens" value={`${child.stats.examAvg}%`} color="amber" />
      </div>

      {/* Progress global */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-emerald-600" />
            Progression globale de {child.user.firstName}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={child.stats.avgProgress} className="h-3 mb-2" />
          <p className="text-sm text-slate-500">{child.stats.avgProgress}% de progression moyenne</p>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent exams */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-emerald-600" />
              Derniers examens
            </CardTitle>
          </CardHeader>
          <CardContent>
            {child.examAttempts.length === 0 ? (
              <p className="text-sm text-slate-500">Aucun examen passé.</p>
            ) : (
              <div className="space-y-2">
                {child.examAttempts.slice(0, 5).map((a: any) => (
                  <div key={a.id} className="flex items-center justify-between p-2 rounded border">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{a.exam.title}</p>
                      <p className="text-xs text-slate-500">{new Date(a.startedAt).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <Badge variant={a.passed ? 'default' : 'destructive'}>
                      {a.percentage}%
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Absences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="h-5 w-5 text-emerald-600" />
              Présence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-2xl font-bold text-emerald-600">{child.stats.absences}</p>
                <p className="text-xs text-slate-500">Absences</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-500">{child.attendance.filter((a: any) => a.status === 'late').length}</p>
                <p className="text-xs text-slate-500">Retards</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{child.attendance.filter((a: any) => a.status === 'present').length}</p>
                <p className="text-xs text-slate-500">Présences</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bulletin */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Award className="h-5 w-5 text-emerald-600" />
              Bulletins disponibles
            </CardTitle>
          </CardHeader>
          <CardContent>
            {child.bulletins.length === 0 ? (
              <div className="text-center py-6">
                <FileText className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500 mb-3">Aucun bulletin disponible pour le moment.</p>
                <Button onClick={() => navigate('bulletin', { studentId: child.id })} variant="outline">
                  <FilePlus className="h-4 w-4 mr-2" /> Générer un bulletin
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {child.bulletins.map((b: any) => (
                  <div key={b.id} className="flex items-center justify-between p-3 rounded border">
                    <div>
                      <p className="font-medium text-sm">{b.periodLabel} - {b.schoolYear}</p>
                      <p className="text-xs text-slate-500 capitalize">{b.periodType}</p>
                    </div>
                    <Button size="sm" onClick={() => navigate('bulletin', { studentId: child.id, bulletin: b })}>
                      <FileText className="h-4 w-4 mr-1" /> Voir
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatBox({ icon, label, value, color }: any) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className={`text-${color}-600 mb-1`}>{icon}</div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </CardContent>
    </Card>
  )
}

// =====================================================================
// TEACHER DASHBOARD
// =====================================================================
export function TeacherDashboard() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/teacher').then((d) => {
      setData(d)
      setLoading(false)
    }).catch((e) => {
      toast.error(e.message)
      setLoading(false)
    })
  }, [])

  const [validating, setValidating] = useState<string | null>(null)

  async function validateQuestion(qId: string, action: 'validate' | 'reject') {
    setValidating(qId)
    try {
      await apiFetch('/api/questions', {
        method: 'PATCH',
        body: JSON.stringify({ questionId: qId, action }),
      })
      toast.success(action === 'validate' ? 'Question validée ✓' : 'Question rejetée')
      // Refresh
      const d = await apiFetch('/api/teacher')
      setData(d)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setValidating(null)
    }
  }

  if (loading) return <div className="container py-8 text-center">Chargement...</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <GraduationCap className="h-7 w-7 text-emerald-600" />
          Espace Enseignant
        </h1>
        <p className="text-slate-500">Validez les questions IA, suivez vos élèves, créez des contenus.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatBox icon={<FileText className="h-5 w-5" />} label="À valider" value={data?.pendingQuestions?.length || 0} color="amber" />
        <StatBox icon={<CheckCircle2 className="h-5 w-5" />} label="Validées par moi" value={data?.validatedCount || 0} color="emerald" />
        <StatBox icon={<BookOpen className="h-5 w-5" />} label="Mes leçons" value={data?.authoredLessons?.length || 0} color="blue" />
        <StatBox icon={<Users className="h-5 w-5" />} label="Examens passés" value={data?.examAttempts?.length || 0} color="purple" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending questions to validate */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-amber-500" />
              Questions IA à valider
            </CardTitle>
            <CardDescription>Validez ou rejetez les questions générées par l'IA</CardDescription>
          </CardHeader>
          <CardContent>
            {data?.pendingQuestions?.length === 0 ? (
              <p className="text-sm text-slate-500">Aucune question en attente 🎉</p>
            ) : (
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {data?.pendingQuestions?.map((q: any) => (
                    <div key={q.id} className="p-3 rounded border bg-amber-50/30">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs">{q.code}</Badge>
                        <Badge variant="outline" className="text-xs capitalize">{q.difficulty}</Badge>
                      </div>
                      <p className="text-sm font-medium mb-2">{q.prompt}</p>
                      {q.options && (
                        <div className="text-xs text-slate-600 space-y-0.5 mb-2">
                          {JSON.parse(q.options).map((o: string, i: number) => (
                            <div key={i} className={o.charAt(0) === q.correctAnswer ? 'text-emerald-700 font-medium' : ''}>
                              {o} {o.charAt(0) === q.correctAnswer && '✓'}
                            </div>
                          ))}
                        </div>
                      )}
                      {q.explanation && (
                        <p className="text-xs text-slate-500 italic mb-2">💡 {q.explanation}</p>
                      )}
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => validateQuestion(q.id, 'validate')}
                          disabled={validating === q.id}
                          className="text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                        >
                          <Check className="h-3 w-3 mr-1" /> Valider
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => validateQuestion(q.id, 'reject')}
                          disabled={validating === q.id}
                          className="text-red-700 border-red-300 hover:bg-red-50"
                        >
                          <X className="h-3 w-3 mr-1" /> Rejeter
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>

        {/* Recent exam attempts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <BarChart3 className="h-5 w-5 text-emerald-600" />
              Examens récents de mes élèves
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data?.examAttempts?.length === 0 ? (
              <p className="text-sm text-slate-500">Aucun examen récent.</p>
            ) : (
              <ScrollArea className="h-[400px]">
                <div className="space-y-2">
                  {data?.examAttempts?.map((a: any) => (
                    <div key={a.id} className="p-3 rounded border">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium">{a.student.user.firstName} {a.student.user.lastName}</p>
                        <Badge variant={a.passed ? 'default' : 'destructive'}>{a.percentage}%</Badge>
                      </div>
                      <p className="text-xs text-slate-500">{a.exam.title}</p>
                      <p className="text-xs text-slate-400">{new Date(a.startedAt).toLocaleDateString('fr-FR')}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>

        {/* Generate questions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Générer des questions par IA
            </CardTitle>
            <CardDescription>L'IA génère des questions qui devront être validées avant publication</CardDescription>
          </CardHeader>
          <CardContent>
            <GenerateQuestionsForm />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function GenerateQuestionsForm() {
  const [subject, setSubject] = useState('MATH')
  const [level, setLevel] = useState('1AF')
  const [chapter, setChapter] = useState('')
  const [difficulty, setDifficulty] = useState('facile')
  const [count, setCount] = useState(5)
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState<any[]>([])

  async function generate() {
    if (!chapter.trim()) {
      toast.error('Spécifiez un chapitre')
      return
    }
    setGenerating(true)
    setGenerated([])
    try {
      const res = await apiFetch('/api/generate-questions', {
        method: 'POST',
        body: JSON.stringify({ subject, level, chapter, difficulty, count, type: 'QCM', lang: 'fr' }),
      })
      setGenerated(res.questions || [])
      toast.success(res.message)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <Label className="text-xs">Matière</Label>
          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="MATH">Mathématiques</SelectItem>
              <SelectItem value="FR">Français</SelectItem>
              <SelectItem value="KRE">Kreyòl</SelectItem>
              <SelectItem value="HIST">Histoire</SelectItem>
              <SelectItem value="GEO">Géographie</SelectItem>
              <SelectItem value="SCI">Sciences</SelectItem>
              <SelectItem value="PHILO">Philosophie</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs">Niveau</Label>
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1AF">1re AF</SelectItem>
              <SelectItem value="9AF">9e AF</SelectItem>
              <SelectItem value="NS4">NS4 (Philo)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs">Difficulté</Label>
          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="tres_facile">Très facile</SelectItem>
              <SelectItem value="facile">Facile</SelectItem>
              <SelectItem value="moyen">Moyen</SelectItem>
              <SelectItem value="difficile">Difficile</SelectItem>
              <SelectItem value="tres_difficile">Très difficile</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs">Nombre</Label>
          <Input type="number" min={1} max={20} value={count} onChange={(e) => setCount(parseInt(e.target.value) || 1)} className="h-9" />
        </div>
      </div>
      <div>
        <Label className="text-xs">Chapitre / Sujet</Label>
        <Input value={chapter} onChange={(e) => setChapter(e.target.value)} placeholder="Ex: Fractions, Additions, Verbes..." />
      </div>
      <Button onClick={generate} disabled={generating} className="bg-purple-600 hover:bg-purple-700">
        {generating ? (
          <>
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Génération en cours...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 mr-2" /> Générer {count} questions
          </>
        )}
      </Button>
      {generated.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium text-emerald-700">{generated.length} questions générées (statut: en attente de validation)</p>
          <ScrollArea className="h-[300px]">
            <div className="space-y-2">
              {generated.map((q: any) => (
                <div key={q.id} className="p-3 rounded border bg-slate-50">
                  <div className="flex items-center justify-between mb-1">
                    <Badge variant="outline" className="text-xs">{q.code}</Badge>
                    <Badge variant="outline" className="text-xs bg-amber-50">À valider</Badge>
                  </div>
                  <p className="text-sm">{q.prompt}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  )
}

// =====================================================================
// ADMIN DASHBOARD
// =====================================================================
export function AdminDashboard() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/admin').then((d) => {
      setData(d)
      setLoading(false)
    }).catch((e) => {
      toast.error(e.message)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="container py-8 text-center">Chargement...</div>

  const s = data?.stats

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <ShieldCheck className="h-7 w-7 text-emerald-600" />
          Espace Administration
        </h1>
        <p className="text-slate-500">Vue d'ensemble de la plateforme</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        <StatBox icon={<Users className="h-5 w-5" />} label="Utilisateurs" value={s?.users || 0} color="emerald" />
        <StatBox icon={<GraduationCap className="h-5 w-5" />} label="Élèves" value={s?.students || 0} color="blue" />
        <StatBox icon={<BookOpen className="h-5 w-5" />} label="Enseignants" value={s?.teachers || 0} color="purple" />
        <StatBox icon={<FileText className="h-5 w-5" />} label="Questions" value={s?.questions || 0} color="amber" />
        <StatBox icon={<Award className="h-5 w-5" />} label="Examens" value={s?.exams || 0} color="rose" />
        <StatBox icon={<FilePlus className="h-5 w-5" />} label="À valider" value={s?.pendingQuestions || 0} color="red" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent users */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Users className="h-5 w-5 text-emerald-600" />
              Utilisateurs récents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px]">
              <div className="space-y-2">
                {data?.recentUsers?.map((u: any) => (
                  <div key={u.id} className="flex items-center justify-between p-2 rounded border">
                    <div>
                      <p className="text-sm font-medium">{u.firstName} {u.lastName}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">{u.role}</Badge>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Recent exams */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-emerald-600" />
              Examens récents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px]">
              <div className="space-y-2">
                {data?.recentExams?.map((a: any) => (
                  <div key={a.id} className="p-2 rounded border">
                    <div className="flex justify-between mb-1">
                      <p className="text-sm font-medium">{a.student.user.firstName} {a.student.user.lastName}</p>
                      <Badge variant={a.passed ? 'default' : 'destructive'} className="text-xs">{a.percentage}%</Badge>
                    </div>
                    <p className="text-xs text-slate-500">{a.exam.title}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Levels list */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Library className="h-5 w-5 text-emerald-600" />
              Niveaux scolaires gérés
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
              {data?.levels?.map((lvl: any) => (
                <div key={lvl.id} className="p-3 rounded border text-center">
                  <p className="font-bold text-sm">{lvl.code}</p>
                  <p className="text-xs text-slate-500">{lvl.name}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// =====================================================================
// PLACEMENT TEST VIEW (full adaptive test)
// =====================================================================
export function PlacementTestFullView() {
  const { params } = useAppStore()
  const [testData, setTestData] = useState<any>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [currentIdx, setCurrentIdx] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [selectedLevel, setSelectedLevel] = useState(params.level || '9AF')
  const [selectedSubject, setSelectedSubject] = useState(params.subject || 'MATH')
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!started) return
    setLoading(true)
    apiFetch(`/api/placement-test?level=${selectedLevel}&subject=${selectedSubject}`).then((d) => {
      setTestData(d)
      setLoading(false)
    })
  }, [started, selectedLevel, selectedSubject])

  async function submit() {
    setSubmitting(true)
    const formatted = Object.entries(answers).map(([qId, ans]) => ({ questionId: qId, answer: ans }))
    try {
      const res = await apiFetch('/api/placement-test', {
        method: 'POST',
        body: JSON.stringify({
          levelCode: selectedLevel,
          subjectCode: selectedSubject,
          answers: formatted,
        }),
      })
      setResult(res)
      toast.success(`Test terminé : ${res.percentage}%`)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (!started) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-emerald-600" />
              Test de positionnement
            </CardTitle>
            <CardDescription>Choisissez le niveau et la matière à évaluer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Niveau</Label>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1AF">1re AF</SelectItem>
                    <SelectItem value="9AF">9e AF</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Matière</Label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MATH">Mathématiques</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button onClick={() => setStarted(true)} className="w-full bg-emerald-600 hover:bg-emerald-700">
              <Play className="h-4 w-4 mr-2" /> Démarrer le test (10 questions)
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (loading) return <div className="container py-8 text-center">Chargement du test...</div>

  if (result) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="mb-6">
          <CardHeader className="text-center">
            <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full ${
              result.percentage >= 60 ? 'bg-emerald-100' : 'bg-amber-100'
            }`}>
              <Trophy className={`h-8 w-8 ${result.percentage >= 60 ? 'text-emerald-600' : 'text-amber-600'}`} />
            </div>
            <CardTitle className="text-2xl">Résultat du test</CardTitle>
            <CardDescription>{testData.level.name} — {testData.subject.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-slate-900 dark:text-slate-50">
                {result.percentage}%
              </div>
              <p className="text-lg text-slate-600 mt-1">
                {result.totalCorrect} / {result.totalQuestions} bonnes réponses
              </p>
            </div>
            <Progress value={result.percentage} className="h-3 mb-4" />
            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <p className="text-sm text-emerald-900">💡 {result.recommendation}</p>
            </div>
          </CardContent>
        </Card>

        {/* Weak areas */}
        {result.weakAreas.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                Compétences à renforcer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {result.weakAreas.map((w: any, i: number) => (
                  <div key={i} className="p-3 rounded border bg-amber-50/30">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Compétence #{i + 1}</span>
                      <Badge variant="outline" className="text-amber-700">{Math.round(w.percentage)}%</Badge>
                    </div>
                    <Progress value={w.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-6 flex gap-3 justify-center">
          <Button variant="outline" onClick={() => { setStarted(false); setResult(null); setAnswers({}) }}>
            <RotateCw className="h-4 w-4 mr-2" /> Nouveau test
          </Button>
          <Button onClick={() => navigate('courses')} className="bg-emerald-600 hover:bg-emerald-700">
            <BookOpen className="h-4 w-4 mr-2" /> Réviser les cours
          </Button>
        </div>
      </div>
    )
  }

  const questions = testData?.questions || []
  const currentQ = questions[currentIdx]

  return (
    <div className="container mx-auto px-4 py-6 max-w-3xl">
      <Card className="mb-4 sticky top-16 z-30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="font-semibold">Test de positionnement — {testData.subject.name}</h2>
              <p className="text-xs text-slate-500">Question {currentIdx + 1} sur {questions.length} • {Object.keys(answers).length} répondues</p>
            </div>
          </div>
          <Progress value={((currentIdx + 1) / questions.length) * 100} className="h-2" />
        </CardContent>
      </Card>

      {currentQ && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="capitalize">{currentQ.difficulty.replace('_', ' ')}</Badge>
              <Badge variant="outline">{currentQ.points} pts</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium mb-4">{currentQ.prompt}</p>
            {currentQ.options && (
              <div className="space-y-2">
                {JSON.parse(currentQ.options).map((opt: string, i: number) => {
                  const letter = opt.charAt(0)
                  const isSelected = answers[currentQ.id] === letter
                  return (
                    <button
                      key={i}
                      onClick={() => setAnswers((a) => ({ ...a, [currentQ.id]: letter }))}
                      className={`w-full text-left p-3 rounded-lg border-2 transition flex items-center gap-3 ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 hover:bg-slate-50'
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
            <Button variant="outline" disabled={currentIdx === 0} onClick={() => setCurrentIdx(i => i - 1)}>
              ← Précédent
            </Button>
            {currentIdx < questions.length - 1 ? (
              <Button onClick={() => setCurrentIdx(i => i + 1)} className="bg-emerald-600 hover:bg-emerald-700">
                Suivant →
              </Button>
            ) : (
              <Button onClick={submit} disabled={submitting} className="bg-emerald-600 hover:bg-emerald-700">
                {submitting ? 'Calcul...' : 'Voir mon résultat'}
              </Button>
            )}
          </CardFooter>
        </Card>
      )}

      <div className="mt-4">
        <div className="flex flex-wrap gap-1">
          {questions.map((q: any, i: number) => (
            <button
              key={q.id}
              onClick={() => setCurrentIdx(i)}
              className={`h-8 w-8 rounded text-xs font-medium border ${
                answers[q.id]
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

// =====================================================================
// BULLETIN VIEW (display + print)
// =====================================================================
export function BulletinView() {
  const { params } = useAppStore()
  const [bulletin, setBulletin] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!params.studentId) {
      navigate('student_dashboard')
      return
    }
    const period = params.bulletin?.periodLabel || 'trimestre1'
    apiFetch(`/api/bulletin?studentId=${params.studentId}&period=${period}&year=2025-2026`)
      .then(setBulletin)
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false))
  }, [params.studentId])

  if (loading) return <div className="container py-8 text-center">Génération du bulletin...</div>

  if (!bulletin) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl text-center">
        <p>Aucun bulletin disponible.</p>
        <Button onClick={() => navigate('student_dashboard')} className="mt-4">Retour</Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-4 flex justify-between items-center">
        <Button variant="ghost" size="sm" onClick={() => navigate('student_dashboard')}>
          ← Retour
        </Button>
        <Button variant="outline" onClick={() => window.print()}>
          <FileText className="h-4 w-4 mr-2" /> Imprimer / PDF
        </Button>
      </div>

      <Card className="print:shadow-none">
        <CardHeader className="text-center border-b pb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="h-10 w-10 text-emerald-600" />
            <div>
              <h1 className="text-2xl font-bold text-emerald-700">{bulletin.student.school}</h1>
              <p className="text-xs text-slate-500">Année scolaire {bulletin.year}</p>
            </div>
          </div>
          <h2 className="text-xl font-semibold">Bulletin scolaire — {bulletin.period === 'trimestre1' ? '1er Trimestre' : bulletin.period}</h2>
        </CardHeader>

        <CardContent className="pt-6">
          {/* Student info */}
          <div className="grid grid-cols-2 gap-3 mb-6 p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="text-xs text-slate-500">Nom de l'élève</p>
              <p className="font-semibold">{bulletin.student.firstName} {bulletin.student.lastName}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Matricule</p>
              <p className="font-semibold">{bulletin.student.matricule}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Niveau</p>
              <p className="font-semibold">{bulletin.student.level}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Classe</p>
              <p className="font-semibold">{bulletin.student.class}</p>
            </div>
          </div>

          {/* Grades table */}
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-emerald-50">
                <th className="border p-2 text-left">Matière</th>
                <th className="border p-2 text-center">Moyenne /20</th>
                <th className="border p-2 text-center">Appréciation</th>
              </tr>
            </thead>
            <tbody>
              {bulletin.subjects.map((s: any, i: number) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="border p-2 font-medium">{s.subject}</td>
                  <td className="border p-2 text-center font-semibold">{s.average}</td>
                  <td className="border p-2 text-center">{s.appreciation}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-emerald-100 font-bold">
                <td className="border p-2">Moyenne générale</td>
                <td className="border p-2 text-center text-lg">{bulletin.globalAverage}</td>
                <td className="border p-2 text-center">{bulletin.appreciation}</td>
              </tr>
            </tfoot>
          </table>

          <Separator className="my-6" />

          {/* Absences */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-3 border rounded">
              <p className="text-xs text-slate-500">Absences</p>
              <p className="text-2xl font-bold text-red-600">{bulletin.absences}</p>
            </div>
            <div className="p-3 border rounded">
              <p className="text-xs text-slate-500">Période</p>
              <p className="font-semibold capitalize">{bulletin.period}</p>
            </div>
          </div>

          {/* Recommendation */}
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
            <p className="text-sm text-emerald-900">
              <strong>Recommandation :</strong> {bulletin.recommendation}
            </p>
          </div>

          {/* Signature */}
          <div className="mt-8 grid grid-cols-2 gap-8 text-center text-xs text-slate-500">
            <div>
              <p>Signature du Directeur</p>
              <div className="h-16 border-b mt-8" />
            </div>
            <div>
              <p>Cachet de l'école</p>
              <div className="h-16 border mt-4 rounded" />
            </div>
          </div>

          <p className="text-xs text-slate-400 text-center mt-6">
            Bulletin généré le {new Date(bulletin.generatedAt).toLocaleDateString('fr-FR')}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
