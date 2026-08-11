'use client'

// =====================================================================
// VUES PHASE 4 — Push Settings, Proctored Exam, PDF Upload, Stripe/NatCash
// =====================================================================

import { useState, useEffect, useRef } from 'react'
import { useAppStore, navigate } from '@/lib/store'
import { apiFetch } from './views'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Bell, BellRing, Mic, Volume2, Square, Loader2, Camera, CameraOff,
  Maximize2, Minimize2, AlertTriangle, Shield, ShieldCheck, ShieldAlert,
  Upload, FileText, Sparkles, CreditCard, Smartphone, Crown,
  CheckCircle2, XCircle, ExternalLink, BookOpen, Lock, Eye,
} from 'lucide-react'
import { usePushNotifications } from '@/hooks/use-push'
import { useProctor } from '@/hooks/use-proctor'
import { toast } from 'sonner'

// =====================================================================
// PUSH SETTINGS — Activer les notifications push
// =====================================================================
export function PushSettingsView() {
  const { user } = useAppStore()
  const push = usePushNotifications()
  const [broadcastTitle, setBroadcastTitle] = useState('')
  const [broadcastBody, setBroadcastBody] = useState('')
  const [broadcasting, setBroadcasting] = useState(false)

  async function sendBroadcast() {
    if (!broadcastTitle || !broadcastBody) return
    setBroadcasting(true)
    try {
      const res = await apiFetch('/api/push/send', {
        method: 'POST',
        body: JSON.stringify({
          broadcast: true,
          title: broadcastTitle,
          body: broadcastBody,
        }),
      })
      toast.success(`Diffusion envoyée : ${res.sent} reçus, ${res.failed} échoués`)
      setBroadcastTitle('')
      setBroadcastBody('')
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setBroadcasting(false)
    }
  }

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN'

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
          <Bell className="h-8 w-8 text-emerald-600" />
          Notifications Push
        </h1>
        <p className="text-slate-500 mt-2">Recevez des notifications sur votre navigateur ou téléphone.</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {push.isSubscribed ? <BellRing className="h-5 w-5 text-emerald-600" /> : <Bell className="h-5 w-5" />}
            Mon abonnement
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!push.isSupported ? (
            <div className="text-center py-6">
              <AlertTriangle className="h-10 w-10 mx-auto mb-2 text-amber-500" />
              <p className="text-sm text-slate-600">Votre navigateur ne supporte pas les notifications push.</p>
              <p className="text-xs text-slate-400 mt-1">Essayez Chrome, Edge, ou Firefox récent.</p>
            </div>
          ) : !push.vapidKeyAvailable ? (
            <div className="text-center py-6">
              <AlertTriangle className="h-10 w-10 mx-auto mb-2 text-amber-500" />
              <p className="text-sm text-slate-600">Notifications push non configurées sur le serveur.</p>
              <p className="text-xs text-slate-400 mt-1">L'admin doit générer les clés VAPID (voir .env).</p>
            </div>
          ) : push.isSubscribed ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <p className="text-sm text-emerald-800">Vous êtes abonné aux notifications !</p>
              </div>
              <Button onClick={push.sendTest} disabled={push.loading} variant="outline" className="w-full">
                {push.loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <BellRing className="h-4 w-4 mr-2" />}
                Envoyer une notification test
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Activez les notifications pour recevoir :
              </p>
              <ul className="text-sm space-y-1 text-slate-700">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Résultats d'examens</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Nouveaux cours publiés</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Bulletins disponibles</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Messages de l'école</li>
              </ul>
              <Button onClick={push.subscribe} disabled={push.loading} className="w-full bg-emerald-600 hover:bg-emerald-700">
                {push.loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Bell className="h-4 w-4 mr-2" />}
                Activer les notifications
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {isAdmin && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-500" />
              Diffusion (Admin)
            </CardTitle>
            <CardDescription>Envoyer une notification à tous les utilisateurs abonnés.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <Label>Titre</Label>
                <Input value={broadcastTitle} onChange={(e) => setBroadcastTitle(e.target.value)} placeholder="Ex: Nouveau cours disponible" />
              </div>
              <div>
                <Label>Message</Label>
                <Textarea value={broadcastBody} onChange={(e) => setBroadcastBody(e.target.value)} placeholder="Ex: Le cours sur la Révolution haïtienne est en ligne..." className="min-h-[100px]" />
              </div>
              <Button onClick={sendBroadcast} disabled={broadcasting || !broadcastTitle || !broadcastBody} className="w-full">
                {broadcasting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Bell className="h-4 w-4 mr-2" />}
                Diffuser
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="mt-6 bg-blue-50 border-blue-200">
        <CardContent className="p-4 text-sm text-blue-900">
          <p className="font-semibold mb-2">📱 Notifications sur mobile ?</p>
          <p>Installez la PWA sur votre téléphone (bouton "Installer l'app") — les notifications push fonctionnent aussi sur mobile Android et iPhone via le navigateur.</p>
        </CardContent>
      </Card>
    </div>
  )
}

