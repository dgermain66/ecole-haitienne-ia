// =====================================================================
// Seed RAG documents — direct implementation
// =====================================================================
import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

const CHUNK_SIZE = 500
const CHUNK_OVERLAP = 50

function chunkText(text: string): string[] {
  const chunks: string[] = []
  if (!text || text.length < 50) return text ? [text] : []
  let start = 0
  while (start < text.length) {
    const end = Math.min(start + CHUNK_SIZE, text.length)
    let chunk = text.substring(start, end)
    if (end < text.length) {
      const lastSpace = chunk.lastIndexOf(' ')
      if (lastSpace > CHUNK_SIZE * 0.6) chunk = chunk.substring(0, lastSpace)
    }
    chunks.push(chunk.trim())
    const nextStart = end - CHUNK_OVERLAP
    if (nextStart <= start) break // prevent infinite loop
    start = nextStart
    if (end >= text.length) break
  }
  return chunks.filter((c) => c.length > 20)
}

async function indexDocument(doc: any) {
  const chunks = chunkText(doc.content)
  const chunksJson = JSON.stringify(chunks.map((text, i) => ({ id: i, text, length: text.length })))
  const searchText = `${doc.title} ${doc.content.substring(0, 5000)}`.toLowerCase()
  return db.document.create({
    data: {
      title: doc.title,
      source: doc.source,
      sourceUrl: doc.sourceUrl || null,
      levelCode: doc.levelCode,
      subjectCode: doc.subjectCode,
      documentType: doc.documentType || 'curriculum',
      isOfficial: doc.isOfficial ?? false,
      licenseNote: doc.licenseNote || null,
      year: doc.year || null,
      language: doc.language || 'fr',
      rawContent: doc.content,
      chunksJson,
      searchText,
      status: 'indexed',
      fileSize: doc.content.length,
      pages: Math.ceil(doc.content.length / 2000),
    },
  })
}

