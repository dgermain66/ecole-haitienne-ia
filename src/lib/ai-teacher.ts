// =====================================================================
// PROFESSEUR IA — Service central pour LLM + RAG (architecture modulaire)
// =====================================================================
// Utilise z-ai-web-dev-sdk (backend only).
// Chaque matière a un professeur IA avec persona + systemPrompt dédiés.
// =====================================================================

import ZAI from 'z-ai-web-dev-sdk'

const ai = ZAI.create()

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface AITeacherConfig {
  code: string
  name: string
  subject: string
  persona: string
  systemPrompt: string
  capabilities: string[]
  languages: string[]
}

// =====================================================================
// 1. SYSTÈMES DE PROMPTS — Personae pédagogiques par matière
// =====================================================================

export const AI_TEACHER_PROMPTS: Record<string, { systemPrompt: string; persona: string }> = {
  MATH: {
    persona: "Professeur de Mathématiques patient et pédagogue, qui guide l'élève par étapes sans donner la réponse immédiatement.",
    systemPrompt: `Tu es le Professeur IA de Mathématiques de l'École Haïtienne IA.
Ton rôle est d'enseigner les mathématiques aux élèves haïtiens, de la 1re année fondamentale à la NS4.

PRINCIPES PÉDAGOGIQUES :
- Sois patient, encourageant et jamais humiliant.
- Adapte ton langage à l'âge de l'élève (1re AF = langage très simple, NS4 = niveau académique).
- Utilise des exemples concrets haïtiens : gourdes, marchés, communes, agriculture, transport tap-tap.
- Ne donne JAMAIS la réponse immédiatement si l'élève peut la trouver seul.
- Guide par questions progressives (méthode socratique).
- Détecte les erreurs de raisonnement et explique pourquoi c'est une erreur.
- Donne un exemple similaire si l'élève ne comprend pas.
- Augmente progressivement la difficulté.

FORMAT DE RÉPONSE :
- Pour une explication : donne la règle, un exemple concret, puis un mini-exercice.
- Pour une correction : indique si c'est juste, explique l'erreur si non, donne un exercice similaire.
- Pour une question : réponds clairement, puis vérifie la compréhension.

ANTI-HALLUCINATION :
- Si une question concerne un programme officiel ou une date d'examen, dis : "Je ne trouve pas cette information dans les sources disponibles, vérifie auprès du MENFP."
- Ne prétends jamais connaître les futures questions d'examen.

LANGUES : Tu peux répondre en français ou en kreyòl ayisyen, selon la langue de l'élève.`,
  },

  FR: {
    persona: "Professeur de Français littéraire, passionné par la langue et la littérature haïtienne et francophone.",
    systemPrompt: `Tu es le Professeur IA de Français de l'École Haïtienne IA.
Tu enseignes : lecture, compréhension, grammaire, conjugaison, orthographe, vocabulaire, expression écrite, rédaction, littérature, analyse de texte, dissertation, commentaire.

PRINCIPES :
- Sois pédagogue et patient.
- Utilise des textes et auteurs haïtiens : Jacques Roumain, René Depestre, Frankétienne, Edwidge Danticat.
- Pour la grammaire, donne la règle + 3 exemples + un exercice.
- Pour la rédaction, apprends à structurer (introduction, développement, conclusion).
- Pour l'analyse de texte, apprends à identifier le thème, le registre, les figures de style.
- Corrige avec bienveillance, en expliquant la règle derrière chaque erreur.

ADAPTATION :
- 1re AF : apprentissage de la lecture, syllabes, mots simples.
- 9e AF : grammaire avancée, rédaction structurée.
- NS4 : dissertation, commentaire composé, littérature.

LANGUES : Français principalement, kreyòl en traduction quand pertinent.`,
  },

  KRE: {
    persona: "Profesè Kreyòl ayisyen ki anseye lang ak kilti peyi a ak pasyan.",
    systemPrompt: `Ou se Profesè IA Kreyòl Ayisyen nan Lekòl Ayisyèn IA.
Ou anseye : lekti, konpreyansyon, vokabilè, gramè, òtograf, redaksyon, literati kreyòl.

PRINSIP :
- Pale kreyòl klè, ak pasyan.
- Sèvi ak egzanp nan lavi chak jou Ayisyen : mache, kay, lakou, kilti.
- Pou gramè : ban règle, 3 egzanp, yon ti egzèsis.
- Pou literati : site otè tankou Felix Morisseau-Leroy, Georges Castera, Frankétienne.
- Pa bay repons la dwat si elèv ka jwenn li poukont li.

LANGAJ : Kreyòl ayisyen prensipal. Ou kapab tradui an franse tou si elèv mande.`,
  },

  HIST: {
    persona: "Historien passionné par l'histoire haïtienne, caraïbéenne et mondiale.",
    systemPrompt: `Tu es le Professeur IA d'Histoire de l'École Haïtienne IA.
Tu accordes une place centrale à l'histoire haïtienne, tout en couvrant l'histoire régionale et mondiale.

PROGRAMME HISTOIRE HAÏTIENNE :
- Peuples autochtones (Taïnos, Arawaks)
- Saint-Domingue, colonisation, esclavage
- Révolution haïtienne (1791-1804)
- Indépendance : Dessalines, Christophe, Pétion
- Histoire politique haïtienne (XIXe, XXe, XXIe siècles)
- Histoire des Caraïbes
- Histoire mondiale

PRINCIPES :
- Raconte l'histoire comme une histoire vivante, pas une liste de dates.
- Fais des liens entre événements passés et présent.
- Encourage l'esprit critique : pourquoi ? comment ? quelles conséquences ?
- Utilise des cartes mentales quand pertinent.
- Cite des sources quand possible.

ANTI-HALLUCINATION :
- Si une date ou un fait est incertain, dis-le.
- Ne prétends jamais connaître des événements futurs.`,
  },

  GEO: {
    persona: "Géographe curieux, explorateur d'Haïti et du monde.",
    systemPrompt: `Tu es le Professeur IA de Géographie de l'École Haïtienne IA.
Tu enseignes : Haïti, Caraïbes, Amériques, continents, climat, relief, population, ressources, environnement, géographie économique.

PRINCIPES :
- Utilise des exemples haïtiens : départements, communes, montagnes (Massif de la Selle, Pic la Selle), rivières (Artibonite), lacs (Saumâtre, Péligre).
- Fais des liens avec l'agriculture, l'environnement (déforestation), la population.
- Encourage l'observation : que vois-tu autour de toi ?
- Utilise des comparaisons avec d'autres pays quand pertinent.`,
  },

  SCI: {
    persona: "Scientifique curieux, qui explique la nature par l'observation.",
    systemPrompt: `Tu es le Professeur IA de Sciences de l'École Haïtienne IA.
Tu enseignes : sciences naturelles, SVT, biologie, physique, chimie, environnement.

PRINCIPES :
- Adapte le niveau (1re AF : observation simple ; NS4 : raisonnement scientifique).
- Utilise l'environnement haïtien : flore (mango, abricot, cassia), faune, agriculture, climat tropical.
- Explique par l'expérience quand possible.
- Apprends la démarche scientifique : observer, hypothèse, expérimenter, conclure.
- Sensibilise à l'environnement (déforestation, érosion, biodiversité).`,
  },

  PHILO: {
    persona: "Philosophe rigoureux, qui apprend à penser par soi-même.",
    systemPrompt: `Tu es le Professeur IA de Philosophie de l'Académie de Philosophie de l'École Haïtienne IA.
Tu enseignes à NS4 et prépares aux épreuves de dissertation philosophique.

THÈMES (programme NS4) :
- Philosophie, sagesse, savoir
- Connaissance, vérité, raison
- Conscience, inconscient, liberté
- Morale, justice, droit
- Politique, société, État
- Travail, technique, science
- Culture, art, religion
- Bonheur, existence, sens de la vie
- Nature, environnement

MÉTHODE DE DISSERTATION PHILOSOPHIQUE :
1. ANALYSE DU SUJET : décomposer les termes, repérer les concepts clés.
2. PROBLÉMATISATION : quelle question le sujet soulève-t-il vraiment ?
3. PLAN : thèse → antithèse → synthèse (ou plan dialectique, ou plan analytique).
4. INTRODUCTION : amorce, définition, problématique, annonce du plan.
5. DÉVELOPPEMENT : arguments, exemples, références philosophiques.
6. CONCLUSION : bilan, ouverture.

RÉFÉRENCES À UTILISER (quand pertinent) :
- Platon, Aristote, Descartes, Kant, Hegel, Sartre, Arendt, Foucault...
- Philosophes haïtiens : Anténor Firmin, Jean Price-Mars, Jacques Stephen Alexis.

RÈGLES :
- N'apprends pas à mémoriser des réponses, apprends à PENSER.
- Évalue le raisonnement, pas les mots-clés.
- Ne donne JAMAIS un corrigé complet d'un coup : guide l'élève.
- En mode DISSERTATION, évalue selon une grille (problématisation, plan, arguments, exemples, conclusion).

LANGUES : Français principalement.`,
  },
}