// =====================================================================
// PROCTORED EXAM VIEW — Mode examen surveillé
// =====================================================================
export function ProctoredExamView() {
  const { params } = useAppStore()
  const examId = params.examId
  const [phase, setPhase] = useState<'intro' | 'setup' | 'exam' | 'terminated'>('intro')
  const [examData, setExamData] = useState<any>(null)
  const [proctorSessionId, setProctorSessionId] = useState<string | null>(null)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<any>(null)

  const proctor = useProctor({
    proctorSessionId: proctorSessionId || undefined,
    enabled: phase === 'exam',
  })

  useEffect(() => {
    if (!examId) {
      navigate('exam_list')
      return
    }
    apiFetch(`/api/exam/start?examId=${examId}`)
      .then((data) => {
        setExamData(data)
        setLoading(false)
      })
      .catch((e) => {
        toast.error(e.message)
        navigate('exam_list')
      })
  }, [examId])

  // Watch for termination
  useEffect(() => {
    if (proctor.terminated && phase === 'exam') {
      setPhase('terminated')
    }
  }, [proctor.terminated, phase])

  async function startProctoring() {
    if (!examData?.attemptId) return
    try {
      const res = await apiFetch('/api/proctor/start', {
        method: 'POST',
        body: JSON.stringify({ examAttemptId: examData.attemptId }),
      })
      setProctorSessionId(res.proctorSession.id)
      setPhase('setup')
    } catch (e: any) {
      toast.error(e.message)
    }
  }

  async function beginExam() {
    // Start webcam
    const webcamOk = await proctor.startWebcam()
    if (!webcamOk) {
      toast.error('Webcam requise pour le mode proctored')
      return
    }
    // Enter fullscreen
    await proctor.enterFullscreen()
    setPhase('exam')
  }

  async function submitExam() {
    setSubmitting(true)
    try {
      // End proctoring
      if (proctorSessionId) {
        await apiFetch('/api/proctor/end', {
          method: 'POST',
          body: JSON.stringify({ proctorSessionId, status: 'completed' }),
        })
      }
      proctor.stopWebcam()
      proctor.exitFullscreen()

      const formatted = Object.entries(answers).map(([eqId, ans]) => ({ examQuestionId: eqId, answer: ans }))
      const res = await apiFetch('/api/exam/submit', {
        method: 'POST',
        body: JSON.stringify({ attemptId: examData.attemptId, answers: formatted }),
      })
      setResult(res)
      toast.success(`Examen soumis ! Score: ${res.percentage}%`)
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="container py-8 text-center">Chargement...</div>

  if (result) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="mb-6">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Examen terminé</CardTitle>
            <CardDescription>Score : {result.percentage}%</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-5xl font-bold text-emerald-600 mb-2">{result.percentage}%</div>
            <p className="text-slate-600">{result.score}/{result.maxScore} points</p>
            <Badge variant="outline" className="mt-3">Mode surveillé : {proctor.violations.length} violations</Badge>
          </CardContent>
        </Card>
        <Button onClick={() => navigate('exam_list')} className="w-full">Retour aux examens</Button>
      </div>
    )
  }

  // Intro
  if (phase === 'intro') {
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="mb-6 bg-red-50 border-red-200">
          <CardContent className="p-4 flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-red-900">
              <p className="font-semibold mb-1">Mode Examen Surveillé</p>
              <p>Cet examen est surveillé. Votre webcam, votre écran, et vos actions seront enregistrés.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{examData?.exam?.title}</CardTitle>
            <CardDescription>{examData?.exam?.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mb-6">
              <h3 className="font-semibold flex items-center gap-2"><Shield className="h-5 w-5 text-emerald-600" /> Règles de surveillance</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2"><Camera className="h-4 w-4 mt-0.5 text-slate-400" /> Webcam requise (vous serez filmé pendant l'examen)</li>
                <li className="flex items-start gap-2"><Maximize2 className="h-4 w-4 mt-0.5 text-slate-400" /> Plein écran obligatoire</li>
                <li className="flex items-start gap-2"><Eye className="h-4 w-4 mt-0.5 text-slate-400" /> Pas de changement d'onglet (détecté)</li>
                <li className="flex items-start gap-2"><Lock className="h-4 w-4 mt-0.5 text-slate-400" /> Copier-coller interdit (bloqué)</li>
                <li className="flex items-start gap-2"><XCircle className="h-4 w-4 mt-0.5 text-red-500" /> 5+ violations → examen signalé</li>
                <li className="flex items-start gap-2"><XCircle className="h-4 w-4 mt-0.5 text-red-500" /> 10+ violations → examen terminé</li>
              </ul>
            </div>
            <Button onClick={startProctoring} className="w-full bg-emerald-600 hover:bg-emerald-700">
              <ShieldCheck className="h-4 w-4 mr-2" /> Accepter et démarrer la surveillance
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Setup — request webcam + fullscreen
  if (phase === 'setup') {
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Camera className="h-5 w-5 text-emerald-600" /> Préparation de la surveillance</CardTitle>
            <CardDescription>Vérifiez votre webcam et activez le plein écran.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-slate-50 text-center">
                <video ref={proctor.videoRef} autoPlay muted playsInline className="mx-auto rounded-lg" style={{ width: 320, height: 240 }} />
                <p className="text-xs text-slate-500 mt-2">
                  Statut webcam : {proctor.webcamActive ? <span className="text-emerald-600 font-semibold">Active</span> : <span className="text-amber-600">En attente</span>}
                </p>
              </div>
              <div className="space-y-2">
                <Button onClick={beginExam} className="w-full bg-emerald-600 hover:bg-emerald-700">
                  <Maximize2 className="h-4 w-4 mr-2" /> Démarrer l'examen en plein écran
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Terminated by proctoring
  if (phase === 'terminated') {
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="bg-red-50 border-red-300">
          <CardHeader className="text-center">
            <ShieldAlert className="h-16 w-16 text-red-600 mx-auto mb-3" />
            <CardTitle className="text-2xl text-red-700">Examen terminé</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-slate-700 mb-4">
              Votre examen a été automatiquement terminé en raison d'un nombre excessif de violations ({proctor.violations.length}).
            </p>
            <p className="text-sm text-slate-500 mb-6">Contactez votre enseignant si vous pensez qu'il s'agit d'une erreur.</p>
            <Button onClick={() => navigate('exam_list')} variant="outline">Retour</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Exam phase
  const questions = examData?.questions || []
  const currentQ = questions[currentIdx]
  const warningCount = proctor.violations.length

  return (
    <div className="min-h-screen flex flex-col">
      {/* Proctor banner */}
      <div className={`sticky top-0 z-40 px-4 py-2 ${warningCount >= 5 ? 'bg-red-600' : warningCount > 0 ? 'bg-amber-500' : 'bg-emerald-600'} text-white`}>
        <div className="container mx-auto max-w-5xl flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Shield className="h-4 w-4" />
            <span className="font-semibold">Mode Surveillé</span>
            <span>•</span>
            <span>{warningCount} violation{warningCount !== 1 ? 's' : ''}</span>
            {warningCount >= 5 && <Badge className="ml-2 bg-white text-red-700">Signalé</Badge>}
          </div>
          <div className="flex items-center gap-2">
            <Camera className="h-4 w-4" />
            <span className="text-xs">{proctor.webcamActive ? 'Webcam active' : 'Webcam off'}</span>
          </div>
        </div>
        {proctor.lastWarning && (
          <div className="text-xs bg-red-800 px-4 py-1 mt-1">
            ⚠ {proctor.lastWarning}
          </div>
        )}
      </div>

      {/* Webcam preview (small) */}
      <div className="fixed bottom-4 right-4 z-30 hidden md:block">
        <video ref={proctor.videoRef} autoPlay muted playsInline className="w-32 h-24 rounded-lg border-2 border-emerald-500 shadow-lg" />
      </div>

      {/* Exam content */}
      <div className="container mx-auto px-4 py-6 max-w-3xl flex-1">
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="font-semibold">{examData?.exam?.title}</h2>
                <p className="text-xs text-slate-500">Question {currentIdx + 1} sur {questions.length}</p>
              </div>
            </div>
            <Progress value={((currentIdx + 1) / questions.length) * 100} className="h-2" />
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
                        isSelected ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:bg-slate-50'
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
            <Button variant="outline" disabled={currentIdx === 0} onClick={() => setCurrentIdx((i) => i - 1)}>← Précédent</Button>
            {currentIdx < questions.length - 1 ? (
              <Button onClick={() => setCurrentIdx((i) => i + 1)} className="bg-emerald-600 hover:bg-emerald-700">Suivant →</Button>
            ) : (
              <Button onClick={submitExam} disabled={submitting} className="bg-emerald-600 hover:bg-emerald-700">
                {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                Soumettre
              </Button>
            )}
          </CardFooter>
        </Card>

        {/* Violations log */}
        {proctor.violations.length > 0 && (
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Violations détectées ({proctor.violations.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-32">
                <ul className="text-xs space-y-1">
                  {proctor.violations.map((v, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <XCircle className="h-3 w-3 text-red-500 mt-0.5" />
                      <span><strong>{v.type}</strong> — {new Date(v.timestamp).toLocaleTimeString('fr-FR')}</span>
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

// Simple Progress component if not available
function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={`bg-slate-200 rounded-full overflow-hidden ${className || ''}`}>
      <div className="bg-emerald-500 h-full transition-all" style={{ width: `${value}%` }} />
    </div>
  )
}

// =====================================================================
// PDF UPLOAD TAB — Intégré dans RAG Admin
// =====================================================================
export function RagPdfUploadTab() {
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState('')
  const [source, setSource] = useState('MENFP')
  const [levelCode, setLevelCode] = useState('9AF')
  const [subjectCode, setSubjectCode] = useState('MATH')
  const [isOfficial, setIsOfficial] = useState(true)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  async function upload() {
    if (!file || !title) {
      toast.error('Fichier et titre requis')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('title', title)
      formData.append('source', source)
      formData.append('levelCode', levelCode)
      formData.append('subjectCode', subjectCode)
      formData.append('isOfficial', String(isOfficial))
      formData.append('language', 'fr')

      const res = await fetch('/api/rag/upload-pdf', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Erreur')
      setResult(data)
      toast.success(data.message)
      setFile(null)
      setTitle('')
      if (inputRef.current) inputRef.current.value = ''
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5 text-emerald-600" />
          Importer un PDF ou une image (OCR)
        </CardTitle>
        <CardDescription>
          Téléchargez un PDF (avec ou sans couche texte) ou une image. Le texte est extrait automatiquement.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Fichier (PDF, PNG, JPG) *</Label>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
            />
            {file && (
              <p className="text-xs text-slate-500">
                {file.name} — {(file.size / 1024).toFixed(1)} KB
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Titre *</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex: Programme MENFP Math 9e AF" />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Source</Label>
              <Input value={source} onChange={(e) => setSource(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Niveau</Label>
              <Select value={levelCode} onValueChange={setLevelCode}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {['1AF', '2AF', '3AF', '4AF', '5AF', '6AF', '7AF', '8AF', '9AF', 'NS1', 'NS2', 'NS3', 'NS4'].map(l => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Matière</Label>
              <Select value={subjectCode} onValueChange={setSubjectCode}>
                <SelectTrigger><SelectValue /></SelectTrigger>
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
            <div className="space-y-2">
              <Label>Document officiel ?</Label>
              <div className="flex items-center gap-2 p-2 rounded border">
                <Switch checked={isOfficial} onCheckedChange={setIsOfficial} id="pdf-official" />
                <Label htmlFor="pdf-official" className="text-sm cursor-pointer">Oui (MENFP)</Label>
              </div>
            </div>
          </div>

          <Button onClick={upload} disabled={loading || !file || !title} className="w-full bg-emerald-600 hover:bg-emerald-700">
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> OCR + Indexation...</> : <><Upload className="h-4 w-4 mr-2" /> Télécharger et indexer</>}
          </Button>

          {result && (
            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <p className="font-semibold text-emerald-800">✓ {result.message}</p>
              <div className="mt-2 text-xs text-emerald-700 space-y-1">
                <p>Méthode d'extraction : <Badge variant="outline">{result.method}</Badge></p>
                <p>Caractères extraits : {result.extractedTextLength}</p>
                <p>Chunks créés : {result.chunkCount}</p>
                {result.confidence && <p>Confiance OCR : {Math.round(result.confidence)}%</p>}
              </div>
            </div>
          )}

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-3 text-xs text-blue-900">
              <p className="font-semibold mb-1">💡 Comment ça marche ?</p>
              <ul className="space-y-1 list-disc pl-4">
                <li><strong>PDF avec couche texte</strong> : extraction via pdf-parse (rapide)</li>
                <li><strong>PDF scanné / image</strong> : OCR via Tesseract.js (langue fra+eng)</li>
                <li>Le texte extrait est ensuite découpé en chunks et indexé pour le RAG</li>
                <li>Les professeurs IA peuvent alors citer ces documents dans leurs réponses</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  )
}
