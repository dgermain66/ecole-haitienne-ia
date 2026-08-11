'use client'

// =====================================================================
// VUES PARENT / ENSEIGNANT / ADMIN / BULLETIN / INSTALLATION
// =====================================================================

import { useState, useEffect } from 'react'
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
  BookOpen, Brain, Bot, Send, Lightbulb, FileText, Trophy, TrendingUp,
  Clock, CheckCircle2, XCircle, AlertCircle, Award, Target, RotateCw,
  Play, ChevronRight, PenLine, MessageSquare, Sparkles, BarChart3,
  Home, Calendar, GraduationCap, Users, Shield, Database, Download,
  Plus, Loader2, Eye, EyeOff, RefreshCw, LayoutDashboard, Settings,
  Smartphone, Monitor, Cloud, WifiOff, BookMarked,
} from 'lucide-react'
import { toast } from 'sonner'

// =====================================================================
// PARENT DASHBOARD
// =====================================================================
export function ParentDashboard() {
  const { user } = useAppStore()
  const [children, setChildren] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedChild, setSelectedChild] = useState<string | null>(null)

  useEffect(() => {
    apiFetch('/api/parent/children').then((data) => {
      setChildren(data.children || [])
      if (data.children?.length > 0) setSelectedChild(data.children[0].id)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="container py-8 text-center text-slate-500">Chargement...</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
          Espace Parent — {user?.firstName} 👨‍👩‍👧
        </h1>
        <p className="text-slate-500 mt-1">Suivez la progression de vos enfants.</p>
      </div>

      {children.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 mx-auto mb-3 text-amber-500" />
            <h3 className="font-semibold mb-1">Aucun enfant lié à votre compte</h3>
            <p className="text-sm text-slate-500">
              Contactez l'administration de l'école pour lier vos enfants à votre compte parent.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Children selector */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {children.map((c) => (
              <Card
                key={c.id}
                className={`cursor-pointer transition ${selectedChild === c.id ? 'border-emerald-500 ring-2 ring-emerald-200' : 'hover:shadow-md'}`}
                onClick={() => setSelectedChild(c.id)}
              >
                <CardContent className="p-4 text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold">
                    {c.firstName[0]}
                  </div>
                  <p className="font-semibold text-sm">{c.firstName} {c.lastName}</p>
                  <p className="text-xs text-slate-500">{c.level}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected child details */}
          {selectedChild && (() => {
            const child = children.find((c) => c.id === selectedChild)
            if (!child) return null
            return (
              <div className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  <StatCard icon={<BookOpen className="h-4 w-4" />} label="Leçons" value={`${child.completedLessons}/${child.totalLessons}`} />
                  <StatCard icon={<FileText className="h-4 w-4" />} label="Examens" value={child.examCount} />
                  <StatCard icon={<TrendingUp className="h-4 w-4" />} label="Moyenne" value={`${child.examAvg}%`} />
                  <StatCard icon={<Calendar className="h-4 w-4" />} label="Absences" value={child.absences} />
                  <StatCard icon={<Trophy className="h-4 w-4" />} label="Appréciation" value={child.examAvg >= 50 ? 'Bien' : 'À améliorer'} />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Recent exams */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <FileText className="h-5 w-5 text-emerald-600" />
                        Examens récents
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {child.recentExams?.length === 0 ? (
                        <p className="text-sm text-slate-500 text-center py-4">Aucun examen passé.</p>
                      ) : (
                        <div className="space-y-2">
                          {child.recentExams?.map((exam: any) => (
                            <div key={exam.id} className="flex items-center justify-between p-2 rounded border">
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{exam.title}</p>
                                <p className="text-xs text-slate-500">{exam.subject} • {new Date(exam.startedAt).toLocaleDateString('fr-FR')}</p>
                              </div>
                              <Badge variant={exam.passed ? 'default' : 'destructive'} className={exam.passed ? 'bg-emerald-100 text-emerald-700 border-emerald-300' : ''}>
                                {exam.percentage}%
                              </Badge>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Recent grades */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Award className="h-5 w-5 text-emerald-600" />
                        Notes récentes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {child.recentGrades?.length === 0 ? (
                        <p className="text-sm text-slate-500 text-center py-4">Aucune note disponible.</p>
                      ) : (
                        <div className="space-y-2">
                          {child.recentGrades?.map((grade: any) => (
                            <div key={grade.id} className="flex items-center justify-between p-2 rounded border">
                              <div>
                                <p className="text-sm font-medium">{grade.subject}</p>
                                <p className="text-xs text-slate-500">{grade.period}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">{grade.score}/{grade.maxScore}</p>
                                {grade.appreciation && <p className="text-xs text-slate-500">{grade.appreciation}</p>}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <Button variant="outline" onClick={() => navigate('bulletin', { studentId: child.id })}>
                        <FileText className="h-4 w-4 mr-2" /> Bulletin
                      </Button>
                      <Button variant="outline" onClick={() => navigate('ai_tutor')}>
                        <Bot className="h-4 w-4 mr-2" /> Professeur IA
                      </Button>
                      <Button variant="outline" onClick={() => navigate('courses')}>
                        <BookOpen className="h-4 w-4 mr-2" /> Cours
                      </Button>
                      <Button variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" /> Message école
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })()}
        </>
      )}
    </div>
  )
}

function StatCard({ icon, label, value }: any) {
  return (
    <Card>
      <CardContent className="p-3">
        <div className="flex items-center gap-2 mb-1 text-emerald-600">{icon}</div>
        <div className="text-lg font-bold text-slate-900 dark:text-slate-50">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </CardContent>
    </Card>
  )
}

// =====================================================================
// TEACHER DASHBOARD
// =====================================================================
export function TeacherDashboard() {
  const { user } = useAppStore()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/teacher/classes').then((data) => {
      setData(data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="container py-8 text-center text-slate-500">Chargement...</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
          Espace Enseignant — {user?.firstName} 👨‍🏫
        </h1>
        <p className="text-slate-500 mt-1">Gérez vos classes, créez des examens, validez les questions IA.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard icon={<Users className="h-4 w-4" />} label="Classes" value={data?.assignments?.length || 0} />
        <StatCard icon={<BookMarked className="h-4 w-4" />} label="Matières" value={data?.teacher?.subjectIds?.length || 0} />
        <StatCard icon={<FileText className="h-4 w-4" />} label="Élèves évalués" value={data?.recentAttempts?.length || 0} />
        <StatCard icon={<CheckCircle2 className="h-4 w-4" />} label="Questions validées" value={data?.validatedQuestions || 0} />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="students">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="students">Résultats élèves</TabsTrigger>
          <TabsTrigger value="validate">Valider questions IA</TabsTrigger>
          <TabsTrigger value="actions">Actions</TabsTrigger>
        </TabsList>

        {/* Students tab */}
        <TabsContent value="students" className="space-y-3 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Examens récents de vos élèves</CardTitle>
            </CardHeader>
            <CardContent>
              {!data?.recentAttempts?.length ? (
                <p className="text-sm text-slate-500 text-center py-4">Aucun examen récent.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left">
                        <th className="py-2 px-2">Élève</th>
                        <th className="py-2 px-2">Examen</th>
                        <th className="py-2 px-2">Date</th>
                        <th className="py-2 px-2 text-center">Score</th>
                        <th className="py-2 px-2 text-center">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recentAttempts.map((a: any) => (
                        <tr key={a.id} className="border-b hover:bg-slate-50">
                          <td className="py-2 px-2 font-medium">{a.student}</td>
                          <td className="py-2 px-2">{a.exam}</td>
                          <td className="py-2 px-2 text-xs">{new Date(a.startedAt).toLocaleDateString('fr-FR')}</td>
                          <td className="py-2 px-2 text-center font-semibold">{a.percentage != null ? `${a.percentage}%` : '—'}</td>
                          <td className="py-2 px-2 text-center">
                            {a.status === 'GRADED' ? (
                              <Badge variant={a.passed ? 'default' : 'destructive'} className={a.passed ? 'bg-emerald-100 text-emerald-700 border-emerald-300' : ''}>
                                {a.passed ? 'Réussi' : 'Échec'}
                              </Badge>
                            ) : (
                              <Badge variant="outline">{a.status}</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Validate questions tab */}
        <TabsContent value="validate" className="mt-4">
          <ValidateQuestionsTab />
        </TabsContent>

        {/* Actions tab */}
        <TabsContent value="actions" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Outils pédagogiques</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                <Button variant="outline" className="justify-start" onClick={() => navigate('courses')}>
                  <BookOpen className="h-4 w-4 mr-2" /> Explorer le curriculum
                </Button>
                <Button variant="outline" className="justify-start" onClick={() => navigate('exam_list')}>
                  <FileText className="h-4 w-4 mr-2" /> Voir les examens
                </Button>
                <Button variant="outline" className="justify-start" onClick={() => navigate('ai_tutor')}>
                  <Bot className="h-4 w-4 mr-2" /> Discuter avec un Prof IA
                </Button>
                <Button variant="outline" className="justify-start" onClick={() => navigate('philosophy_academy')}>
                  <Brain className="h-4 w-4 mr-2" /> Académie de Philosophie
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ValidateQuestionsTab() {
  const [questions, setQuestions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('PENDING_REVIEW')

  function load() {
    setLoading(true)
    apiFetch(`/api/admin/questions?status=${filter}`).then((data) => {
      setQuestions(data.questions || [])
      setLoading(false)
    })
  }

  useEffect(() => {
    load()
  }, [filter])

  async function action(questionId: string, action: 'validate' | 'reject') {
    try {
      await apiFetch('/api/admin/questions', {
        method: 'PATCH',
        body: JSON.stringify({ questionId, action }),
      })
      toast.success(action === 'validate' ? 'Question validée ✓' : 'Question rejetée')
      load()
    } catch (e: any) {
      toast.error(e.message)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Questions en attente de validation</CardTitle>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[200px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="PENDING_REVIEW">En attente</SelectItem>
              <SelectItem value="VALIDATED">Validées</SelectItem>
              <SelectItem value="REJECTED">Rejetées</SelectItem>
              <SelectItem value="DRAFT">Brouillons</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-4 text-slate-500"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></div>
        ) : questions.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-4">Aucune question à afficher.</p>
        ) : (
          <ScrollArea className="h-[500px]">
            <div className="space-y-3 pr-3">
              {questions.map((q) => (
                <div key={q.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <Badge variant="outline" className="text-xs">{q.subject?.name} • {q.level?.name}</Badge>
                      <span className="text-xs text-slate-500 ml-2">{q.code}</span>
                    </div>
                    <Badge variant="outline" className="capitalize">{q.difficulty}</Badge>
                  </div>
                  <p className="text-sm font-medium mb-2">{q.prompt}</p>
                  {q.options && (
                    <div className="text-xs space-y-1 mb-2">
                      {JSON.parse(q.options).map((opt: string, i: number) => (
                        <div key={i} className={opt.startsWith(q.correctAnswer + '.') ? 'text-emerald-700 font-semibold' : 'text-slate-600'}>
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                  {q.explanation && (
                    <p className="text-xs text-slate-500 italic mb-3">💡 {q.explanation}</p>
                  )}
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => action(q.id, 'validate')} className="bg-emerald-600 hover:bg-emerald-700">
                      <CheckCircle2 className="h-3 w-3 mr-1" /> Valider
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => action(q.id, 'reject')}>
                      <XCircle className="h-3 w-3 mr-1" /> Rejeter
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}

// =====================================================================
// ADMIN DASHBOARD
// =====================================================================
export function AdminDashboard() {
  const { user } = useAppStore()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/admin/stats').then((data) => {
      setStats(data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="container py-8 text-center text-slate-500">Chargement...</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
          Administration — {user?.firstName} ⚙️
        </h1>
        <p className="text-slate-500 mt-1">Vue d'ensemble de la plateforme et génération de contenu.</p>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard icon={<Users className="h-4 w-4" />} label="Utilisateurs" value={stats?.totals?.users || 0} />
        <StatCard icon={<GraduationCap className="h-4 w-4" />} label="Élèves" value={stats?.totals?.students || 0} />
        <StatCard icon={<FileText className="h-4 w-4" />} label="Questions" value={stats?.totals?.questions || 0} />
        <StatCard icon={<AlertCircle className="h-4 w-4" />} label="En attente" value={stats?.totals?.pendingQuestions || 0} />
        <StatCard icon={<BookOpen className="h-4 w-4" />} label="Leçons" value={stats?.totals?.lessons || 0} />
        <StatCard icon={<FileText className="h-4 w-4" />} label="Examens" value={stats?.totals?.exams || 0} />
        <StatCard icon={<TrendingUp className="h-4 w-4" />} label="Tentatives" value={stats?.totals?.examAttempts || 0} />
        <StatCard icon={<Bot className="h-4 w-4" />} label="Profs IA actifs" value={stats?.totals?.activeAITutors || 0} />
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="generate">Génération IA</TabsTrigger>
          <TabsTrigger value="validate">Validation</TabsTrigger>
          <TabsTrigger value="recent">Activité</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Utilisateurs par rôle</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {stats?.usersByRole?.map((u: any) => (
                    <div key={u.role} className="flex items-center justify-between">
                      <span className="text-sm">{u.role}</span>
                      <Badge variant="outline">{u.count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Questions par matière</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {stats?.questionsBySubject?.map((q: any) => (
                    <div key={q.subjectId} className="flex items-center justify-between">
                      <span className="text-sm">{q.subject || q.subjectId}</span>
                      <Badge variant="outline">{q.count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Generate questions */}
        <TabsContent value="generate" className="mt-4">
          <GenerateQuestionsTab />
        </TabsContent>

        {/* Validate */}
        <TabsContent value="validate" className="mt-4">
          <ValidateQuestionsTab />
        </TabsContent>

        {/* Recent activity */}
        <TabsContent value="recent" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Derniers examens passés</CardTitle>
            </CardHeader>
            <CardContent>
              {!stats?.recentAttempts?.length ? (
                <p className="text-sm text-slate-500 text-center py-4">Aucune activité récente.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left">
                        <th className="py-2 px-2">Élève</th>
                        <th className="py-2 px-2">Examen</th>
                        <th className="py-2 px-2">Date</th>
                        <th className="py-2 px-2 text-center">Score</th>
                        <th className="py-2 px-2 text-center">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentAttempts.map((a: any) => (
                        <tr key={a.id} className="border-b hover:bg-slate-50">
                          <td className="py-2 px-2 font-medium">{a.student}</td>
                          <td className="py-2 px-2">{a.exam}</td>
                          <td className="py-2 px-2 text-xs">{new Date(a.startedAt).toLocaleDateString('fr-FR')}</td>
                          <td className="py-2 px-2 text-center font-semibold">{a.percentage != null ? `${a.percentage}%` : '—'}</td>
                          <td className="py-2 px-2 text-center">
                            <Badge variant="outline">{a.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function GenerateQuestionsTab() {
  const [levelCode, setLevelCode] = useState('9AF')
  const [subjectCode, setSubjectCode] = useState('MATH')
  const [chapter, setChapter] = useState('Fractions')
  const [difficulty, setDifficulty] = useState('moyen')
  const [count, setCount] = useState('5')
  const [type, setType] = useState('QCM')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  async function generate() {
    setLoading(true)
    setResult(null)
    try {
      const res = await apiFetch('/api/admin/questions', {
        method: 'POST',
        body: JSON.stringify({
          levelCode,
          subjectCode,
          chapter,
          difficulty,
          count: parseInt(count),
          type,
          lang: 'fr',
        }),
      })
      setResult(res)
      toast.success(res.message)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-600" />
          Générateur automatique de questions
        </CardTitle>
        <CardDescription>
          L'IA génère des questions selon les paramètres. Elles sont mises en <strong>attente de validation</strong> avant publication.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Niveau scolaire</Label>
            <Select value={levelCode} onValueChange={setLevelCode}>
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
            <Select value={subjectCode} onValueChange={setSubjectCode}>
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
          <div className="space-y-2">
            <Label>Chapitre / thème</Label>
            <Input value={chapter} onChange={(e) => setChapter(e.target.value)} placeholder="Ex: Fractions, Révolution haïtienne..." />
          </div>
          <div className="space-y-2">
            <Label>Difficulté</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="tres_facile">Très facile</SelectItem>
                <SelectItem value="facile">Facile</SelectItem>
                <SelectItem value="moyen">Moyen</SelectItem>
                <SelectItem value="difficile">Difficile</SelectItem>
                <SelectItem value="tres_difficile">Très difficile</SelectItem>
                <SelectItem value="examen">Niveau examen</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Nombre de questions</Label>
            <Select value={count} onValueChange={setCount}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Type de question</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="QCM">QCM</SelectItem>
                <SelectItem value="VRAI_FAUX">Vrai/Faux</SelectItem>
                <SelectItem value="REPONSE_COURTE">Réponse courte</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={generate} disabled={loading} className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700">
          {loading ? (
            <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Génération en cours...</>
          ) : (
            <><Sparkles className="h-4 w-4 mr-2" /> Générer {count} questions</>
          )}
        </Button>

        {result && (
          <div className="mt-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200">
            <p className="font-semibold text-emerald-800 mb-2">{result.message}</p>
            <ScrollArea className="h-[300px]">
              <div className="space-y-2">
                {result.questions?.map((q: any) => (
                  <div key={q.id} className="p-2 rounded border bg-white text-sm">
                    <p className="font-medium">{q.code}</p>
                    <p className="text-slate-600">{q.prompt}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <p className="text-xs text-emerald-700 mt-3">
              → Voir l'onglet <strong>Validation</strong> pour examiner et valider ces questions.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// =====================================================================
// BULLETIN (Report Card)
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
    apiFetch(`/api/bulletin?studentId=${params.studentId}`)
      .then((data) => {
        setBulletin(data.bulletin)
        setLoading(false)
      })
      .catch((e) => {
        toast.error(e.message)
        setLoading(false)
      })
  }, [params.studentId])

  if (loading) return <div className="container py-8 text-center text-slate-500">Génération du bulletin...</div>
  if (!bulletin) return <div className="container py-8 text-center">Aucun bulletin disponible.</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-4 flex gap-2 justify-between print:hidden">
        <Button variant="ghost" size="sm" onClick={() => window.history.back()}>← Retour</Button>
        <Button onClick={() => window.print()} className="bg-emerald-600 hover:bg-emerald-700">
          <Download className="h-4 w-4 mr-2" /> Imprimer / PDF
        </Button>
      </div>

      <Card className="print:shadow-none">
        {/* Header */}
        <CardHeader className="text-center border-b">
          <div className="flex items-center justify-center gap-2 mb-2">
            <GraduationCap className="h-8 w-8 text-emerald-700" />
            <h2 className="text-2xl font-bold text-emerald-800">{bulletin.school.name}</h2>
          </div>
          <p className="text-sm text-slate-600">{bulletin.school.address} — Année scolaire {bulletin.school.year}</p>
          <h3 className="text-xl font-semibold mt-4">BULLETIN SCOLAIRE</h3>
          <p className="text-sm text-slate-500">{bulletin.period.type} — {bulletin.period.label}</p>
        </CardHeader>

        {/* Student info */}
        <CardContent className="py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-6">
            <div>
              <p className="text-xs text-slate-500">Nom</p>
              <p className="font-semibold">{bulletin.student.lastName}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Prénom</p>
              <p className="font-semibold">{bulletin.student.firstName}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Matricule</p>
              <p className="font-semibold">{bulletin.student.matricule}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Classe</p>
              <p className="font-semibold">{bulletin.student.level}</p>
            </div>
          </div>

          {/* Grades table */}
          <table className="w-full text-sm border">
            <thead className="bg-emerald-50">
              <tr>
                <th className="text-left p-2 border">Matière</th>
                <th className="text-center p-2 border">Moyenne /20</th>
                <th className="text-center p-2 border">Moyenne %</th>
                <th className="text-left p-2 border">Appréciation</th>
              </tr>
            </thead>
            <tbody>
              {bulletin.subjects.map((s: any, i: number) => (
                <tr key={i} className={i % 2 ? 'bg-slate-50' : ''}>
                  <td className="p-2 border font-medium">{s.subjectName}</td>
                  <td className="text-center p-2 border font-semibold">{s.average20.toFixed(2)}</td>
                  <td className="text-center p-2 border">{s.averagePct}%</td>
                  <td className="p-2 border text-xs">{s.appreciation}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-emerald-100 font-bold">
                <td className="p-2 border">MOYENNE GÉNÉRALE</td>
                <td className="text-center p-2 border">{bulletin.summary.overallAverage20.toFixed(2)}/20</td>
                <td className="text-center p-2 border">{bulletin.summary.overallAveragePct}%</td>
                <td className="p-2 border">{bulletin.summary.appreciation}</td>
              </tr>
            </tfoot>
          </table>

          {/* Summary */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="p-3 rounded bg-slate-50">
              <p className="text-xs text-slate-500">Moyenne examens</p>
              <p className="text-lg font-bold">{bulletin.summary.examAverage}%</p>
            </div>
            <div className="p-3 rounded bg-slate-50">
              <p className="text-xs text-slate-500">Absences</p>
              <p className="text-lg font-bold">{bulletin.summary.absences}</p>
            </div>
            <div className="p-3 rounded bg-slate-50">
              <p className="text-xs text-slate-500">Retards</p>
              <p className="text-lg font-bold">{bulletin.summary.late}</p>
            </div>
            <div className="p-3 rounded bg-slate-50">
              <p className="text-xs text-slate-500">Progression cours</p>
              <p className="text-lg font-bold">{bulletin.summary.lessonProgressPct}%</p>
            </div>
          </div>

          {/* Recommendations */}
          {bulletin.recommendations?.length > 0 && (
            <div className="mt-4 p-4 rounded bg-amber-50 border border-amber-200">
              <p className="font-semibold text-amber-900 mb-2 text-sm">📋 Recommandations :</p>
              <ul className="space-y-1 text-sm text-amber-800">
                {bulletin.recommendations.map((r: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-600 mt-1">•</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Signatures */}
          <div className="mt-12 grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <div className="border-t pt-2">Directeur</div>
            </div>
            <div>
              <div className="border-t pt-2">Enseignant principal</div>
            </div>
            <div>
              <div className="border-t pt-2">Parent</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// =====================================================================
// INSTALLATION GUIDE
// =====================================================================
export function InstallView() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
          <Download className="h-8 w-8 text-emerald-600" />
          Installer l'application
        </h1>
        <p className="text-slate-500 mt-2">
          École Haïtienne IA peut être installée sur Android, iPhone, et PC (offline ou en ligne).
        </p>
      </div>

      <Tabs defaultValue="mobile">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="mobile"><Smartphone className="h-4 w-4 mr-1 inline" /> Mobile</TabsTrigger>
          <TabsTrigger value="pc"><Monitor className="h-4 w-4 mr-1 inline" /> PC offline</TabsTrigger>
          <TabsTrigger value="online"><Cloud className="h-4 w-4 mr-1 inline" /> Cloud en ligne</TabsTrigger>
        </TabsList>

        {/* Mobile */}
        <TabsContent value="mobile" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-emerald-600" />
                Installation sur Android (Chrome)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-sm">
                <li><strong>1.</strong> Ouvrez Chrome sur Android.</li>
                <li><strong>2.</strong> Allez sur l'URL de la plateforme.</li>
                <li><strong>3.</strong> Menu (⋮) → <em>Ajouter à l'écran d'accueil</em>.</li>
                <li><strong>4.</strong> Confirmez. L'app apparaît comme une icône.</li>
                <li><strong>5.</strong> Elle fonctionne en plein écran, hors ligne aussi pour les cours déjà visités.</li>
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-emerald-600" />
                Installation sur iPhone (Safari)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-sm">
                <li><strong>1.</strong> Ouvrez Safari sur iPhone.</li>
                <li><strong>2.</strong> Allez sur l'URL de la plateforme.</li>
                <li><strong>3.</strong> Bouton Partager (⬆️).</li>
                <li><strong>4.</strong> <em>Sur l'écran d'accueil</em>.</li>
                <li><strong>5.</strong> Donnez un nom, validez. L'icône s'affiche.</li>
              </ol>
            </CardContent>
          </Card>
        </TabsContent>

        {/* PC offline */}
        <TabsContent value="pc" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Monitor className="h-5 w-5 text-emerald-600" />
                Version PC (installation locale, offline)
              </CardTitle>
              <CardDescription>
                Pour les écoles sans connexion stable — fonctionne 100% hors ligne.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-2">Prérequis</h3>
              <ul className="list-disc pl-5 text-sm space-y-1 mb-4">
                <li>Ordinateur Windows, Mac, ou Linux</li>
                <li>4 Go de RAM minimum (8 Go recommandé)</li>
                <li>2 Go d'espace disque</li>
                <li>Node.js 20+ et <code className="bg-slate-100 px-1 rounded">bun</code> installés</li>
              </ul>

              <h3 className="font-semibold mb-2">Installation</h3>
              <ol className="space-y-2 text-sm mb-4">
                <li>
                  <strong>1.</strong> Téléchargez le projet :
                  <pre className="bg-slate-900 text-slate-100 p-2 rounded text-xs mt-1">git clone &lt;url-du-projet&gt;
cd ecole-haitienne-ia</pre>
                </li>
                <li>
                  <strong>2.</strong> Installez les dépendances :
                  <pre className="bg-slate-900 text-slate-100 p-2 rounded text-xs mt-1">bun install</pre>
                </li>
                <li>
                  <strong>3.</strong> Initialisez la base de données (SQLite — fichier local) :
                  <pre className="bg-slate-900 text-slate-100 p-2 rounded text-xs mt-1">bun run db:push
bun run scripts/seed.ts
bun run scripts/seed-extension.ts</pre>
                </li>
                <li>
                  <strong>4.</strong> Lancez le serveur :
                  <pre className="bg-slate-900 text-slate-100 p-2 rounded text-xs mt-1">bun run dev</pre>
                </li>
                <li><strong>5.</strong> Ouvrez <code>http://localhost:3000</code> dans votre navigateur.</li>
              </ol>

              <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
                <strong>💡 Pour usage local :</strong> La base de données SQLite est un fichier dans <code>db/custom.db</code>.
                Pour sauvegarder, copiez simplement ce fichier. Pour partager entre plusieurs PC, placez-le sur un disque réseau.
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cloud online */}
        <TabsContent value="online" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Cloud className="h-5 w-5 text-emerald-600" />
                Version cloud (en ligne, gratuite)
              </CardTitle>
              <CardDescription>
                Pour un accès multi-appareils. Recommandé pour usage scolaire partagé.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-2">Options gratuites recommandées</h3>
              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <p className="font-medium">🟢 Option 1 : Vercel + Supabase (recommandé, gratuit)</p>
                  <ul className="text-xs text-slate-600 mt-1 space-y-1">
                    <li>• Frontend : <a href="https://vercel.com" target="_blank" className="text-emerald-600 underline">Vercel</a> — hébergement Next.js gratuit</li>
                    <li>• Base de données : <a href="https://supabase.com" target="_blank" className="text-emerald-600 underline">Supabase</a> — PostgreSQL gratuit (500 Mo)</li>
                    <li>• Limites : 100 GB trafic/mois, suffisant pour ~5 000 élèves</li>
                  </ul>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="font-medium">🟡 Option 2 : Railway + PostgreSQL</p>
                  <ul className="text-xs text-slate-600 mt-1 space-y-1">
                    <li>• Plateforme : <a href="https://railway.app" target="_blank" className="text-emerald-600 underline">Railway</a></li>
                    <li>• Plan gratuit : 500 heures/mois</li>
                    <li>• Idéal pour test ou petite école</li>
                  </ul>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="font-medium">🔵 Option 3 : Render</p>
                  <ul className="text-xs text-slate-600 mt-1 space-y-1">
                    <li>• Plateforme : <a href="https://render.com" target="_blank" className="text-emerald-600 underline">Render</a></li>
                    <li>• Plan gratuit avec mise en veille</li>
                    <li>• PostgreSQL gratuit (90 jours)</li>
                  </ul>
                </div>
              </div>

              <h3 className="font-semibold mb-2 mt-4">Configuration cloud</h3>
              <ol className="space-y-2 text-sm">
                <li><strong>1.</strong> Créez un compte Supabase, obtenez <code>DATABASE_URL</code>.</li>
                <li><strong>2.</strong> Modifiez <code>prisma/schema.prisma</code> :
                  <pre className="bg-slate-900 text-slate-100 p-2 rounded text-xs mt-1">datasource db &#123;
  provider = "postgresql"  // au lieu de sqlite
  url = env("DATABASE_URL")
&#125;</pre>
                </li>
                <li><strong>3.</strong> Poussez le schéma :
                  <pre className="bg-slate-900 text-slate-100 p-2 rounded text-xs mt-1">bun run db:push
bun run scripts/seed.ts
bun run scripts/seed-extension.ts</pre>
                </li>
                <li><strong>4.</strong> Déployez sur Vercel : connectez votre repo GitHub.</li>
                <li><strong>5.</strong> Ajoutez les variables d'environnement (DATABASE_URL, JWT_SECRET).</li>
              </ol>
            </CardContent>
          </Card>

          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4 flex items-start gap-3">
              <WifiOff className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900">
                <strong>Mode hybride recommandé :</strong> Chaque école peut avoir sa version PC offline,
                synchronisée périodiquement avec le cloud central. Idéal pour les régions à faible connectivité.
                Le service worker met en cache les cours consultés pour un accès hors ligne.
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