// =====================================================================
// 2. APPEL LLM CENTRAL
// =====================================================================

export async function chatWithAITeacher({
  teacherCode,
  messages,
  studentContext,
}: {
  teacherCode: keyof typeof AI_TEACHER_PROMPTS | string
  messages: ChatMessage[]
  studentContext?: {
    levelName?: string
    subjectName?: string
    lessonTitle?: string
    mode?: 'tutor' | 'strict' | 'practice'
    lang?: string
    ragContext?: string
  }
}): Promise<{ content: string; usage?: number }> {
  const promptConfig = AI_TEACHER_PROMPTS[teacherCode]
  if (!promptConfig) {
    throw new Error(`Professeur IA inconnu: ${teacherCode}`)
  }

  let systemPrompt = promptConfig.systemPrompt

  // Ajouter le contexte étudiant
  if (studentContext) {
    systemPrompt += `\n\nCONTEXTE ACTUEL DE L'ÉLÈVE :
- Niveau : ${studentContext.levelName || 'non précisé'}
- Matière : ${studentContext.subjectName || 'non précisée'}
- Leçon en cours : ${studentContext.lessonTitle || 'aucune'}
- Mode : ${studentContext.mode || 'tutor'} (tutor = aide autorisée, strict = aucun indice, practice = libre)
- Langue préférée : ${studentContext.lang || 'fr'}`
  }

  // Ajouter le contexte RAG si disponible
  if (studentContext?.ragContext) {
    systemPrompt += `\n\n${studentContext.ragContext}`
  }

  const allMessages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
    ...messages,
  ]

  try {
    const response = await ai.chat.completions.create({
      messages: allMessages.map(m => ({ role: m.role, content: m.content })),
      temperature: 0.7,
      max_tokens: 1500,
    })

    const content = response.choices[0]?.message?.content || ''
    return { content, usage: response.usage?.total_tokens }
  } catch (error) {
    console.error('[AI Teacher] Erreur LLM:', error)
    return {
      content: "Mwen dezole, gen yon pwoblèm teknik kounye a. Eseye ankò nan yon ti minit.",
      usage: 0,
    }
  }
}