const MENFP_DOCS = [
  {
    title: 'Programme officiel MENFP — Mathématiques 9e AF',
    content: `PROGRAMME OFFICIEL DU MENFP — MATHÉMATIQUES, 9e ANNÉE FONDAMENTALE

UNITÉ 1 — NOMBRES RATIONNELS ET OPÉRATIONS
- Fractions : simplification, addition, soustraction, multiplication, division
- Nombres décimaux : opérations
- Proportionnalité et pourcentages

UNITÉ 2 — ALGÈBRE
- Expressions algébriques
- Équations du premier degré à une inconnue
- Systèmes d'équations à deux inconnues
- Inéquations du premier degré

UNITÉ 3 — GÉOMÉTRIE
- Triangles : propriétés, classification
- Théorème de Pythagore
- Cercles : rayon, diamètre, circonférence, aire
- Transformations géométriques

UNITÉ 4 — STATISTIQUES ET PROBABILITÉS
- Tableaux de données
- Moyenne, médiane, mode
- Probabilités simples

ÉVALUATION : Examen officiel national (9e AF) : 100 points, 2 heures.

Source : MENFP, République d'Haïti.`,
    source: 'MENFP',
    levelCode: '9AF',
    subjectCode: 'MATH',
    isOfficial: true,
    year: '2023-2024',
  },
  {
    title: 'Programme officiel MENFP — Histoire 9e AF',
    content: `PROGRAMME OFFICIEL DU MENFP — HISTOIRE D'HAÏTI, 9e ANNÉE FONDAMENTALE

PARTIE 1 — PEUPLES AUTOCHTONES ET COLONISATION
- Les Taïnos : société, culture
- Christophe Colomb (1492)
- Colonisation espagnole
- Traité de Ryswick (1697)

PARTIE 2 — SAINT-DOMINGUE COLONIE FRANÇAISE
- Économie de plantation
- Code Noir (1685)
- Société : Grands Blancs, Petits Blancs, Affranchis, Esclaves
- Mackandal

PARTIE 3 — RÉVOLUTION HAÏTIENNE (1789-1804)
- Cérémonie du Bois Caïman (14 août 1791)
- Boukman et Cécile Fatiman
- Toussaint Louverture (1743-1803) : vie, œuvres, capture
- Expédition Leclerc (1802)
- Bataille de la Crête-à-Pierrot (1802)
- Jean-Jacques Dessalines
- Bataille de Vertières (18 novembre 1803)
- Indépendance (1er janvier 1804)

PARTIE 4 — HAÏTI INDÉPENDANTE (1804-1843)
- Empire de Dessalines (1804-1806)
- Assassinat de Dessalines (17 octobre 1806)
- Partage : Christophe au Nord, Pétion au Sud
- Citadelle Laferrière, Sans-Souci
- Réforme agraire de Pétion
- Boyer et réunification (1820-1822)
- Dette d'indépendance (1825-1883)

Source : MENFP, République d'Haïti.`,
    source: 'MENFP',
    levelCode: '9AF',
    subjectCode: 'HIST',
    isOfficial: true,
    year: '2023-2024',
  },
  {
    title: 'Programme officiel MENFP — Philosophie NS4',
    content: `PROGRAMME OFFICIEL DU MENFP — PHILOSOPHIE, NS4 (BACCALAURÉAT)

THÈME 1 — LA PHILOSOPHIE ET LA SAGESSE
- Définition et origine de la philosophie
- Le philosophe et le sage
- Philosophie et sens commun

THÈME 2 — LA CONNAISSANCE ET LA VÉRITÉ
- Raison et expérience (rationalisme vs empirisme)
- Vérité-correspondance, vérité-cohérence, vérité pragmatique

THÈME 3 — LA CONSCIENCE ET L'INCONSCIENT
- La conscience (psychologique, morale, politique)
- L'intentionnalité (Husserl)
- L'inconscient freudien

THÈME 4 — LA MORALE ET LE DEVOIR
- Morale du bonheur (Aristote, Épicure)
- Morale du devoir (Kant, impératif catégorique)
- Utilitarisme (Bentham, Mill)

THÈME 5 — LE TRAVAIL ET LA TECHNIQUE
- Travail et aliénation (Marx)
- Technique comme danger (Heidegger)
- Transhumanisme

THÈME 6 — LA POLITIQUE ET L'ÉTAT
- Contrat social (Hobbes, Locke, Rousseau)
- Justice et droit
- Citoyenneté et démocratie

THÈME 7 — L'ART ET LA BEAUTÉ
- Qu'est-ce que l'art ?
- Le beau

THÈME 8 — LA RELIGION ET LA FOI
- Foi et raison
- Critique de la religion (Feuerbach, Marx, Freud)

THÈME 9 — LE BONHEUR
- Bonheur et plaisir (Épicure)
- Bonheur et vertu (Aristote)

THÈME 10 — L'EXISTENCE ET LA MORT
- L'angoisse (Heidegger, Sartre)
- L'absurde (Camus)

RÉFÉRENCES : Platon, Aristote, Descartes, Kant, Hegel, Marx, Nietzsche, Husserl, Heidegger, Sartre, Levinas.
Philosophes haïtiens : Anténor Firmin, Jean Price-Mars.

ÉVALUATION : Dissertation de 4 heures au baccalauréat.

Source : MENFP, République d'Haïti.`,
    source: 'MENFP',
    levelCode: 'NS4',
    subjectCode: 'PHILO',
    isOfficial: true,
    year: '2023-2024',
  },
]

console.log('📚 Indexation des documents RAG MENFP...')
for (const doc of MENFP_DOCS) {
  const existing = await db.document.findFirst({ where: { title: doc.title } })
  if (existing) {
    console.log('  ⏭ Déjà indexé :', doc.title.substring(0, 40))
    continue
  }
  try {
    const result = await indexDocument({
      ...doc,
      documentType: 'curriculum',
      language: 'fr',
      licenseNote: 'Document public MENFP, usage éducatif',
    })
    const chunks = JSON.parse(result.chunksJson)
    console.log('  ✓ Indexé :', doc.title.substring(0, 40), '—', chunks.length, 'chunks')
  } catch (e: any) {
    console.error('  ✗ Erreur:', e.message)
  }
}

console.log('\nTotal documents :', await db.document.count())
await db.$disconnect()
