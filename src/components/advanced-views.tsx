'use client'

// =====================================================================
// VUES AVANCÉES — RAG Admin, Pricing, Voice Demo
// =====================================================================

import { useState, useEffect, useRef } from 'react'
import { useAppStore, navigate, t } from '@/lib/store'
import { apiFetch } from './views'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import {
  Upload, FileText, Search, Sparkles, Database, Mic, Volume2, Square,
  Loader2, CheckCircle2, XCircle, Crown, CreditCard, Smartphone, Building2,
  BookOpen, Bot, AlertCircle,
} from 'lucide-react'
import { useSpeechSynthesis, useSpeechRecognition } from '@/hooks/use-voice'
import { toast } from 'sonner'

// =====================================================================
// RAG ADMIN — Upload + Search documents MENFP
// =====================================================================
import { RagPdfUploadTab } from '@/components/phase4-views'

export function RagAdminView() {
  const [tab, setTab] = useState('upload')

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
          <Database className="h-8 w-8 text-emerald-600" />
          RAG — Documents pédagogiques
        </h1>
        <p className="text-slate-500 mt-2">
          Importez et recherchez les programmes officiels du MENFP, anciens examens, et documents pédagogiques.
          Les professeurs IA utilisent ces sources pour répondre aux élèves.
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="upload"><Upload className="h-4 w-4 mr-2 inline" /> Texte</TabsTrigger>
          <TabsTrigger value="pdf"><FileText className="h-4 w-4 mr-2 inline" /> PDF/OCR</TabsTrigger>
          <TabsTrigger value="search"><Search className="h-4 w-4 mr-2 inline" /> Rechercher</TabsTrigger>
          <TabsTrigger value="list"><FileText className="h-4 w-4 mr-2 inline" /> Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-4">
          <RagUploadTab />
        </TabsContent>
        <TabsContent value="pdf" className="mt-4">
          <RagPdfUploadTab />
        </TabsContent>
        <TabsContent value="search" className="mt-4">
          <RagSearchTab />
        </TabsContent>
        <TabsContent value="list" className="mt-4">
          <RagListTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function RagUploadTab() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [source, setSource] = useState('MENFP')
  const [sourceUrl, setSourceUrl] = useState('')
  const [levelCode, setLevelCode] = useState('9AF')
  const [subjectCode, setSubjectCode] = useState('MATH')
  const [isOfficial, setIsOfficial] = useState(true)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  async function upload() {
    if (!title || !content || !source) {
      toast.error('Titre, contenu et source requis')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const res = await apiFetch('/api/rag/upload', {
        method: 'POST',
        body: JSON.stringify({
          title, content, source, sourceUrl,
          levelCode, subjectCode,
          isOfficial,
          year: new Date().getFullYear().toString(),
          language: 'fr',
        }),
      })
      setResult(res)
      toast.success(res.message)
      setTitle(''); setContent('')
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
          Importer un document
        </CardTitle>
        <CardDescription>
          Collez le contenu d'un programme MENFP, d'un ancien examen, ou d'un document pédagogique.
          Il sera découpé en chunks et indexé pour la recherche.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Titre du document *</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex: Programme officiel MENFP — Mathématiques 9e AF" />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Source *</Label>
              <Input value={source} onChange={(e) => setSource(e.target.value)} placeholder="Ex: MENFP, École Haïtienne IA..." />
            </div>
            <div className="space-y-2">
              <Label>URL source (optionnel)</Label>
              <Input value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} placeholder="https://..." />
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
          </div>

          <div className="space-y-2">
            <Label>Contenu *</Label>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[300px] font-mono text-sm"
              placeholder="Collez ici le texte du programme officiel, du document pédagogique, etc..."
            />
            <p className="text-xs text-slate-500">{content.length} caractères — sera découpé en ~{Math.ceil(content.length / 500)} chunks</p>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-50">
            <Switch checked={isOfficial} onCheckedChange={setIsOfficial} id="official" />
            <Label htmlFor="official" className="text-sm cursor-pointer">
              Document officiel MENFP
              <span className="text-xs text-slate-500 ml-2">(priorité plus élevée dans les réponses du professeur IA)</span>
            </Label>
          </div>

          <Button onClick={upload} disabled={loading} className="w-full bg-emerald-600 hover:bg-emerald-700">
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Indexation...</> : <><Upload className="h-4 w-4 mr-2" /> Importer et indexer</>}
          </Button>

          {result && (
            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <p className="font-semibold text-emerald-800">✓ {result.message}</p>
              <p className="text-xs text-emerald-700 mt-1">ID: {result.documentId}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function RagSearchTab() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<any[]>([])

  async function search() {
    if (!query.trim()) return
    setLoading(true)
    try {
      const res = await apiFetch('/api/rag/search', {
        method: 'POST',
        body: JSON.stringify({ query, limit: 5 }),
      })
      setResults(res.chunks || [])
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
          <Search className="h-5 w-5 text-emerald-600" />
          Tester la recherche RAG
        </CardTitle>
        <CardDescription>
          Tapez une question pour voir quels chunks sont récupérés.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search()}
            placeholder="Ex: Qui était Toussaint Louverture ? Quel est le programme de 9e AF ?"
          />
          <Button onClick={search} disabled={loading} className="bg-emerald-600 hover:bg-emerald-700">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>

        {results.length === 0 && !loading && (
          <div className="mt-8 text-center text-slate-500">
            <Search className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="text-sm">Lancez une recherche pour voir les chunks pertinents</p>
          </div>
        )}

        <div className="mt-4 space-y-3">
          {results.map((r, i) => (
            <div key={i} className={`p-3 rounded-lg border ${r.isOfficial ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{r.documentTitle}</span>
                <div className="flex items-center gap-2">
                  {r.isOfficial && <Badge className="bg-emerald-100 text-emerald-700">Officiel</Badge>}
                  <Badge variant="outline">Score: {r.score}</Badge>
                </div>
              </div>
              <p className="text-xs text-slate-700 whitespace-pre-wrap">{r.text}</p>
              <p className="text-xs text-slate-500 mt-2">Source : {r.source}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function RagListTab() {
  const [docs, setDocs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/rag/upload').then((data) => {
      setDocs(data.documents || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></div>

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Documents indexés ({docs.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px]">
          <div className="space-y-3 pr-3">
            {docs.map((d) => (
              <div key={d.id} className="p-3 rounded-lg border">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{d.title}</p>
                    <p className="text-xs text-slate-500 mt-1">{d.source} • {d.levelCode} • {d.subjectCode}</p>
                    <div className="flex gap-2 mt-2">
                      {d.isOfficial && <Badge className="bg-emerald-100 text-emerald-700">Officiel</Badge>}
                      <Badge variant="outline">{d.pages} pages</Badge>
                      {d.year && <Badge variant="outline">{d.year}</Badge>}
                    </div>
                  </div>
                  <Badge variant="outline">{new Date(d.uploadedAt).toLocaleDateString('fr-FR')}</Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

// =====================================================================
// PRICING — Plans + Checkout
// =====================================================================
export function PricingView() {
  const [plans, setPlans] = useState<any[]>([])
  const [providers, setProviders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState<any>(null)
  const [selectedProvider, setSelectedProvider] = useState('natcash')
  const [currency, setCurrency] = useState('HTG')
  const [checkoutResult, setCheckoutResult] = useState<any>(null)
  const [processing, setProcessing] = useState(false)
  const [currentSubscription, setCurrentSubscription] = useState<any>(null)

  useEffect(() => {
    Promise.all([
      apiFetch('/api/payment/plans'),
      apiFetch('/api/payment/checkout'),
      apiFetch('/api/payment/subscription').catch(() => ({ subscription: null })),
    ]).then(([plansData, providersData, subData]) => {
      setPlans(plansData.plans || [])
      setProviders(providersData.providers || [])
      setCurrentSubscription(subData.subscription)
      setLoading(false)
    })
  }, [])

  async function startCheckout(plan: any) {
    setSelectedPlan(plan)
    setCheckoutResult(null)
  }

  async function confirmCheckout() {
    if (!selectedPlan || !selectedProvider) return
    setProcessing(true)
    setCheckoutResult(null)
    try {
      // Use real Stripe checkout if Stripe is selected and configured
      if (selectedProvider === 'stripe') {
        try {
          const res = await apiFetch('/api/payment/stripe/checkout', {
            method: 'POST',
            body: JSON.stringify({ planCode: selectedPlan.code }),
          })
          // Redirect to Stripe Checkout
          if (res.url) {
            window.location.href = res.url
            return
          }
          // If demo mode (Stripe not configured), fall back to mock
          setCheckoutResult({
            ...res,
            instructions: 'Mode démo : Stripe non configuré. Cliquez sur "Confirmer" pour simuler.',
          })
          toast.success('Paiement initié (mode démo)')
        } catch (e: any) {
          // If Stripe is not configured, fall back to generic checkout
          const res = await apiFetch('/api/payment/checkout', {
            method: 'POST',
            body: JSON.stringify({
              planCode: selectedPlan.code,
              providerCode: selectedProvider,
              currency,
            }),
          })
          setCheckoutResult(res)
          toast.success('Paiement initié (mode démo)')
        }
      } else if (selectedProvider === 'natcash') {
        // Use NatCash API
        const res = await apiFetch('/api/payment/natcash/initiate', {
          method: 'POST',
          body: JSON.stringify({
            planCode: selectedPlan.code,
            userPhone: undefined,
          }),
        })
        setCheckoutResult({
          ...res,
          providerTxId: res.natcashTxId,
          amount: selectedPlan.priceHTG,
          currency: 'HTG',
          instructions: res.instructions,
        })
        toast.success(res.isDemo ? 'Paiement initié (mode démo NatCash)' : 'Demande envoyée à NatCash')
      } else {
        // Generic checkout for other providers (mock)
        const res = await apiFetch('/api/payment/checkout', {
          method: 'POST',
          body: JSON.stringify({
            planCode: selectedPlan.code,
            providerCode: selectedProvider,
            currency,
          }),
        })
        setCheckoutResult(res)
        toast.success('Paiement initié')
      }
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setProcessing(false)
    }
  }

  async function confirmPayment() {
    if (!checkoutResult) return
    setProcessing(true)
    try {
      const res = await apiFetch('/api/payment/confirm', {
        method: 'POST',
        body: JSON.stringify({
          paymentId: checkoutResult.paymentId,
          providerTxId: checkoutResult.providerTxId,
        }),
      })
      if (res.success) {
        toast.success(res.message)
        setCheckoutResult(null)
        setSelectedPlan(null)
        // Refresh subscription
        const sub = await apiFetch('/api/payment/subscription')
        setCurrentSubscription(sub.subscription)
      } else {
        toast.error(res.message)
      }
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setProcessing(false)
    }
  }

  if (loading) return <div className="container py-8 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
          💎 Nos formules
        </h1>
        <p className="text-slate-500">Choisissez la formule adaptée à vos besoins. Annulation à tout moment.</p>
      </div>

      {currentSubscription && (
        <Card className="mb-6 bg-emerald-50 border-emerald-200">
          <CardContent className="p-4 flex items-center gap-3">
            <Crown className="h-6 w-6 text-emerald-600" />
            <div className="flex-1">
              <p className="font-semibold text-emerald-900">Abonnement actuel : {currentSubscription.planName}</p>
              <p className="text-xs text-emerald-700">
                Valable jusqu'au {new Date(currentSubscription.currentPeriodEnd).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {plans.map((plan) => {
          const isFree = plan.priceHTG === 0
          const isYearly = plan.interval === 'year'
          const popular = plan.code === 'premium_yearly'
          return (
            <Card
              key={plan.id}
              className={`relative ${popular ? 'border-emerald-500 ring-2 ring-emerald-200' : ''} ${selectedPlan?.id === plan.id ? 'ring-2 ring-emerald-400' : ''}`}
            >
              {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs px-3 py-1 rounded-full">
                  Recommandé
                </div>
              )}
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {plan.code === 'free' ? <BookOpen className="h-5 w-5" /> :
                   plan.code.includes('family') ? <Users className="h-5 w-5" /> :
                   plan.code.includes('school') ? <Building2 className="h-5 w-5" /> :
                   <Crown className="h-5 w-5" />}
                  {plan.name}
                </CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{plan.priceHTG} HTG</span>
                  <span className="text-slate-500"> / {plan.interval === 'year' ? 'an' : 'mois'}</span>
                  <div className="text-xs text-slate-500 mt-1">≈ ${plan.priceUSD} USD</div>
                </div>
                <ul className="space-y-2 text-sm">
                  {JSON.parse(plan.features || '[]').slice(0, 6).map((f: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{f.replace(/access:|parent_|admin_|teacher_|max_|export_|priority_/g, '').replace(/_/g, ' ')}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className={`w-full ${isFree ? '' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                  variant={isFree ? 'outline' : 'default'}
                  onClick={() => startCheckout(plan)}
                  disabled={isFree}
                >
                  {isFree ? 'Plan actuel' : 'Choisir'}
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      {/* Checkout Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Paiement — {selectedPlan.name}</CardTitle>
              <CardDescription>
                Montant : {currency === 'HTG' ? selectedPlan.priceHTG : selectedPlan.priceUSD} {currency}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!checkoutResult ? (
                <>
                  <div className="space-y-4">
                    <div>
                      <Label>Devise</Label>
                      <Select value={currency} onValueChange={setCurrency}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="HTG">🇭🇹 Gourdes (HTG)</SelectItem>
                          <SelectItem value="USD">🇺🇸 Dollars (USD)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Méthode de paiement</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {providers.map((p) => (
                          <button
                            key={p.code}
                            onClick={() => setSelectedProvider(p.code)}
                            className={`p-3 rounded-lg border-2 text-left transition ${selectedProvider === p.code ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:bg-slate-50'}`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{p.icon}</span>
                              <div>
                                <p className="text-sm font-medium">{p.name}</p>
                                <p className="text-xs text-slate-500 capitalize">{p.type.replace('_', ' ')}</p>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-6">
                    <Button variant="outline" onClick={() => setSelectedPlan(null)} className="flex-1">Annuler</Button>
                    <Button onClick={confirmCheckout} disabled={processing} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                      {processing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                      Payer {currency === 'HTG' ? selectedPlan.priceHTG : selectedPlan.priceUSD} {currency}
                    </Button>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                    <div className="flex items-start gap-2">
                      <Smartphone className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-amber-900">
                        <p className="font-semibold mb-1">Instructions de paiement</p>
                        <p className="mb-3">{checkoutResult.instructions}</p>
                        <p className="text-xs">ID de transaction : <code className="bg-white px-1 rounded">{checkoutResult.providerTxId}</code></p>
                        <p className="text-xs">Montant : {checkoutResult.amount} {checkoutResult.currency}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 rounded bg-blue-50 border border-blue-200 text-xs text-blue-900">
                    💡 <strong>Mode démo :</strong> Cliquez sur « Confirmer » pour simuler la validation du paiement.
                    En production, c'est le provider (NatCash/MonCash/Stripe) qui notifie automatiquement.
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setCheckoutResult(null)} className="flex-1">Retour</Button>
                    <Button onClick={confirmPayment} disabled={processing} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                      {processing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                      Confirmer le paiement
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

function Users(props: any) {
  return <></>
}

// =====================================================================
// VOICE DEMO — Test IA vocale
// =====================================================================
export function VoiceDemoView() {
  const [input, setInput] = useState('')
  const [aiReply, setAiReply] = useState('')
  const [loading, setLoading] = useState(false)
  const [teacher, setTeacher] = useState('MATH')

  const synthesis = useSpeechSynthesis()
  const recognition = useSpeechRecognition({
    lang: 'fr-FR',
    onResult: (transcript, isFinal) => {
      if (isFinal) {
        setInput((prev) => prev + transcript)
      }
    },
  })

  async function askVoice() {
    if (!input.trim()) return
    setLoading(true)
    setAiReply('')
    try {
      const res = await apiFetch('/api/ai/tutor', {
        method: 'POST',
        body: JSON.stringify({
          teacherCode: teacher,
          messages: [{ role: 'user', content: input }],
          context: { mode: 'tutor', lang: 'fr' },
        }),
      })
      setAiReply(res.reply)
      // Auto-play audio
      synthesis.speak(res.reply, { lang: 'fr-FR', rate: 0.95 })
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  const teachers = [
    { code: 'MATH', name: 'Mathématiques', icon: '➗' },
    { code: 'FR', name: 'Français', icon: '📖' },
    { code: 'KRE', name: 'Kreyòl', icon: '🇭🇹' },
    { code: 'HIST', name: 'Histoire', icon: '🏛️' },
    { code: 'PHILO', name: 'Philosophie', icon: '💭' },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2 mb-2">
          <Mic className="h-8 w-8 text-emerald-600" />
          IA Vocale
        </h1>
        <p className="text-slate-500">Posez vos questions à voix haute, écoutez les réponses du professeur IA.</p>
      </div>

      {!synthesis.isSupported && (
        <Card className="mb-4 bg-amber-50 border-amber-200">
          <CardContent className="p-3 text-sm text-amber-800 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>Votre navigateur ne supporte pas la synthèse vocale. Essayez Chrome, Edge, ou Safari récent.</span>
          </CardContent>
        </Card>
      )}

      {/* Teacher selection */}
      <div className="mb-4 flex gap-2 overflow-x-auto">
        {teachers.map((t) => (
          <button
            key={t.code}
            onClick={() => setTeacher(t.code)}
            className={`px-3 py-2 rounded-lg border-2 whitespace-nowrap text-sm ${teacher === t.code ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200'}`}
          >
            {t.icon} {t.name}
          </button>
        ))}
      </div>

      {/* Voice input */}
      <Card className="mb-4">
        <CardHeader>
          <CardTitle className="text-lg">🎤 Posez votre question</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Cliquez sur le micro pour parler, ou tapez votre question..."
            className="min-h-[100px] mb-3"
          />
          <div className="flex gap-2 items-center">
            <Button
              variant={recognition.isListening ? 'destructive' : 'outline'}
              onClick={recognition.isListening ? recognition.stop : recognition.start}
              disabled={!recognition.isSupported}
            >
              {recognition.isListening ? <><Square className="h-4 w-4 mr-2" /> Arrêter</> : <><Mic className="h-4 w-4 mr-2" /> Parler</>}
            </Button>
            <Button onClick={askVoice} disabled={loading || !input.trim()} className="bg-emerald-600 hover:bg-emerald-700 flex-1">
              {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              {loading ? 'Réflexion...' : 'Demander au Prof IA'}
            </Button>
          </div>
          {recognition.interimTranscript && (
            <p className="text-xs text-slate-500 mt-2 italic">En cours : {recognition.interimTranscript}</p>
          )}
        </CardContent>
      </Card>

      {/* AI Reply */}
      {aiReply && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2"><Bot className="h-5 w-5 text-emerald-600" /> Professeur IA répond</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => synthesis.isSpeaking ? synthesis.stop() : synthesis.speak(aiReply, { lang: 'fr-FR' })}
              >
                {synthesis.isSpeaking ? <><Square className="h-3 w-3 mr-1" /> Stop</> : <><Volume2 className="h-3 w-3 mr-1" /> Écouter</>}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-slate dark:prose-invert max-w-none whitespace-pre-wrap text-slate-700">
              {aiReply}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="mt-6 bg-emerald-50 border-emerald-200">
        <CardContent className="p-4 text-sm text-emerald-900">
          <p className="font-semibold mb-2">💡 Comment ça marche ?</p>
          <ul className="space-y-1 text-xs">
            <li>1. Cliquez sur le micro et parlez (autorisation requise)</li>
            <li>2. Votre voix est transmise en texte au professeur IA</li>
            <li>3. La réponse est lue à voix haute automatiquement</li>
            <li>4. Vous pouvez relire la réponse avec le bouton "Écouter"</li>
            <li>5. Le RAG cherche dans les documents MENFP pour des réponses basées sur les sources</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