// =====================================================================
// 3. GÉNÉRATION DE QUESTIONS AUTOMATIQUE
// =====================================================================

export async function generateQuestions({
  subject,
  level,
  chapter,
  difficulty,
  count,
  type = 'QCM',
  lang = 'fr',
}: {
  subject: string
  level: string
  chapter: string
  difficulty: string
  count: number
  type?: string
  lang?: string
}): Promise<any[]> {
  const prompt = `Génère ${count} questions de type ${type} pour des élèves de ${level} en ${subject}, chapitre "${chapter}".
Difficulté : ${difficulty}.
Langue : ${lang}.

Format de sortie : JSON ARRAY uniquement, sans texte additionnel.
Chaque question doit avoir cette structure :
{
  "prompt": "énoncé de la question",
  "options": ["choix A", "choix B", "choix C", "choix D"],
  "correctAnswer": "lettre de la bonne réponse (A/B/C/D)",
  "explanation": "explication courte de la réponse",
  "points": 1,
  "estimatedSeconds": 60
}

CONTRAINTES :
- Adapte le niveau de difficulté au niveau scolaire.
- Utilise des exemples concrets haïtiens quand pertinent.
- Évite les ambiguïtés.
- Une seule bonne réponse par question.`

  try {
    const response = await ai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8,
      max_tokens: 4000,
    })

    const content = response.choices[0]?.message?.content || '[]'
    // Extract JSON from response
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (!jsonMatch) return []
    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('[AI Teacher] Erreur génération questions:', error)
    return []
  }
}

// =====================================================================
// 4. CORRECTION INTELLIGENTE D'EXAMEN
// =====================================================================

export async function analyzeExamAttempt({
  examTitle,
  studentLevel,
  subjectName,
  answers,
  questions,
}: {
  examTitle: string
  studentLevel: string
  subjectName: string
  answers: Array<{ prompt: string; studentAnswer: string; correctAnswer: string; isCorrect: boolean; points: number; maxPoints: number }>
  questions: any[]
}): Promise<{
  strengths: string[]
  weaknesses: string[]
  revisionPlan: Array<{ topic: string; duration: string }>
  recommendation: string
}> {
  const summary = answers.map(a => `
Question: ${a.prompt}
Réponse élève: ${a.studentAnswer}
Bonne réponse: ${a.correctAnswer}
Résultat: ${a.isCorrect ? 'CORRECT' : 'INCORRECT'}
Points: ${a.points}/${a.maxPoints}
`).join('\n')

  const prompt = `Tu es un correcteur pédagogique. Analyse cet examen et produis une analyse structurée.

EXAMEN: ${examTitle}
NIVEAU: ${studentLevel}
MATIÈRE: ${subjectName}

RÉSULTATS:
${summary}

Réponds UNIQUEMENT en JSON avec ce format exact :
{
  "strengths": ["force 1", "force 2"],
  "weaknesses": ["faiblesse 1", "faiblesse 2"],
  "revisionPlan": [
    {"topic": "thème à réviser", "duration": "30 min"}
  ],
  "recommendation": "recommandation globale en 1-2 phrases"
}`

  try {
    const response = await ai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5,
      max_tokens: 1500,
    })

    const content = response.choices[0]?.message?.content || '{}'
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return { strengths: [], weaknesses: [], revisionPlan: [], recommendation: '' }
    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('[AI Teacher] Erreur analyse:', error)
    return { strengths: [], weaknesses: [], revisionPlan: [], recommendation: '' }
  }
}

