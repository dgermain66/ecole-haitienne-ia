'use client'

// =====================================================================
// VUES DÉMO — Accès démo et gestion admin des codes
// =====================================================================

import { useState, useEffect } from 'react'
import { useAppStore, navigate } from '@/lib/store'
import { apiFetch } from './views'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Phone, Key, Clock, CheckCircle2, XCircle, AlertCircle, Sparkles,
  Loader2, Copy, Ban, Plus, Users, Calendar, TrendingUp, Lock,
  ExternalLink, Crown, PhoneCall,
} from 'lucide-react'
import { toast } from 'sonner'

// =====================================================================
// DEMO ACCESS — Page pour entrer un code démo
// =====================================================================
export function DemoAccessView() {
  const { user } = useAppStore()
  const [code, setCode] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [verification, setVerification] = useState<any>(null)
  const [consuming, setConsuming] = useState(false)
  const [demoStatus, setDemoStatus] = useState<any>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    apiFetch('/api/demo/status').then(setDemoStatus).catch(() => {})
    if (user) {
      apiFetch('/api/demo/consume').then(setDemoStatus).catch(() => {})
    }
  }, [user])

  async function verify() {
    if (!code.trim()) return
    setVerifying(true)
    setVerification(null)
    try {
      const res = await apiFetch('/api/demo/verify', {
        method: 'POST',
        body: JSON.stringify({ code: code.trim() }),
      })
      setVerification(res)
      if (res.valid) {
        toast.success(`Code valide ! ${res.daysRemaining} jours restants`)
      } else {
        toast.error(res.reason || 'Code invalide')
      }
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setVerifying(false)
    }
  }

  async function consume() {
    if (!user) {
      toast.error('Vous devez créer un compte d\'abord')
      navigate('register')
      return
    }
    setConsuming(true)
    try {
      const res = await apiFetch('/api/demo/consume', {
        method: 'POST',
        body: JSON.stringify({ code: code.trim() }),
      })
      if (res.success) {
        toast.success('Accès démo activé ! Profitez de 7 jours d\'exploration.')
        navigate('student_dashboard')
      } else {
        toast.error(res.error)
      }
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setConsuming(false)
    }
  }

  function copyPhone() {
    navigator.clipboard.writeText(demoStatus?.phoneNumber || '+509 3994-7674')
    setCopied(true)
    toast.success('Numéro copié !')
    setTimeout(() => setCopied(false), 2000)
  }

  // If user already has active demo
  if (demoStatus?.hasAccess) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="bg-emerald-50 border-emerald-300">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <CardTitle className="text-2xl text-emerald-800">Accès démo actif !</CardTitle>
            <CardDescription className="text-emerald-700">
              Vous avez accès à la plateforme jusqu'au {new Date(demoStatus.expiresAt).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-emerald-700">{demoStatus.daysRemaining}</div>
              <p className="text-sm text-emerald-600">jour{demoStatus.daysRemaining !== 1 ? 's' : ''} restant{demoStatus.daysRemaining !== 1 ? 's' : ''}</p>
            </div>
            {demoStatus.daysRemaining <= 2 && (
              <div className="p-3 rounded-lg bg-amber-100 border border-amber-300 text-amber-800 text-sm mb-4">
                ⏰ Votre accès expire bientôt ! Passez à un plan payant pour continuer à utiliser la plateforme.
              </div>
            )}
            <Button onClick={() => navigate('student_dashboard')} className="w-full bg-emerald-600 hover:bg-emerald-700">
              Accéder à mon tableau de bord
            </Button>
            <Button onClick={() => navigate('pricing')} variant="outline" className="w-full mt-2">
              <Crown className="h-4 w-4 mr-2" /> Voir les plans payants
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-medium text-emerald-800 mb-4">
          <Sparkles className="h-3 w-3" /> Démo gratuite — 7 jours
        </div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-3">
          Essayez l'École Haïtienne IA
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto">
          Obtenez un accès gratuit de 7 jours pour explorer tous les cours, professeurs IA et examens.
        </p>
      </div>

      {/* Step 1: Call */}
      <Card className="mb-6 border-2 border-emerald-200">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white font-bold">1</div>
            <div>
              <CardTitle className="flex items-center gap-2">
                <PhoneCall className="h-5 w-5 text-emerald-600" />
                Appelez pour obtenir votre code
              </CardTitle>
              <CardDescription>Appelez le numéro ci-dessous pour recevoir un code unique</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-emerald-50">
            <div>
              <p className="text-xs text-emerald-700 mb-1">Numéro à appeler</p>
              <p className="text-2xl font-bold text-emerald-800 tracking-wide">
                {demoStatus?.phoneNumber || '+509 3994-7674'}
              </p>
            </div>
            <Button onClick={copyPhone} variant="outline" size="sm">
              {copied ? <CheckCircle2 className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
              {copied ? 'Copié !' : 'Copier'}
            </Button>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            📞 L'administrateur vous donnera un code à 8 caractères, lié à votre numéro de téléphone.
            Ce code est valable <strong>7 jours</strong> et ne peut être utilisé qu'<strong>une seule fois</strong>.
          </p>
        </CardContent>
      </Card>

      {/* Step 2: Create account */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white font-bold">2</div>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-emerald-600" />
                Créez votre compte
              </CardTitle>
              <CardDescription>Si vous n'en avez pas déjà un</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {user ? (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 text-emerald-800 text-sm">
              <CheckCircle2 className="h-5 w-5" />
              Connecté en tant que {user.firstName} {user.lastName}
            </div>
          ) : (
            <div className="flex gap-2">
              <Button onClick={() => navigate('register')} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                Créer un compte
              </Button>
              <Button onClick={() => navigate('login')} variant="outline" className="flex-1">
                Se connecter
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Step 3: Enter code */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white font-bold">3</div>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5 text-emerald-600" />
                Entrez votre code d'accès
              </CardTitle>
              <CardDescription>Le code à 8 caractères reçu par téléphone</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <Label htmlFor="demo-code">Code d'accès démo</Label>
              <Input
                id="demo-code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && verify()}
                placeholder="ABCD1234"
                className="text-center text-2xl font-mono tracking-widest"
                maxLength={8}
              />
            </div>

            {verification?.valid && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-semibold">Code valide !</p>
                </div>
                <p className="text-xs text-emerald-700 mt-1">
                  Expire dans {verification.daysRemaining} jour{verification.daysRemaining !== 1 ? 's' : ''} (le {new Date(verification.expiresAt).toLocaleDateString('fr-FR')})
                </p>
              </div>
            )}

            {verification && !verification.valid && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                <div className="flex items-center gap-2 text-red-800">
                  <XCircle className="h-5 w-5" />
                  <p className="font-semibold">Code invalide</p>
                </div>
                <p className="text-xs text-red-700 mt-1">{verification.reason}</p>
              </div>
            )}

            <div className="flex gap-2">
              <Button onClick={verify} disabled={verifying || code.length < 8} variant="outline" className="flex-1">
                {verifying ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Key className="h-4 w-4 mr-2" />}
                Vérifier
              </Button>
              <Button
                onClick={consume}
                disabled={consuming || !verification?.valid || !user}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
              >
                {consuming ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Activer l'accès
              </Button>
            </div>

            {!user && (
              <p className="text-xs text-amber-600 text-center">
                ⚠️ Vous devez créer un compte avant d'activer votre code
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* What you get */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">🎁 Ce que vous obtenez avec la démo</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {(demoStatus?.features || []).map((f: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t">
            <p className="text-xs text-slate-500 mb-2">⚠️ Restrictions en mode démo :</p>
            <ul className="space-y-1">
              {(demoStatus?.restrictions || []).map((r: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
                  <Lock className="h-3 w-3 mt-0.5 flex-shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* After demo */}
      <Card className="mt-4 bg-amber-50 border-amber-200">
        <CardContent className="p-4 flex items-start gap-3">
          <Clock className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-900">
            <p className="font-semibold">Après les 7 jours ?</p>
            <p className="mt-1">
              Votre accès se termine automatiquement. Pour continuer à utiliser la plateforme,
              souscrivez à un plan payant à partir de <strong>500 HTG/mois</strong>.
              <button onClick={() => navigate('pricing')} className="ml-1 underline text-amber-700">
                Voir les plans
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// =====================================================================
// DEMO ADMIN — Gestion des codes (admin)
// =====================================================================
export function DemoAdminView() {
  const { user } = useAppStore()
  const [codes, setCodes] = useState<any[]>([])
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showGenerate, setShowGenerate] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [callerName, setCallerName] = useState('')
  const [notes, setNotes] = useState('')
  const [generating, setGenerating] = useState(false)
  const [generatedCode, setGeneratedCode] = useState<any>(null)
  const [filter, setFilter] = useState('all')

  function load() {
    setLoading(true)
    apiFetch(`/api/demo/admin/list${filter !== 'all' ? `?status=${filter}` : ''}`).then((data) => {
      setCodes(data.codes || [])
      setStats(data.stats)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [filter])

  async function generate() {
    if (!phoneNumber.trim()) {
      toast.error('Numéro de téléphone requis')
      return
    }
    setGenerating(true)
    setGeneratedCode(null)
    try {
      const res = await apiFetch('/api/demo/admin/generate', {
        method: 'POST',
        body: JSON.stringify({ phoneNumber, callerName, notes }),
      })
      setGeneratedCode(res)
      toast.success(res.message)
      setPhoneNumber(''); setCallerName(''); setNotes('')
      load()
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setGenerating(false)
    }
  }

  async function revoke(codeId: string) {
    if (!confirm('Révoquer ce code ?')) return
    try {
      await apiFetch('/api/demo/admin/revoke', {
        method: 'POST',
        body: JSON.stringify({ codeId }),
      })
      toast.success('Code révoqué')
      load()
    } catch (e: any) {
      toast.error(e.message)
    }
  }

  if (!user || !['SUPER_ADMIN', 'ADMIN', 'DIRECTOR'].includes(user.role)) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <AlertCircle className="h-12 w-12 mx-auto mb-3 text-amber-500" />
        <p>Accès réservé aux administrateurs</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Key className="h-8 w-8 text-emerald-600" />
            Codes d'accès démo
          </h1>
          <p className="text-slate-500 mt-1">Gérez les codes d'accès temporaires (7 jours) pour les utilisateurs.</p>
        </div>
        <Button onClick={() => setShowGenerate(!showGenerate)} className="bg-emerald-600 hover:bg-emerald-700">
          <Plus className="h-4 w-4 mr-2" /> Générer un code
        </Button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
          <StatCard label="Total" value={stats.total} icon={<Key className="h-4 w-4" />} color="emerald" />
          <StatCard label="Actifs" value={stats.active} icon={<Clock className="h-4 w-4" />} color="blue" />
          <StatCard label="Utilisés" value={stats.used} icon={<CheckCircle2 className="h-4 w-4" />} color="amber" />
          <StatCard label="Expirés" value={stats.expired} icon={<XCircle className="h-4 w-4" />} color="red" />
          <StatCard label="Révoqués" value={stats.revoked} icon={<Ban className="h-4 w-4" />} color="slate" />
          <StatCard label="Convertis" value={stats.convertedToPaid} icon={<TrendingUp className="h-4 w-4" />} color="purple" />
        </div>
      )}

      {/* Generate form */}
      {showGenerate && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Générer un nouveau code</CardTitle>
            <CardDescription>
              L'utilisateur a appelé le {user ? '509 3994-7674' : ''}. Récupérez son numéro et générez un code.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="grid md:grid-cols-2 gap-3">
                <div>
                  <Label>Numéro de téléphone *</Label>
                  <Input
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+509 3700 1234"
                  />
                </div>
                <div>
                  <Label>Nom de l'appelant (optionnel)</Label>
                  <Input
                    value={callerName}
                    onChange={(e) => setCallerName(e.target.value)}
                    placeholder="Jean Pierre"
                  />
                </div>
              </div>
              <div>
                <Label>Notes (optionnel)</Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: parent d'élève, enseignant interessé..."
                  className="min-h-[60px]"
                />
              </div>
              <Button onClick={generate} disabled={generating} className="w-full bg-emerald-600 hover:bg-emerald-700">
                {generating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Key className="h-4 w-4 mr-2" />}
                Générer le code
              </Button>

              {generatedCode && (
                <div className="p-6 rounded-lg bg-emerald-50 border-2 border-emerald-300 text-center">
                  <p className="text-sm text-emerald-700 mb-2">Code généré pour {generatedCode.code && phoneNumber}</p>
                  <p className="text-4xl font-mono font-bold text-emerald-800 tracking-widest mb-3">
                    {generatedCode.code}
                  </p>
                  <p className="text-xs text-emerald-600">
                    Valable jusqu'au {new Date(generatedCode.expiresAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                  <Button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedCode.code)
                      toast.success('Code copié !')
                    }}
                    variant="outline"
                    className="mt-3"
                  >
                    <Copy className="h-4 w-4 mr-2" /> Copier le code
                  </Button>
                  <p className="text-xs text-emerald-700 mt-3 font-semibold">
                    📞 Communiquez ce code à l'appelant
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filter */}
      <div className="mb-4 flex gap-2">
        {['all', 'active', 'used', 'expired', 'revoked'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              filter === s ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {s === 'all' ? 'Tous' : s}
          </button>
        ))}
      </div>

      {/* Codes list */}
      {loading ? (
        <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto text-emerald-600" /></div>
      ) : codes.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-slate-500">Aucun code pour le moment.</CardContent></Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px]">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 sticky top-0">
                    <tr>
                      <th className="text-left p-3">Code</th>
                      <th className="text-left p-3">Téléphone</th>
                      <th className="text-left p-3">Statut</th>
                      <th className="text-left p-3">Créé le</th>
                      <th className="text-left p-3">Expire le</th>
                      <th className="text-left p-3">Utilisé par</th>
                      <th className="text-center p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {codes.map((c) => {
                      const isExpired = new Date(c.expiresAt) < new Date() && c.status === 'active'
                      return (
                        <tr key={c.id} className="border-b hover:bg-slate-50">
                          <td className="p-3">
                            <span className="font-mono font-bold text-slate-800">{c.code}</span>
                            <button
                              onClick={() => { navigator.clipboard.writeText(c.code); toast.success('Copié') }}
                              className="ml-1 text-slate-400 hover:text-emerald-600"
                            >
                              <Copy className="h-3 w-3 inline" />
                            </button>
                          </td>
                          <td className="p-3">
                            <p className="text-xs">{c.phoneNumber}</p>
                            {c.callerName && <p className="text-xs text-slate-500">{c.callerName}</p>}
                          </td>
                          <td className="p-3">
                            <Badge className={
                              isExpired ? 'bg-slate-100 text-slate-600' :
                              c.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                              c.status === 'used' ? 'bg-amber-100 text-amber-700' :
                              c.status === 'expired' ? 'bg-red-100 text-red-700' :
                              'bg-slate-100 text-slate-500'
                            }>
                              {isExpired ? 'expiré' : c.status}
                            </Badge>
                            {c.convertedToPaid && <Badge className="ml-1 bg-purple-100 text-purple-700">payé</Badge>}
                          </td>
                          <td className="p-3 text-xs">{new Date(c.generatedAt).toLocaleDateString('fr-FR')}</td>
                          <td className="p-3 text-xs">{new Date(c.expiresAt).toLocaleDateString('fr-FR')}</td>
                          <td className="p-3 text-xs">
                            {c.usedBy ? `${c.usedBy.firstName} ${c.usedBy.lastName}` : '—'}
                          </td>
                          <td className="p-3 text-center">
                            {c.status === 'active' && (
                              <Button size="sm" variant="ghost" onClick={() => revoke(c.id)}>
                                <Ban className="h-3 w-3 text-red-500" />
                              </Button>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* Info */}
      <Card className="mt-4 bg-blue-50 border-blue-200">
        <CardContent className="p-4 text-sm text-blue-900">
          <p className="font-semibold mb-2">📞 Comment ça marche ?</p>
          <ol className="space-y-1 list-decimal pl-4">
            <li>Un utilisateur appelle le <strong>509 3994-7674</strong></li>
            <li>Vous (admin) générez un code lié à son numéro de téléphone</li>
            <li>Vous communiquez le code à l'appelant</li>
            <li>L'utilisateur crée un compte et entre le code sur la page <button onClick={() => navigate('demo_access')} className="underline">"Démo"</button></li>
            <li>Le code est valide <strong>7 jours</strong> à partir de la génération</li>
            <li>Après 7 jours, l'utilisateur doit souscrire à un plan payant</li>
            <li>Un numéro ne peut obtenir un nouveau code que tous les <strong>30 jours</strong> (anti-abus)</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({ label, value, icon, color }: any) {
  return (
    <Card>
      <CardContent className="p-3">
        <div className={`mb-1 text-${color}-600`}>{icon}</div>
        <div className="text-xl font-bold text-slate-900 dark:text-slate-50">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </CardContent>
    </Card>
  )
}
