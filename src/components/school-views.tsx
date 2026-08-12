'use client'

// =====================================================================
// VUES ÉCOLE — Annonces, Devoirs, Emploi du temps, Bibliothèque,
// Discipline, Notifications, Aide/FAQ, Recherche, Notes, Classes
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Megaphone, BookOpen, Calendar, Library, ShieldAlert, Bell, HelpCircle,
  Search, Clock, CheckCircle2, XCircle, AlertCircle, ChevronRight,
  Plus, FileText, Video, Link as LinkIcon, BookMarked, Award, Send,
  CalendarDays, Mic2, Mic, Volume2, Loader2, Sparkles, GraduationCap,
  TrendingUp, Users, School,
} from 'lucide-react'
import { toast } from 'sonner'

// =====================================================================
// ANNONCES — Page annonces
// =====================================================================
export function AnnouncementsView() {
  const { user } = useAppStore()
  const [announcements, setAnnouncements] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newContent, setNewContent] = useState('')
  const [newAudience, setNewAudience] = useState('all')
  const [newPriority, setNewPriority] = useState('normal')

  function load() {
    setLoading(true)
    apiFetch('/api/announcements').then((data) => {
      setAnnouncements(data.announcements || [])
      setLoading(false)
    })
  }

  useEffect(() => {
    let active = true
    apiFetch('/api/announcements').then((data) => {
      if (active) {
        setAnnouncements(data.announcements || [])
        setLoading(false)
      }
    })
    return () => { active = false }
  }, [])

  async function markAsRead(id: string) {
    try {
      await apiFetch('/api/announcements', {
        method: 'PATCH',
        body: JSON.stringify({ announcementId: id }),
      })
      setAnnouncements((a) => a.map((x) => (x.id === id ? { ...x, isRead: true } : x)))
    } catch {}
  }

  async function create() {
    if (!newTitle || !newContent) return
    try {
      await apiFetch('/api/announcements', {
        method: 'POST',
        body: JSON.stringify({
          title: newTitle, content: newContent,
          audience: newAudience, priority: newPriority,
        }),
      })
      toast.success('Annonce publiée')
      setNewTitle(''); setNewContent('')
      setShowCreate(false)
      load()
    } catch (e: any) {
      toast.error(e.message)
    }
  }

  const canCreate = user && ['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(user.role)

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Megaphone className="h-8 w-8 text-emerald-600" />
            Annonces
          </h1>
          <p className="text-slate-500 mt-1">Communications de l'école, événements et informations importantes.</p>
        </div>
        {canCreate && (
          <Button onClick={() => setShowCreate(!showCreate)} className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="h-4 w-4 mr-2" /> Nouvelle annonce
          </Button>
        )}
      </div>

      {showCreate && (
        <Card className="mb-6">
          <CardHeader><CardTitle>Créer une annonce</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <Label>Titre</Label>
                <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
              </div>
              <div>
                <Label>Contenu</Label>
                <Textarea value={newContent} onChange={(e) => setNewContent(e.target.value)} className="min-h-[150px]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Audience</Label>
                  <Select value={newAudience} onValueChange={setNewAudience}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="students">Élèves</SelectItem>
                      <SelectItem value="parents">Parents</SelectItem>
                      <SelectItem value="teachers">Enseignants</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Priorité</Label>
                  <Select value={newPriority} onValueChange={setNewPriority}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Basse</SelectItem>
                      <SelectItem value="normal">Normale</SelectItem>
                      <SelectItem value="high">Haute</SelectItem>
                      <SelectItem value="urgent">Urgente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={create} className="w-full bg-emerald-600 hover:bg-emerald-700">Publier</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>
      ) : announcements.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-slate-500">Aucune annonce pour le moment.</CardContent></Card>
      ) : (
        <div className="space-y-3">
          {announcements.map((a) => (
            <Card
              key={a.id}
              className={`cursor-pointer transition ${!a.isRead ? 'border-emerald-300 bg-emerald-50/30' : ''}`}
              onClick={() => !a.isRead && markAsRead(a.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {!a.isRead && <span className="h-2 w-2 rounded-full bg-emerald-500" />}
                      <h3 className="font-semibold truncate">{a.title}</h3>
                      {a.isPinned && <Badge variant="outline" className="text-xs">📌 Épinglé</Badge>}
                      <Badge variant="outline" className={
                        a.priority === 'urgent' ? 'text-red-700 border-red-300' :
                        a.priority === 'high' ? 'text-amber-700 border-amber-300' : ''
                      }>{a.priority}</Badge>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2">{a.content}</p>
                    <p className="text-xs text-slate-400 mt-2">
                      Par {a.author?.firstName} {a.author?.lastName} • {new Date(a.publishAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

// =====================================================================
// DEVOIRS — Homework
// =====================================================================
export function HomeworkView() {
  const { user } = useAppStore()
  const [homeworks, setHomeworks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/homework').then((data) => {
      setHomeworks(data.homeworks || [])
      setLoading(false)
    })
  }, [])

  async function submit(homeworkId: string) {
    const text = prompt('Votre réponse :')
    if (text === null) return
    try {
      await apiFetch('/api/homework', {
        method: 'PATCH',
        body: JSON.stringify({ homeworkId, textContent: text }),
      })
      toast.success('Devoir soumis !')
    } catch (e: any) {
      toast.error(e.message)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <BookMarked className="h-8 w-8 text-emerald-600" />
          Devoirs
        </h1>
        <p className="text-slate-500 mt-1">Travaux à rendre et exercices assignés.</p>
      </div>

      {loading ? (
        <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>
      ) : homeworks.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-slate-500">Aucun devoir pour le moment.</CardContent></Card>
      ) : (
        <div className="space-y-3">
          {homeworks.map((hw) => {
            const isOverdue = new Date(hw.dueAt) < new Date()
            return (
              <Card key={hw.id} className={isOverdue ? 'border-red-200' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="capitalize">{hw.type}</Badge>
                        <Badge variant="outline" className="capitalize">{hw.difficulty}</Badge>
                        {hw.subject && <Badge variant="outline">{hw.subject.name}</Badge>}
                      </div>
                      <h3 className="font-semibold">{hw.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">{hw.description}</p>
                      <div className="text-xs text-slate-500 mt-2 flex items-center gap-3">
                        <span className={`flex items-center gap-1 ${isOverdue ? 'text-red-600' : ''}`}>
                          <Clock className="h-3 w-3" />
                          {isOverdue ? 'En retard' : 'À rendre'} : {new Date(hw.dueAt).toLocaleDateString('fr-FR')}
                        </span>
                        {hw.estimatedMinutes && <span>⏱ {hw.estimatedMinutes} min</span>}
                        <span>📝 {hw._count?.submissions || 0} soumis</span>
                      </div>
                    </div>
                  </div>
                  {user?.role === 'STUDENT' && (
                    <Button size="sm" variant="outline" onClick={() => submit(hw.id)} className="mt-2">
                      <Send className="h-3 w-3 mr-2" /> Soumettre
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

// =====================================================================
// EMPLOI DU TEMPS — Schedule
// =====================================================================
export function ScheduleView() {
  const [entries, setEntries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/schedule').then((data) => {
      setEntries(data.schedule || [])
      setLoading(false)
    })
  }, [])

  const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
  const dayShort = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

  const byDay = [1, 2, 3, 4, 5, 6].map((d) => ({
    day: d,
    name: days[d],
    entries: entries.filter((e) => e.dayOfWeek === d).sort((a, b) => a.startTime.localeCompare(b.startTime)),
  }))

  if (loading) return <div className="container py-8 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Calendar className="h-8 w-8 text-emerald-600" />
          Emploi du temps
        </h1>
        <p className="text-slate-500 mt-1">Planning hebdomadaire des cours.</p>
      </div>

      {entries.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-slate-500">
            <Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>Aucun cours programmé.</p>
            <p className="text-xs mt-1">L'administration peut créer l'emploi du temps via l'API.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-3">
          {byDay.map((d) => (
            <Card key={d.day} className="min-h-[200px]">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-emerald-700">{d.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-2 pt-0">
                <div className="space-y-2">
                  {d.entries.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">—</p>
                  ) : (
                    d.entries.map((e) => (
                      <div key={e.id} className="p-2 rounded bg-emerald-50 border-l-2 border-emerald-500">
                        <p className="text-xs font-semibold">{e.startTime} - {e.endTime}</p>
                        <p className="text-xs font-medium text-slate-800 mt-0.5">{e.subject.name}</p>
                        {e.room && <p className="text-xs text-slate-500">📍 {e.room}</p>}
                        {e.teacher && <p className="text-xs text-slate-500">👤 {e.teacher.user.firstName} {e.teacher.user.lastName}</p>}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

// =====================================================================
// BIBLIOTHÈQUE — Library resources
// =====================================================================
export function LibraryView() {
  const [resources, setResources] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')

  function load() {
    setLoading(true)
    const params = new URLSearchParams()
    if (filter !== 'all') params.set('type', filter)
    if (q) params.set('q', q)
    apiFetch(`/api/library?${params.toString()}`).then((data) => {
      setResources(data.resources || [])
      setLoading(false)
    })
  }

  useEffect(() => {
    let active = true
    const params = new URLSearchParams()
    if (filter !== 'all') params.set('type', filter)
    if (q) params.set('q', q)
    apiFetch(`/api/library?${params.toString()}`).then((data) => {
      if (active) {
        setResources(data.resources || [])
        setLoading(false)
      }
    }).catch(() => active && setLoading(false))
    return () => { active = false }
  }, [filter])

  const typeIcons: any = {
    book: <BookOpen className="h-5 w-5" />,
    video: <Video className="h-5 w-5" />,
    article: <FileText className="h-5 w-5" />,
    document: <FileText className="h-5 w-5" />,
    link: <LinkIcon className="h-5 w-5" />,
    image: <FileText className="h-5 w-5" />,
    audio: <Volume2 className="h-5 w-5" />,
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Library className="h-8 w-8 text-emerald-600" />
          Bibliothèque
        </h1>
        <p className="text-slate-500 mt-1">Ressources pédagogiques : livres, vidéos, articles, documents.</p>
      </div>

      <Card className="mb-4">
        <CardContent className="p-3">
          <div className="flex gap-2">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && load()}
              placeholder="Rechercher dans la bibliothèque..."
              className="flex-1"
            />
            <Button onClick={load} className="bg-emerald-600 hover:bg-emerald-700">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex gap-1 mt-3 overflow-x-auto">
            {['all', 'book', 'video', 'article', 'document', 'link', 'audio'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                  filter === t ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {t === 'all' ? 'Tous' : t}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>
      ) : resources.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-slate-500">Aucune ressource trouvée.</CardContent></Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {resources.map((r) => (
            <Card key={r.id} className="hover:shadow-md transition">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 flex-shrink-0">
                    {typeIcons[r.type] || <FileText className="h-5 w-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{r.title}</h3>
                    {r.description && <p className="text-xs text-slate-500 line-clamp-2 mt-1">{r.description}</p>}
                    <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                      <Badge variant="outline" className="text-xs">{r.type}</Badge>
                      {r.author && <span className="truncate">✍ {r.author}</span>}
                      {r.year && <span>{r.year}</span>}
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-3"
                  onClick={() => window.open(r.url, '_blank')}
                >
                  Ouvrir <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

// =====================================================================
// DISCIPLINE — Comportement
// =====================================================================
export function DisciplineView() {
  const [records, setRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/discipline').then((data) => {
      setRecords(data.records || [])
      setLoading(false)
    })
  }, [])

  const typeColors: any = {
    warning: { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-700', icon: '⚠️' },
    praise: { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-700', icon: '⭐' },
    incident: { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', icon: '🚫' },
    sanction: { bg: 'bg-red-100', border: 'border-red-400', text: 'text-red-800', icon: '⛔' },
    reward: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-700', icon: '🏆' },
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <ShieldAlert className="h-8 w-8 text-emerald-600" />
          Suivi & Discipline
        </h1>
        <p className="text-slate-500 mt-1">Avertissements, félicitations, incidents, sanctions.</p>
      </div>

      {loading ? (
        <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>
      ) : records.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-slate-500">Aucun enregistrement pour le moment.</CardContent></Card>
      ) : (
        <div className="space-y-3">
          {records.map((r) => {
            const c = typeColors[r.type] || typeColors.warning
            return (
              <Card key={r.id} className={`${c.bg} ${c.border} border-2`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{c.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={`${c.text} bg-white border ${c.border}`}>{r.type}</Badge>
                        <Badge variant="outline" className="capitalize">{r.category}</Badge>
                        <Badge variant="outline" className="capitalize">{r.severity}</Badge>
                      </div>
                      <h3 className="font-semibold">{r.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">{r.description}</p>
                      {r.sanction && (
                        <p className="text-xs text-red-700 mt-2">Sanction : {r.sanction} {r.sanctionDuration ? `(${r.sanctionDuration})` : ''}</p>
                      )}
                      <p className="text-xs text-slate-500 mt-2">
                        {r.student?.user?.firstName} {r.student?.user?.lastName} • Par {r.recordedBy?.firstName} {r.recordedBy?.lastName} • {new Date(r.date).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

// =====================================================================
// NOTIFICATIONS CENTER — In-app notifications
// =====================================================================
export function NotificationsCenterView() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/notifications-center').then((data) => {
      setData(data)
      setLoading(false)
    })
  }, [])

  async function markAsRead(notificationId: string) {
    try {
      await apiFetch('/api/notifications-center', {
        method: 'PATCH',
        body: JSON.stringify({ notificationId }),
      })
      setData((d: any) => ({
        ...d,
        notifications: d.notifications.map((n: any) =>
          n.id === notificationId ? { ...n, isRead: true } : n
        ),
      }))
    } catch {}
  }

  if (loading) return <div className="container py-8 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Bell className="h-8 w-8 text-emerald-600" />
          Notifications
        </h1>
        {data?.unreadCount > 0 && (
          <Badge className="bg-red-500 text-white mt-2">{data.unreadCount} non lues</Badge>
        )}
      </div>

      {data?.unreadAnnouncements?.length > 0 && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-emerald-600" />
              Annonces non lues ({data.unreadAnnouncements.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.unreadAnnouncements.map((a: any) => (
                <div key={a.id} className="p-3 rounded-lg border bg-emerald-50/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline">{a.category}</Badge>
                    {a.priority === 'urgent' && <Badge className="bg-red-100 text-red-700">Urgent</Badge>}
                  </div>
                  <p className="font-medium text-sm">{a.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{new Date(a.publishAt).toLocaleDateString('fr-FR')}</p>
                </div>
              ))}
            </div>
            <Button onClick={() => navigate('announcements')} variant="outline" size="sm" className="w-full mt-3">
              Voir toutes les annonces
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Notifications système</CardTitle>
        </CardHeader>
        <CardContent>
          {data?.notifications?.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-4">Aucune notification.</p>
          ) : (
            <div className="space-y-2">
              {data?.notifications?.map((n: any) => (
                <div
                  key={n.id}
                  className={`p-3 rounded-lg border ${n.isRead ? 'opacity-60' : 'bg-emerald-50'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{n.title}</p>
                      <p className="text-xs text-slate-600 mt-1">{n.message}</p>
                      <p className="text-xs text-slate-400 mt-1">{new Date(n.createdAt).toLocaleString('fr-FR')}</p>
                    </div>
                    {!n.isRead && (
                      <Button size="sm" variant="ghost" onClick={() => markAsRead(n.id)}>
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// =====================================================================
// AIDE / FAQ
// =====================================================================
export function HelpView() {
  const [faq, setFaq] = useState<any[]>([])

  useEffect(() => {
    apiFetch('/api/help').then((data) => setFaq(data.faq || []))
  }, [])

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <HelpCircle className="h-8 w-8 text-emerald-600" />
          Aide & FAQ
        </h1>
        <p className="text-slate-500 mt-1">Questions fréquentes sur l'utilisation de la plateforme.</p>
      </div>

      {faq.map((cat, i) => (
        <Card key={i} className="mb-4">
          <CardHeader>
            <CardTitle className="text-lg">{cat.category}</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              {cat.questions.map((qa: any, j: number) => (
                <AccordionItem key={j} value={`${i}-${j}`}>
                  <AccordionTrigger className="text-sm text-left">{qa.q}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-sm text-slate-600">{qa.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      ))}

      <Card className="bg-emerald-50 border-emerald-200">
        <CardContent className="p-4 text-center text-sm text-emerald-900">
          <p className="font-semibold mb-1">Besoin d'aide supplémentaire ?</p>
          <p>Contactez votre école ou écrivez à <a href="mailto:support@ecole-haitienne-ia.ht" className="underline">support@ecole-haitienne-ia.ht</a></p>
        </CardContent>
      </Card>
    </div>
  )
}

// =====================================================================
// RECHERCHE GLOBALE
// =====================================================================
export function SearchView() {
  const [q, setQ] = useState('')
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  async function search() {
    if (q.trim().length < 2) return
    setLoading(true)
    try {
      const data = await apiFetch(`/api/search?q=${encodeURIComponent(q)}`)
      setResults(data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Search className="h-8 w-8 text-emerald-600" />
          Recherche
        </h1>
        <p className="text-slate-500 mt-1">Cherchez dans les leçons, questions, ressources et annonces.</p>
      </div>

      <Card className="mb-4">
        <CardContent className="p-3">
          <div className="flex gap-2">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()}
              placeholder="Ex: Toussaint, fractions, dissertation..."
              className="flex-1"
              autoFocus
            />
            <Button onClick={search} disabled={loading} className="bg-emerald-600 hover:bg-emerald-700">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>

      {results && (
        <div className="space-y-4">
          {results.total === 0 ? (
            <Card><CardContent className="p-8 text-center text-slate-500">Aucun résultat pour "{q}"</CardContent></Card>
          ) : (
            <>
              {results.lessons?.length > 0 && (
                <Card>
                  <CardHeader><CardTitle className="text-base flex items-center gap-2"><BookOpen className="h-4 w-4" /> Leçons ({results.lessons.length})</CardTitle></CardHeader>
                  <CardContent>
                    {results.lessons.map((l: any) => (
                      <button
                        key={l.id}
                        onClick={() => navigate('lesson_view', { lesson: l, lessonContent: l.content })}
                        className="block w-full text-left p-2 rounded hover:bg-slate-50"
                      >
                        <p className="font-medium text-sm">{l.title}</p>
                        <p className="text-xs text-slate-500">{l.estimatedMinutes} min • {l.difficulty}</p>
                      </button>
                    ))}
                  </CardContent>
                </Card>
              )}
              {results.questions?.length > 0 && (
                <Card>
                  <CardHeader><CardTitle className="text-base flex items-center gap-2"><FileText className="h-4 w-4" /> Questions ({results.questions.length})</CardTitle></CardHeader>
                  <CardContent>
                    {results.questions.map((q: any) => (
                      <div key={q.id} className="p-2 border-b last:border-0">
                        <p className="text-sm font-medium">{q.prompt}</p>
                        <p className="text-xs text-slate-500">{q.code} • {q.difficulty}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
              {results.resources?.length > 0 && (
                <Card>
                  <CardHeader><CardTitle className="text-base flex items-center gap-2"><Library className="h-4 w-4" /> Ressources ({results.resources.length})</CardTitle></CardHeader>
                  <CardContent>
                    {results.resources.map((r: any) => (
                      <a key={r.id} href={r.url} target="_blank" className="block p-2 rounded hover:bg-slate-50">
                        <p className="text-sm font-medium">{r.title}</p>
                        <p className="text-xs text-slate-500 capitalize">{r.type}</p>
                      </a>
                    ))}
                  </CardContent>
                </Card>
              )}
              {results.announcements?.length > 0 && (
                <Card>
                  <CardHeader><CardTitle className="text-base flex items-center gap-2"><Megaphone className="h-4 w-4" /> Annonces ({results.announcements.length})</CardTitle></CardHeader>
                  <CardContent>
                    {results.announcements.map((a: any) => (
                      <div key={a.id} className="p-2 border-b last:border-0">
                        <p className="text-sm font-medium">{a.title}</p>
                        <p className="text-xs text-slate-600 line-clamp-2">{a.content}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

// =====================================================================
// CLASSES — Gestion (admin)
// =====================================================================
export function ClassesView() {
  const [classes, setClasses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/classes').then((data) => {
      setClasses(data.classes || [])
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="container py-8 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <School className="h-8 w-8 text-emerald-600" />
          Classes
        </h1>
        <p className="text-slate-500 mt-1">Toutes les classes de l'école.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {classes.map((c) => (
          <Card key={c.id}>
            <CardContent className="p-4">
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{c.level?.name}</p>
              {c.school && <p className="text-xs text-slate-500">{c.school.name}</p>}
              <div className="flex gap-2 mt-3">
                <Badge variant="outline"><Users className="h-3 w-3 mr-1 inline" /> {c._count.students} élèves</Badge>
                <Badge variant="outline"><Calendar className="h-3 w-3 mr-1 inline" /> {c._count.scheduleEntries} cours</Badge>
              </div>
              {c.schoolYear && <p className="text-xs text-slate-400 mt-2">Année : {c.schoolYear}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// =====================================================================
// NOTES — Saisie (teacher) + vue (student/parent)
// =====================================================================
export function GradesView() {
  const { user } = useAppStore()
  const [grades, setGrades] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [students, setStudents] = useState<any[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  const [form, setForm] = useState({ studentId: '', subjectId: '', score: '', maxScore: '20', appreciation: '', periodLabel: 'Trimestre 1' })

  function load() {
    setLoading(true)
    apiFetch('/api/grades').then((data) => {
      setGrades(data.grades || [])
      setLoading(false)
    })
  }

  useEffect(() => {
    let active = true
    apiFetch('/api/grades').then((data) => {
      if (active) {
        setGrades(data.grades || [])
        setLoading(false)
      }
    })
    if (user && ['TEACHER', 'ADMIN', 'SUPER_ADMIN'].includes(user.role)) {
      apiFetch('/api/admin/stats').then(() => {}).catch(() => {})
    }
    return () => { active = false }
  }, [user])

  async function addGrade() {
    if (!form.studentId || !form.subjectId || !form.score) {
      toast.error('Élève, matière et note requis')
      return
    }
    try {
      await apiFetch('/api/grades', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          score: parseFloat(form.score),
          maxScore: parseFloat(form.maxScore),
          periodType: 'trimestre',
        }),
      })
      toast.success('Note ajoutée')
      setShowAdd(false)
      setForm({ studentId: '', subjectId: '', score: '', maxScore: '20', appreciation: '', periodLabel: 'Trimestre 1' })
      load()
    } catch (e: any) {
      toast.error(e.message)
    }
  }

  const canAdd = user && ['TEACHER', 'ADMIN', 'SUPER_ADMIN', 'DIRECTOR'].includes(user.role)

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Award className="h-8 w-8 text-emerald-600" />
            Notes
          </h1>
          <p className="text-slate-500 mt-1">Suivi des évaluations.</p>
        </div>
        {canAdd && (
          <Button onClick={() => setShowAdd(!showAdd)} className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="h-4 w-4 mr-2" /> Ajouter
          </Button>
        )}
      </div>

      {showAdd && (
        <Card className="mb-4">
          <CardHeader><CardTitle>Ajouter une note</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="ID élève" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} />
              <Input placeholder="ID matière" value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })} />
              <Input type="number" placeholder="Note" value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} />
              <Input type="number" placeholder="Sur" value={form.maxScore} onChange={(e) => setForm({ ...form, maxScore: e.target.value })} />
              <Input placeholder="Période" value={form.periodLabel} onChange={(e) => setForm({ ...form, periodLabel: e.target.value })} />
              <Input placeholder="Appréciation" value={form.appreciation} onChange={(e) => setForm({ ...form, appreciation: e.target.value })} />
            </div>
            <Button onClick={addGrade} className="w-full mt-3 bg-emerald-600 hover:bg-emerald-700">Enregistrer</Button>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>
      ) : grades.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-slate-500">Aucune note.</CardContent></Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-3">Élève</th>
                    <th className="text-left p-3">Matière</th>
                    <th className="text-center p-3">Note</th>
                    <th className="text-left p-3">Période</th>
                    <th className="text-left p-3">Appréciation</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((g) => (
                    <tr key={g.id} className="border-b hover:bg-slate-50">
                      <td className="p-3">{g.student?.user?.firstName} {g.student?.user?.lastName}</td>
                      <td className="p-3">{g.subject?.name}</td>
                      <td className="p-3 text-center font-semibold">{g.score}/{g.maxScore}</td>
                      <td className="p-3 text-xs">{g.periodLabel}</td>
                      <td className="p-3 text-xs text-slate-500">{g.appreciation || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// =====================================================================
// CALENDRIER — Vue mois
// =====================================================================
export function CalendarView() {
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [currentMonth, setCurrentMonth] = useState(new Date())

  useEffect(() => {
    const start = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)
    const end = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0)
    apiFetch(`/api/calendar?from=${start.toISOString()}&to=${end.toISOString()}`).then((data) => {
      setEvents(data.events || [])
      setLoading(false)
    })
  }, [currentMonth])

  const monthName = currentMonth.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()

  const eventsByDay: Record<number, any[]> = {}
  events.forEach((e) => {
    const d = new Date(e.startDate).getDate()
    if (!eventsByDay[d]) eventsByDay[d] = []
    eventsByDay[d].push(e)
  })

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <CalendarDays className="h-8 w-8 text-emerald-600" />
            Calendrier
          </h1>
          <p className="text-slate-500 mt-1 capitalize">{monthName}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
          >←</Button>
          <Button
            variant="outline"
            onClick={() => setCurrentMonth(new Date())}
          >Aujourd'hui</Button>
          <Button
            variant="outline"
            onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
          >→</Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map((d) => (
              <div key={d} className="text-center text-xs font-semibold text-slate-500 p-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const dayEvents = eventsByDay[day] || []
              const isToday = new Date().toDateString() === new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toDateString()
              return (
                <div
                  key={day}
                  className={`min-h-[80px] p-1 border rounded ${isToday ? 'bg-emerald-50 border-emerald-500' : 'border-slate-100'}`}
                >
                  <p className={`text-xs ${isToday ? 'font-bold text-emerald-700' : 'text-slate-500'}`}>{day}</p>
                  <div className="space-y-0.5 mt-1">
                    {dayEvents.slice(0, 2).map((e, j) => (
                      <div
                        key={j}
                        className="text-xs px-1 py-0.5 rounded truncate"
                        style={{ backgroundColor: e.color + '20', color: e.color }}
                        title={e.title}
                      >
                        {e.allDay ? '📅 ' : '⏰ '}{e.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <p className="text-xs text-slate-400">+{dayEvents.length - 2} autres</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {!loading && events.length > 0 && (
        <Card className="mt-4">
          <CardHeader><CardTitle className="text-base">Événements du mois</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {events.map((e) => (
                <div key={e.id} className="flex items-start gap-3 p-2 border rounded">
                  <div className="w-2 h-12 rounded-full" style={{ backgroundColor: e.color }} />
                  <div>
                    <p className="font-medium text-sm">{e.title}</p>
                    {e.description && <p className="text-xs text-slate-600">{e.description}</p>}
                    <p className="text-xs text-slate-400 mt-1">
                      {new Date(e.startDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                      {e.endDate && ` → ${new Date(e.endDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}`}
                      {e.location && ` • 📍 ${e.location}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// =====================================================================
// PRÉSENCES — Attendance
// =====================================================================
export function AttendanceView() {
  const [records, setRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/attendance').then((data) => {
      setRecords(data.attendance || [])
      setLoading(false)
    })
  }, [])

  const statusConfig: any = {
    present: { label: 'Présent', color: 'text-emerald-700 bg-emerald-50 border-emerald-300', icon: <CheckCircle2 className="h-4 w-4" /> },
    absent: { label: 'Absent', color: 'text-red-700 bg-red-50 border-red-300', icon: <XCircle className="h-4 w-4" /> },
    late: { label: 'En retard', color: 'text-amber-700 bg-amber-50 border-amber-300', icon: <Clock className="h-4 w-4" /> },
    excused: { label: 'Excusé', color: 'text-blue-700 bg-blue-50 border-blue-300', icon: <AlertCircle className="h-4 w-4" /> },
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Users className="h-8 w-8 text-emerald-600" />
          Présences
        </h1>
        <p className="text-slate-500 mt-1">Suivi des absences et retards.</p>
      </div>

      {loading ? (
        <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>
      ) : records.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-slate-500">Aucun enregistrement.</CardContent></Card>
      ) : (
        <div className="space-y-2">
          {records.map((r) => {
            const s = statusConfig[r.status] || statusConfig.present
            return (
              <Card key={r.id}>
                <CardContent className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded ${s.color}`}>{s.icon}</div>
                    <div>
                      <p className="font-medium text-sm">{r.student?.user?.firstName} {r.student?.user?.lastName}</p>
                      <p className="text-xs text-slate-500">{new Date(r.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                      {r.notes && <p className="text-xs text-slate-600 mt-1">{r.notes}</p>}
                    </div>
                  </div>
                  <Badge className={`${s.color} border`}>{s.label}</Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