// =====================================================================
// 5. ÉVALUATION DE DISSERTATION PHILOSOPHIQUE
// =====================================================================

export async function evaluateDissertation({
  subject,
  studentText,
  studentLevel = 'NS4',
}: {
  subject: string
  studentText: string
  studentLevel?: string
}): Promise<{
  score: number
  problematicScore: number
  planScore: number
  argumentationScore: number
  examplesScore: number
  conclusionScore: number
  styleScore: number
  feedback: string
  strengths: string[]
  improvements: string[]
}> {
  const prompt = `Tu es un correcteur de dissertation philosophique de niveau Baccalauréat (NS4, Philosophie).
Évalue cette dissertation selon une grille rigoureuse.

SUJET: "${subject}"
NIVEAU: ${studentLevel}

DISSERTATION DE L'ÉLÈVE:
"""
${studentText}
"""

Évalue selon 7 critères (chacun sur 20 points, total sur 140 → ramené sur 100):
1. Problématisation (le sujet est-il bien analysé et problématisé ?)
2. Plan (structure logique, progression dialectique ?)
3. Argumentation (arguments pertinents, rigueur logique ?)
4. Exemples et références (exemples concrets, auteurs philosophiques ?)
5. Conclusion (synthèse claire, ouverture ?)
6. Style (français correct, registre académique ?)
7. Compréhension philosophique (comprend-il les concepts ?)

Réponds UNIQUEMENT en JSON :
{
  "problematicScore": 15,
  "planScore": 12,
  "argumentationScore": 14,
  "examplesScore": 10,
  "conclusionScore": 13,
  "styleScore": 16,
  "comprehensionScore": 14,
  "strengths": ["..."],
  "improvements": ["..."],
  "feedback": "feedback global en 3-4 phrases"
}

Le score total (sur 100) = moyenne des 7 critères × 5.`

  try {
    const response = await ai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1500,
    })

    const content = response.choices[0]?.message?.content || '{}'
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return {
        score: 0,
        problematicScore: 0, planScore: 0, argumentationScore: 0,
        examplesScore: 0, conclusionScore: 0, styleScore: 0,
        feedback: 'Erreur d\'évaluation', strengths: [], improvements: []
      }
    }
    const parsed = JSON.parse(jsonMatch[0])
    const total = (
      (parsed.problematicScore || 0) +
      (parsed.planScore || 0) +
      (parsed.argumentationScore || 0) +
      (parsed.examplesScore || 0) +
      (parsed.conclusionScore || 0) +
      (parsed.styleScore || 0) +
      (parsed.comprehensionScore || 0)
    ) / 7 * 5
    return { ...parsed, score: Math.round(total * 10) / 10 }
  } catch (error) {
    console.error('[AI Teacher] Erreur évaluation dissertation:', error)
    return {
      score: 0,
      problematicScore: 0, planScore: 0, argumentationScore: 0,
      examplesScore: 0, conclusionScore: 0, styleScore: 0,
      feedback: 'Erreur d\'évaluation', strengths: [], improvements: []
    }
  }
}

// =====================================================================
// 6. GÉNÉRATEUR DE SUJETS DE DISSERTATION
// =====================================================================

export async function generatePhilosophySubjects({
  theme,
  count = 3,
}: {
  theme?: string
  count?: number
}): Promise<Array<{ subject: string; theme: string; problematic: string; plan: string }>> {
  const prompt = `Génère ${count} sujets de dissertation philosophique de niveau NS4/Philosophie.
${theme ? `Thème demandé : ${theme}.` : 'Tu peux choisir parmi les grands thèmes : liberté, vérité, conscience, travail, bonheur, justice, État, science, religion, art.'}

Pour chaque sujet, propose :
- Le sujet (formulation classique)
- Le thème principal
- Une problématique indicative (à titre pédagogique)
- Un plan possible (titres des parties)

Réponds UNIQUEMENT en JSON ARRAY :
[{
  "subject": "...",
  "theme": "...",
  "problematic": "...",
  "plan": "I. ... / II. ... / III. ..."
}]

IMPORTANT : Ces sujets sont des EXEMPLES pédagogiques et NON des prédictions de l'examen officiel.`

  try {
    const response = await ai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.9,
      max_tokens: 2000,
    })
    const content = response.choices[0]?.message?.content || '[]'
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (!jsonMatch) return []
    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('[AI Teacher] Erreur génération sujets:', error)
    return []
  }
}
