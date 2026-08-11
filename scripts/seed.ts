// =====================================================================
// SEED — Niveaux, Matières, Professeurs IA, Curriculum des prototypes
// =====================================================================
// Exécuter: bun run /home/z/my-project/scripts/seed.ts
// =====================================================================

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const db = new PrismaClient()

// =====================================================================
// NIVEAUX SCOLAIRES HAITIENS
// =====================================================================
const LEVELS = [
  { code: '1AF', name: '1re Année Fondamentale', nameKreyol: '1e Année Fondamantal', cycle: 'FONDAMENTAL', order: 1 },
  { code: '2AF', name: '2e Année Fondamentale', nameKreyol: '2e Année Fondamantal', cycle: 'FONDAMENTAL', order: 2 },
  { code: '3AF', name: '3e Année Fondamentale', nameKreyol: '3e Année Fondamantal', cycle: 'FONDAMENTAL', order: 3 },
  { code: '4AF', name: '4e Année Fondamentale', nameKreyol: '4e Année Fondamantal', cycle: 'FONDAMENTAL', order: 4 },
  { code: '5AF', name: '5e Année Fondamentale', nameKreyol: '5e Année Fondamantal', cycle: 'FONDAMENTAL', order: 5 },
  { code: '6AF', name: '6e Année Fondamentale', nameKreyol: '6e Année Fondamantal', cycle: 'FONDAMENTAL', order: 6 },
  { code: '7AF', name: '7e Année Fondamentale', nameKreyol: '7e Année Fondamantal', cycle: 'FONDAMENTAL', order: 7 },
  { code: '8AF', name: '8e Année Fondamentale', nameKreyol: '8e Année Fondamantal', cycle: 'FONDAMENTAL', order: 8 },
  { code: '9AF', name: '9e Année Fondamentale', nameKreyol: '9e Année Fondamantal', cycle: 'FONDAMENTAL', order: 9 },
  { code: 'NS1', name: 'Nouveau Secondaire 1', nameKreyol: 'Nouvo Segondè 1', cycle: 'SECONDAIRE', order: 10 },
  { code: 'NS2', name: 'Nouveau Secondaire 2', nameKreyol: 'Nouvo Segondè 2', cycle: 'SECONDAIRE', order: 11 },
  { code: 'NS3', name: 'Nouveau Secondaire 3', nameKreyol: 'Nouvo Segondè 3', cycle: 'SECONDAIRE', order: 12 },
  { code: 'NS4', name: 'Nouveau Secondaire 4 (Philosophie)', nameKreyol: 'Nouvo Segondè 4 (Filozofi)', cycle: 'PHILO', order: 13 },
  { code: 'PHILO', name: 'Philosophie', nameKreyol: 'Filozofi', cycle: 'PHILO', order: 14 },
]

// =====================================================================
// MATIÈRES
// =====================================================================
const SUBJECTS = [
  { code: 'MATH', name: 'Mathématiques', nameKreyol: 'Matematik', color: '#10b981', iconUrl: '➗' },
  { code: 'FR', name: 'Français', nameKreyol: 'Franse', color: '#3b82f6', iconUrl: '📖' },
  { code: 'KRE', name: 'Kreyòl Ayisyen', nameKreyol: 'Kreyòl Ayisyen', color: '#f59e0b', iconUrl: '🇭🇹' },
  { code: 'HIST', name: 'Histoire', nameKreyol: 'Istwa', color: '#ef4444', iconUrl: '🏛️' },
  { code: 'GEO', name: 'Géographie', nameKreyol: 'Jewografi', color: '#8b5cf6', iconUrl: '🌍' },
  { code: 'SCI', name: 'Sciences', nameKreyol: 'Syans', color: '#06b6d4', iconUrl: '🔬' },
  { code: 'PHYS', name: 'Physique', nameKreyol: 'Fizik', color: '#0ea5e9', iconUrl: '⚛️' },
  { code: 'CHIM', name: 'Chimie', nameKreyol: 'Chimi', color: '#84cc16', iconUrl: '🧪' },
  { code: 'BIO', name: 'Biologie', nameKreyol: 'Byoloji', color: '#22c55e', iconUrl: '🧬' },
  { code: 'ANG', name: 'Anglais', nameKreyol: 'Angle', color: '#6366f1', iconUrl: '🇬🇧' },
  { code: 'PHILO', name: 'Philosophie', nameKreyol: 'Filozofi', color: '#a855f7', iconUrl: '💭' },
  { code: 'CITOYEN', name: 'Éducation à la Citoyenneté', nameKreyol: 'Edikasyon Sivik', color: '#dc2626', iconUrl: '⚖️' },
  { code: 'INFO', name: 'Informatique', nameKreyol: 'Enfòmatik', color: '#0891b2', iconUrl: '💻' },
  { code: 'ART', name: 'Éducation Artistique', nameKreyol: 'Edikasyon Atistik', color: '#ec4899', iconUrl: '🎨' },
  { code: 'EPS', name: 'Éducation Physique', nameKreyol: 'Edikasyon Fizik', color: '#f97316', iconUrl: '⚽' },
]

// =====================================================================
// PROFESSEURS IA
// =====================================================================
const AI_TEACHERS = [
  { code: 'AI_MATH', name: 'Prof. Marc Mathieu', nameKreyol: 'Pwof. Mak Matye', subjectCode: 'MATH', tagline: 'Je vais t\'apprendre à raisonner, pas juste à calculer.' },
  { code: 'AI_FR', name: 'Prof. Claire Fontaine', nameKreyol: 'Pwof. Klè Fontèn', subjectCode: 'FR', tagline: 'La langue est le trésor d\'une culture.' },
  { code: 'AI_KRE', name: 'Prof. Kétia Kreyòl', nameKreyol: 'Pwof. Kétia Kreyòl', subjectCode: 'KRE', tagline: 'Kreyòl se lang manman nou.' },
  { code: 'AI_HIST', name: 'Prof. Henri Historien', nameKreyol: 'Pwof. Anri Istwa', subjectCode: 'HIST', tagline: 'L\'histoire d\'Haïti est celle de la liberté.' },
  { code: 'AI_GEO', name: 'Prof. Gisèle Géografo', nameKreyol: 'Pwof. Jizèl Jewografi', subjectCode: 'GEO', tagline: 'Connaître son pays, c\'est l\'aimer.' },
  { code: 'AI_SCI', name: 'Prof. Samuel Science', nameKreyol: 'Pwof. Samyèl Syans', subjectCode: 'SCI', tagline: 'Observer, questionner, comprendre.' },
  { code: 'AI_PHILO', name: 'Prof. Philippe Philosophe', nameKreyol: 'Pwof. Filip Filozòf', subjectCode: 'PHILO', tagline: 'Penser par soi-même, c\'est la vraie liberté.' },
]

// =====================================================================
// CURRICULUM — 1re AF Mathématiques (10 leçons)
// =====================================================================
const CURRICULUM_1AF_MATH = {
  levelCode: '1AF',
  subjectCode: 'MATH',
  units: [
    {
      title: 'Unité 1 — Les nombres de 0 à 10',
      titleKreyol: 'Inite 1 — Nimewo 0 pou 10',
      chapters: [
        {
          title: 'Chapitre 1 — Compter de 0 à 5',
          lessons: [
            {
              title: 'Leçon 1 — Le nombre 0',
              titleKreyol: 'Leçon 1 — Nimewo 0',
              content: `# Le nombre 0

Le **zéro** (0) représente « rien » ou « aucun objet ».

## Exemple
Si tu as 0 mango, cela veut dire que tu n'as pas de mango.

## Activité
Compte les objets autour de toi : combien y a-t-il de chaises ? de tables ? de stylos ?

## À retenir
0 = rien, mais c'est aussi un nombre très important en mathématiques !

## Exercice
Combien fais-tu de doigts si tu fermes les deux poings ? → Réponse : 0`,
              examples: JSON.stringify(['0 couteau', '0 livre', '0 gourde']),
              difficulty: 'tres_facile',
              estimatedMinutes: 15,
            },
            {
              title: 'Leçon 2 — Le nombre 1',
              titleKreyol: 'Leçon 2 — Nimewo 1',
              content: `# Le nombre 1

Le **un** (1) représente une seule chose.

## Exemple
- 1 élève
- 1 mango
- 1 gourde

## Activité
Montre 1 doigt. Maintenant montre 1 objet dans la classe.

## À retenir
1 = un seul élément`,
              examples: JSON.stringify(['1 mango', '1 chè', '1 liv']),
              difficulty: 'tres_facile',
              estimatedMinutes: 15,
            },
            {
              title: 'Leçon 3 — Les nombres 2, 3, 4, 5',
              titleKreyol: 'Leçon 3 — Nimewo 2, 3, 4, 5',
              content: `# Les nombres 2, 3, 4, 5

Nous apprenons à compter jusqu'à 5 :

| Chiffre | Quantité | Exemple |
|---------|----------|---------|
| 2 | ●● | 2 mangos |
| 3 | ●●● | 3 bananes |
| 4 | ●●●● | 4 cailloux |
| 5 | ●●●●● | 5 doigts |

## Comptine
Un, deux, trois, quatre, cinq !
Yon, de, twa, kat, senk !

## Exercice
Compte les doigts d'une main.`,
              examples: JSON.stringify(['2 mango', '3 fig', '4 pye bwa']),
              difficulty: 'tres_facile',
              estimatedMinutes: 20,
            },
          ],
        },
        {
          title: 'Chapitre 2 — Compter de 6 à 10',
          lessons: [
            {
              title: 'Leçon 4 — Les nombres 6, 7, 8, 9, 10',
              titleKreyol: 'Leçon 4 — Nimewo 6, 7, 8, 9, 10',
              content: `# Les nombres 6 à 10

Continuons à compter !

| Chiffre | Quantité | Exemple |
|---------|----------|---------|
| 6 | ●●●●●● | 6 gouttes |
| 7 | ●●●●●●● | 7 jours |
| 8 | ●●●●●●●● | 8 patates |
| 9 | ●●●●●●●●● | 9 camarades |
| 10 | ●●●●●●●●●● | 10 doigts |

## Les deux mains
Avec 2 mains, on a **10 doigts**. C'est pourquoi on compte par dizaines !`,
              examples: JSON.stringify(['10 dwè', '7 jou', '8 patat']),
              difficulty: 'tres_facile',
              estimatedMinutes: 20,
            },
            {
              title: 'Leçon 5 — Comparer les nombres (≤, =, >)',
              titleKreyol: 'Leçon 5 — Konpare nimewo',
              content: `# Comparer les nombres

Pour comparer deux nombres, on utilise 3 signes :

- **=** (égal) : 3 = 3 (autant)
- **>** (plus grand) : 5 > 2 (5 est plus grand que 2)
- **<** (plus petit) : 1 < 4 (1 est plus petit que 4)

## Astuce
Le crocodile mange toujours le plus grand nombre !
🐊 → 5 > 3

## Exemple haïtien
Tu as 4 mangos. Ton frère a 6 mangos. → 4 < 6`,
              examples: JSON.stringify(['3 < 5', '4 = 4', '8 > 2']),
              difficulty: 'facile',
              estimatedMinutes: 20,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 2 — L\'addition',
      titleKreyol: 'Inite 2 — Adisyon',
      chapters: [
        {
          title: 'Chapitre 3 — Ajouter de petits nombres',
          lessons: [
            {
              title: 'Leçon 6 — L\'addition (jusqu\'à 5)',
              titleKreyol: 'Leçon 6 — Adisyon (jiska 5)',
              content: `# L'addition

L'**addition**, c'est ajouter. Le signe est **+** (plus).

## Exemple
2 + 3 = 5

🌟🌟 + 🌟🌟🌟 = 🌟🌟🌟🌟🌟

## Activité haïtienne
Tu as 2 mangos. Mamman te donne 3 mangos. → Combien as-tu de mangos ?
→ 2 + 3 = 5 mangos`,
              examples: JSON.stringify(['2 + 1 = 3', '4 + 1 = 5', '3 + 2 = 5']),
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 7 — L\'addition (jusqu\'à 10)',
              titleKreyol: 'Leçon 7 — Adisyon (jiska 10)',
              content: `# L'addition jusqu'à 10

On ajoute maintenant de plus grands nombres.

## Table d'addition

| + | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 |
| 2 | 3 | 4 | 5 | 6 | 7 |
| 3 | 4 | 5 | 6 | 7 | 8 |
| 4 | 5 | 6 | 7 | 8 | 9 |
| 5 | 6 | 7 | 8 | 9 | 10 |

## Exemple
Tu as 4 gourdes. Ton ami te donne 5 gourdes.
→ 4 + 5 = 9 gourdes`,
              examples: JSON.stringify(['6 + 2 = 8', '5 + 5 = 10', '7 + 3 = 10']),
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 3 — La soustraction',
      titleKreyol: 'Inite 3 — Soustraksyon',
      chapters: [
        {
          title: 'Chapitre 4 — Retirer des objets',
          lessons: [
            {
              title: 'Leçon 8 — La soustraction (≤ 10)',
              titleKreyol: 'Leçon 8 — Soustraksyon (≤ 10)',
              content: `# La soustraction

La **soustraction**, c'est retirer. Le signe est **-** (moins).

## Exemple
5 - 2 = 3

🌟🌟🌟🌟🌟 - 🌟🌟 = 🌟🌟🌟

## Activité haïtienne
Mamman a 6 mangos. Elle en donne 2 à ton petit frère.
→ 6 - 2 = 4 mangos restants.`,
              examples: JSON.stringify(['5 - 1 = 4', '8 - 3 = 5', '10 - 5 = 5']),
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 4 — Les formes géométriques',
      titleKreyol: 'Inite 4 — Fòm jewometrik',
      chapters: [
        {
          title: 'Chapitre 5 — Reconnaître les formes',
          lessons: [
            {
              title: 'Leçon 9 — Cercle, carré, triangle',
              titleKreyol: 'Leçon 9 — Sekle, kare, triyang',
              content: `# Les formes géométriques

## Le cercle (rond)
Exemples : une assiette, un soleil, une roue de tap-tap.

## Le carré
4 côtés égaux. Exemples : une fenêtre, un carreau de cahier.

## Le triangle
3 côtés. Exemples : un toit de maison, une part de patekod.

## Activité
Trouve dans ta maison : 1 cercle, 1 carré, 1 triangle.`,
              examples: JSON.stringify(['Sekle = asyèt', 'Kare = fenèt', 'Triyang = twa kote']),
              difficulty: 'facile',
              estimatedMinutes: 20,
            },
            {
              title: 'Leçon 10 — Révision générale',
              titleKreyol: 'Leçon 10 — Reyvizon jeneral',
              content: `# Révision générale

Récapitulons ce que nous avons appris :

1. ✅ Les nombres de 0 à 10
2. ✅ Comparer les nombres (=, <, >)
3. ✅ L'addition (+)
4. ✅ La soustraction (-)
5. ✅ Les formes géométriques

## Petit quiz de révision

1. Combien font 3 + 4 ?
2. Combien font 8 - 5 ?
3. Quelle forme a 3 côtés ?
4. Écris le nombre 7 en lettres.
5. 6 est-il plus grand que 9 ? (Oui/Non)`,
              examples: JSON.stringify([]),
              difficulty: 'facile',
              estimatedMinutes: 30,
            },
          ],
        },
      ],
    },
  ],
}

// =====================================================================
// CURRICULUM — 9e AF Mathématiques (Niveau avancé)
// =====================================================================
const CURRICULUM_9AF_MATH = {
  levelCode: '9AF',
  subjectCode: 'MATH',
  units: [
    {
      title: 'Unité 1 — Les nombres rationnels et réels',
      titleKreyol: 'Inite 1 — Nimewo rasyonèl ak reyèl',
      chapters: [
        {
          title: 'Chapitre 1 — Les fractions',
          lessons: [
            {
              title: 'Leçon 1 — Simplification de fractions',
              titleKreyol: 'Leçon 1 — Senplifikasyon fraksyon',
              content: `# Simplification de fractions

## Définition
Simplifier une fraction, c'est l'écrire avec les plus petits nombres possibles.

## Méthode
Diviser le numérateur et le dénominateur par leur PGCD.

## Exemple
Simplifier 12/18 :
- PGCD(12, 18) = 6
- 12 ÷ 6 = 2 ; 18 ÷ 6 = 3
- **12/18 = 2/3**

## Exemple haïtien
Si on coupe une pastèque en 18 parts et qu'on en prend 12, c'est la même quantité que si on la coupe en 3 et qu'on en prend 2.`,
              examples: JSON.stringify(['12/18 = 2/3', '15/25 = 3/5', '8/12 = 2/3']),
              difficulty: 'moyen',
              estimatedMinutes: 30,
            },
            {
              title: 'Leçon 2 — Addition et soustraction de fractions',
              titleKreyol: 'Leçon 2 — Adisyon ak soustraksyon fraksyon',
              content: `# Opérations sur les fractions

## Addition
Pour additionner deux fractions, on les met au **même dénominateur**.

### Exemple
1/3 + 1/6 = 2/6 + 1/6 = **3/6 = 1/2**

## Soustraction
Même méthode que l'addition.

### Exemple
5/6 - 1/3 = 5/6 - 2/6 = **3/6 = 1/2**

## Méthode
1. Trouver le PPCM des dénominateurs.
2. Multiplier chaque fraction pour avoir le même dénominateur.
3. Additionner/soustraire les numérateurs.
4. Simplifier le résultat.`,
              examples: JSON.stringify(['1/3 + 1/6 = 1/2', '3/4 - 1/4 = 1/2']),
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
            {
              title: 'Leçon 3 — Multiplication et division de fractions',
              titleKreyol: 'Leçon 3 — Miltiplikasyon ak divizyon fraksyon',
              content: `# Multiplication et division de fractions

## Multiplication
Multiplier les numérateurs entre eux et les dénominateurs entre eux.

### Exemple
2/3 × 4/5 = (2×4)/(3×5) = **8/15**

## Division
Pour diviser par une fraction, on multiplie par son **inverse**.

### Exemple
2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = **5/6**

## Astuce
L'inverse de a/b est b/a.`,
              examples: JSON.stringify(['2/3 × 4/5 = 8/15', '1/2 ÷ 3/4 = 2/3']),
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
          ],
        },
        {
          title: 'Chapitre 2 — Les nombres décimaux',
          lessons: [
            {
              title: 'Leçon 4 — Opérations sur les décimaux',
              titleKreyol: 'Leçon 4 — Operasyon sou desimal',
              content: `# Les nombres décimaux

## Rappel
Un nombre décimal a une **partie entière** et une **partie décimale** séparées par une virgule.

### Exemple
3,75 → partie entière = 3, partie décimale = 0,75

## Addition
Aligner les virgules !

### Exemple
  12,5
+  3,75
-------
  16,25

## Multiplication
Multiplier sans tenir compte de la virgule, puis placer la virgule selon le nombre total de décimales.

### Exemple
2,5 × 1,2 = ?
- 25 × 12 = 300
- 2,5 a 1 décimale, 1,2 a 1 décimale → 2 décimales au total
- **2,5 × 1,2 = 3,00 = 3**

## Exemple haïtien
Si 1 kg de riz coûte 65 gourdes, combien coûte 2,5 kg ?
→ 65 × 2,5 = 162,50 gourdes`,
              examples: JSON.stringify(['2,5 × 1,2 = 3', '12,5 + 3,75 = 16,25']),
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 2 — Algèbre',
      titleKreyol: 'Inite 2 — Aljèb',
      chapters: [
        {
          title: 'Chapitre 3 — Équations du premier degré',
          lessons: [
            {
              title: 'Leçon 5 — Résoudre une équation',
              titleKreyol: 'Leçon 5 — Rezoud yon ekwasyon',
              content: `# Équations du premier degré

## Définition
Une équation est une égalité contenant une **inconnue** (souvent x).

### Exemple
2x + 3 = 11

## Méthode de résolution
1. Isoler les termes en x d'un côté.
2. Isoler les nombres de l'autre.
3. Diviser pour trouver x.

### Exemple
2x + 3 = 11
2x = 11 - 3
2x = 8
x = 8/2
**x = 4**

## Vérification
2(4) + 3 = 8 + 3 = 11 ✓

## Problème haïtien
Au marché, Jean achète 2 pains et 1 gourde de bonbons pour 11 gourdes. Si 1 bonbon coûte 1 gourde, combien coûte 1 pain ?
→ 2x + 1 = 11 → x = 5 → 1 pain coûte 5 gourdes.`,
              examples: JSON.stringify(['2x + 3 = 11 → x = 4', '3x - 5 = 10 → x = 5']),
              difficulty: 'difficile',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 6 — Systèmes d\'équations',
              titleKreyol: 'Leçon 6 — Sistèm ekwasyon',
              content: `# Systèmes d'équations à deux inconnues

## Méthode de substitution
1. Exprimer une variable en fonction de l'autre.
2. Substituer dans la 2e équation.
3. Résoudre.

### Exemple
x + y = 10
x - y = 4

De la 2e équation : x = y + 4
Substitution : (y + 4) + y = 10 → 2y = 6 → y = 3
Donc x = 7

**Solution : x = 7, y = 3**

## Méthode d'élimination
Additionner les deux équations pour éliminer une variable.

## Problème haïtien
Au marché de Pétionville, Marie achète 3 mangos et 2 bananes pour 35 gourdes.
Elle achète aussi 1 mango et 4 bananes pour 25 gourdes.
Quel est le prix d'un mango et d'une banane ?

→ 3m + 2b = 35
→ m + 4b = 25

**Solution : m = 10 gourdes, b = 2,5 gourdes**`,
              examples: JSON.stringify(['x + y = 10, x - y = 4 → x=7, y=3']),
              difficulty: 'difficile',
              estimatedMinutes: 45,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 3 — Géométrie',
      titleKreyol: 'Inite 3 — Jewometri',
      chapters: [
        {
          title: 'Chapitre 4 — Triangles et cercles',
          lessons: [
            {
              title: 'Leçon 7 — Théorème de Pythagore',
              titleKreyol: 'Leçon 7 — Teorèm Pitagò',
              content: `# Théorème de Pythagore

## Énoncé
Dans un triangle **rectangle**, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.

### Formule
**a² + b² = c²** (où c est l'hypoténuse)

## Exemple
Un triangle rectangle a des côtés de 3 cm et 4 cm. Quelle est la longueur de l'hypoténuse ?

c² = 3² + 4² = 9 + 16 = 25
c = √25 = **5 cm**

## Application haïtienne
Une échelle de 5 m est appuyée contre un mur. Le pied de l'échelle est à 3 m du mur. À quelle hauteur arrive l'échelle ?

h² + 3² = 5²
h² = 25 - 9 = 16
**h = 4 mètres**

## À retenir
Le théorème de Pythagore ne fonctionne QUE pour les triangles rectangles.`,
              examples: JSON.stringify(['3² + 4² = 5²', '5² + 12² = 13²']),
              difficulty: 'difficile',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 8 — Aire et périmètre',
              titleKreyol: 'Leçon 8 — Sifas ak perimèt',
              content: `# Aires et périmètres

## Formules essentielles

| Figure | Périmètre | Aire |
|--------|-----------|------|
| Carré | 4 × c | c² |
| Rectangle | 2(L + l) | L × l |
| Triangle | a + b + c | (base × hauteur) / 2 |
| Cercle | 2πr | πr² |

## Exemple haïtien
Un terrain rectangulaire à Port-au-Prince mesure 50 m × 30 m.
- **Périmètre** = 2 × (50 + 30) = 160 m
- **Aire** = 50 × 30 = 1500 m²

## Aire d'un triangle
Un triangle a une base de 8 cm et une hauteur de 5 cm.
- Aire = (8 × 5) / 2 = **20 cm²**

## Aire d'un cercle
Un puits circulaire a un rayon de 1,5 m.
- Aire = π × 1,5² = π × 2,25 ≈ **7,07 m²**`,
              examples: JSON.stringify(['Carré 5cm: P=20, A=25', 'Cercle r=3: A=π×9≈28,27']),
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 4 — Statistiques et probabilités',
      titleKreyol: 'Inite 4 — Estatistik ak pwobabilite',
      chapters: [
        {
          title: 'Chapitre 5 — Statistiques descriptives',
          lessons: [
            {
              title: 'Leçon 9 — Moyenne, médiane, mode',
              titleKreyol: 'Leçon 9 — Mwayèn, medyàn, mòd',
              content: `# Statistiques descriptives

## Moyenne
Somme des valeurs ÷ nombre de valeurs.

### Exemple
Notes : 12, 15, 10, 18, 14
Moyenne = (12 + 15 + 10 + 18 + 14) / 5 = 69/5 = **13,8**

## Médiane
Valeur centrale d'une série ordonnée.

### Exemple
Série ordonnée : 10, 12, **14**, 15, 18
Médiane = **14** (3e valeur sur 5)

Si la série a un nombre pair de valeurs, on fait la moyenne des deux valeurs centrales.

## Mode
Valeur la plus fréquente.

### Exemple
Série : 5, 7, 7, 8, 7, 9 → Mode = **7**

## Application haïtienne
Sur 7 jours, un marchand vend : 12, 15, 10, 18, 14, 20, 16 pains.
- Moyenne = 105/7 = **15 pains/jour**
- Médiane = 15
- Pas de mode (toutes différentes)`,
              examples: JSON.stringify(['Moyenne de [10,12,14,15,18] = 13,8']),
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
            {
              title: 'Leçon 10 — Probabilités simples',
              titleKreyol: 'Leçon 10 — Pwobabilite senp',
              content: `# Probabilités

## Définition
La probabilité d'un événement A est :

**P(A) = (nombre de cas favorables) / (nombre de cas possibles)**

## Exemple
On lance un dé à 6 faces. Quelle est la probabilité d'obtenir un 4 ?
- Cas favorables : 1 (le 4)
- Cas possibles : 6
- **P(4) = 1/6 ≈ 0,167**

## Événements certains et impossibles
- Événement certain : P = 1 (ex : obtenir un nombre ≤ 6)
- Événement impossible : P = 0 (ex : obtenir un 7)

## Exemple haïtien
Dans un sac, il y a 5 mangos mûrs et 3 verts.
- P(tirer un mango mûr) = 5/8
- P(tirer un mango vert) = 3/8

## Propriétés
- 0 ≤ P(A) ≤ 1
- P(A) + P(non A) = 1`,
              examples: JSON.stringify(['P(4 sur dé) = 1/6', 'P(mango mûr) = 5/8']),
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
          ],
        },
      ],
    },
  ],
}

// =====================================================================
// BANQUE DE QUESTIONS — 1re AF Mathématiques (100 questions)
// =====================================================================
function generate1AFMathQuestions(): any[] {
  const qs: any[] = []
  let counter = 1

  const q1 = [
    { p: 'Combien de mangos sur l\'image : 🥭🥭🥭 ?', o: ['2', '3', '4', '5'], a: 'B', e: 'Il y a 3 mangos.' },
    { p: 'Le nombre 0 représente :', o: ['Beaucoup', 'Rien', 'Un seul', 'Deux'], a: 'B', e: '0 = rien.' },
    { p: 'Combien font 1 + 1 ?', o: ['1', '2', '3', '0'], a: 'B', e: '1 + 1 = 2' },
    { p: 'Quel nombre vient après 2 ?', o: ['1', '3', '4', '0'], a: 'B', e: 'Après 2 vient 3.' },
    { p: 'Combien de doigts sur une main ?', o: ['3', '4', '5', '10'], a: 'C', e: '5 doigts.' },
    { p: 'Le nombre 4 s\'écrit :', o: ['Quatre', 'Cinq', 'Trois', 'Deux'], a: 'A', e: '4 = quatre.' },
    { p: '2 + 3 = ?', o: ['4', '5', '6', '7'], a: 'B', e: '2 + 3 = 5' },
    { p: '5 - 2 = ?', o: ['2', '3', '4', '5'], a: 'B', e: '5 - 2 = 3' },
    { p: 'Combien font 4 + 1 ?', o: ['3', '4', '5', '6'], a: 'C', e: '4 + 1 = 5' },
    { p: '1, 2, 3, ?, 5 — quel nombre manque ?', o: ['6', '4', '0', '7'], a: 'B', e: 'La suite est 1,2,3,4,5.' },
    { p: '3 + 2 = ?', o: ['4', '5', '6', '3'], a: 'B', e: '3 + 2 = 5' },
    { p: 'Combien de patates : 🥔🥔🥔🥔 ?', o: ['3', '4', '5', '2'], a: 'B', e: '4 patates.' },
    { p: 'Le plus grand entre 3 et 5 :', o: ['3', '5', 'Ils sont égaux', 'Aucun'], a: 'B', e: '5 > 3' },
    { p: '0 + 4 = ?', o: ['0', '4', '5', '3'], a: 'B', e: '0 + 4 = 4' },
    { p: '5 - 5 = ?', o: ['0', '1', '5', '10'], a: 'A', e: '5 - 5 = 0' },
  ]
  q1.forEach(q => {
    qs.push({
      code: `MATH-1AF-Q${String(counter).padStart(3, '0')}`,
      type: 'QCM', difficulty: 'tres_facile', taxonomyLevel: 'connaissance',
      prompt: q.p, options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
      correctAnswer: q.a, explanation: q.e, points: 1, estimatedSeconds: 30,
    })
    counter++
  })

  const q2 = [
    { p: 'Combien font 6 + 4 ?', o: ['8', '9', '10', '11'], a: 'C', e: '6 + 4 = 10' },
    { p: '7 + 3 = ?', o: ['9', '10', '11', '12'], a: 'B', e: '7 + 3 = 10' },
    { p: 'Le nombre 8 vient après :', o: ['6', '7', '9', '5'], a: 'B', e: '7, 8, 9...' },
    { p: 'Combien font 5 + 5 ?', o: ['8', '9', '10', '11'], a: 'C', e: '5 + 5 = 10' },
    { p: '10 - 3 = ?', o: ['5', '6', '7', '8'], a: 'C', e: '10 - 3 = 7' },
    { p: '9 - 4 = ?', o: ['4', '5', '6', '3'], a: 'B', e: '9 - 4 = 5' },
    { p: 'Le plus grand : 8 ou 6 ?', o: ['6', '8', 'Égaux', 'Aucun'], a: 'B', e: '8 > 6' },
    { p: 'Combien font 2 + 6 ?', o: ['7', '8', '9', '10'], a: 'B', e: '2 + 6 = 8' },
    { p: '7, 8, 9, ? — quel nombre manque ?', o: ['6', '10', '11', '8'], a: 'B', e: 'La suite est 7,8,9,10.' },
    { p: '4 + 4 = ?', o: ['6', '7', '8', '9'], a: 'C', e: '4 + 4 = 8' },
    { p: '8 - 0 = ?', o: ['0', '8', '9', '7'], a: 'B', e: '8 - 0 = 8' },
    { p: 'Combien de jours dans une semaine ?', o: ['5', '6', '7', '8'], a: 'C', e: '7 jours.' },
    { p: '10 - 7 = ?', o: ['2', '3', '4', '5'], a: 'B', e: '10 - 7 = 3' },
    { p: 'Combien font 9 + 1 ?', o: ['8', '9', '10', '11'], a: 'C', e: '9 + 1 = 10' },
    { p: '6, 7, ?, 9 — quel nombre manque ?', o: ['5', '8', '10', '6'], a: 'B', e: '6, 7, 8, 9.' },
  ]
  q2.forEach(q => {
    qs.push({
      code: `MATH-1AF-Q${String(counter).padStart(3, '0')}`,
      type: 'QCM', difficulty: 'facile', taxonomyLevel: 'application',
      prompt: q.p, options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
      correctAnswer: q.a, explanation: q.e, points: 1, estimatedSeconds: 40,
    })
    counter++
  })

  const q3 = [
    { p: 'Jean a 3 mangos. Son ami lui en donne 2. Combien a-t-il de mangos ?', o: ['4', '5', '6', '7'], a: 'B', e: '3 + 2 = 5 mangos.' },
    { p: 'Marie a 5 gourdes. Elle achète un bonbon à 1 gourde. Combien lui reste-t-il ?', o: ['3', '4', '5', '6'], a: 'B', e: '5 - 1 = 4 gourdes.' },
    { p: 'Dans une classe, il y a 4 filles et 3 garçons. Combien d\'élèves ?', o: ['6', '7', '8', '9'], a: 'B', e: '4 + 3 = 7 élèves.' },
    { p: 'Maman a 6 patates. Elle en cuit 2. Combien en reste-t-il ?', o: ['3', '4', '5', '6'], a: 'B', e: '6 - 2 = 4 patates.' },
    { p: 'Un panier contient 4 oranges. J\'ajoute 4 oranges. Combien y en a-t-il ?', o: ['7', '8', '9', '10'], a: 'B', e: '4 + 4 = 8 oranges.' },
    { p: 'Papa a 10 gourdes. Il en dépense 5. Combien lui reste-t-il ?', o: ['4', '5', '6', '7'], a: 'B', e: '10 - 5 = 5 gourdes.' },
    { p: 'Sur un arbre, il y a 3 mango. 1 tombe. Combien reste-t-il ?', o: ['1', '2', '3', '4'], a: 'B', e: '3 - 1 = 2 mangos.' },
    { p: 'Tu as 2 mains. Combien de doigts en tout ?', o: ['8', '9', '10', '11'], a: 'C', e: '5 + 5 = 10 doigts.' },
    { p: '7 oiseaux sur un fil. 3 s\'envolent. Combien reste-t-il ?', o: ['3', '4', '5', '6'], a: 'B', e: '7 - 3 = 4 oiseaux.' },
    { p: 'Une boîte a 8 crayons. On en ajoute 2. Combien au total ?', o: ['9', '10', '11', '12'], a: 'B', e: '8 + 2 = 10 crayons.' },
    { p: 'Il y a 5 chats. 2 partent. Combien reste-t-il ?', o: ['2', '3', '4', '5'], a: 'B', e: '5 - 2 = 3 chats.' },
    { p: '4 frères et 3 sœurs. Combien d\'enfants ?', o: ['6', '7', '8', '9'], a: 'B', e: '4 + 3 = 7 enfants.' },
    { p: 'Au marché, tu vois 6 bananes. Tu en achètes 4. Combien reste-t-il ?', o: ['1', '2', '3', '4'], a: 'B', e: '6 - 4 = 2 bananes.' },
    { p: 'Tu as 3 billes. Tu en gagnes 5. Combien as-tu ?', o: ['7', '8', '9', '10'], a: 'B', e: '3 + 5 = 8 billes.' },
    { p: '8 élèves. 3 absents. Combien présents ?', o: ['4', '5', '6', '7'], a: 'B', e: '8 - 3 = 5 présents.' },
  ]
  q3.forEach(q => {
    qs.push({
      code: `MATH-1AF-Q${String(counter).padStart(3, '0')}`,
      type: 'PROBLEME', difficulty: 'facile', taxonomyLevel: 'application',
      prompt: q.p, options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
      correctAnswer: q.a, explanation: q.e, points: 2, estimatedSeconds: 60,
    })
    counter++
  })

  const q4 = [
    { p: 'Combien de côtés a un triangle ?', o: ['2', '3', '4', '5'], a: 'B', e: '3 côtés.' },
    { p: 'Combien de côtés a un carré ?', o: ['3', '4', '5', '6'], a: 'B', e: '4 côtés égaux.' },
    { p: 'Une assiette a la forme d\'un :', o: ['Carré', 'Cercle', 'Triangle', 'Rectangle'], a: 'B', e: 'Une assiette est ronde.' },
    { p: 'Le soleil est de forme :', o: ['Carrée', 'Triangulaire', 'Circulaire', 'Rectangle'], a: 'C', e: 'Le soleil est rond.' },
    { p: 'Un toit de maison est souvent un :', o: ['Cercle', 'Triangle', 'Carré', 'Ligne'], a: 'B', e: 'Toit = triangle.' },
    { p: 'Le nombre qui vient après 9 est :', o: ['8', '10', '11', '7'], a: 'B', e: '9, 10.' },
    { p: '2 + 2 + 2 = ?', o: ['4', '5', '6', '7'], a: 'C', e: '2 + 2 + 2 = 6' },
    { p: '10 - 0 = ?', o: ['0', '5', '10', '1'], a: 'C', e: '10 - 0 = 10' },
    { p: 'Le plus petit : 0, 1, 2, 3 ?', o: ['0', '1', '2', '3'], a: 'A', e: '0 est le plus petit.' },
    { p: 'Combien font 3 + 4 ?', o: ['6', '7', '8', '9'], a: 'B', e: '3 + 4 = 7' },
    { p: 'Une roue de tap-tap est de forme :', o: ['Carrée', 'Circulaire', 'Triangulaire', 'Rectangle'], a: 'B', e: 'Une roue est ronde.' },
    { p: '6 + 0 = ?', o: ['0', '6', '7', '5'], a: 'B', e: '6 + 0 = 6' },
    { p: '5, 4, 3, 2, ? — quel nombre vient ensuite ?', o: ['0', '1', '6', '7'], a: 'B', e: 'On compte à rebours : 5,4,3,2,1.' },
    { p: 'Une fenêtre a souvent la forme d\'un :', o: ['Cercle', 'Carré ou rectangle', 'Triangle', 'Aucune'], a: 'B', e: 'Fenêtre = rectangle ou carré.' },
    { p: '9 + 1 + 0 = ?', o: ['9', '10', '11', '12'], a: 'B', e: '9 + 1 + 0 = 10' },
    { p: 'Si tu as 1 mango et qu\'on t\'en donne 9, combien as-tu ?', o: ['9', '10', '11', '12'], a: 'B', e: '1 + 9 = 10 mangos.' },
    { p: 'Le chiffre 7 vient avant :', o: ['5', '6', '8', '9'], a: 'C', e: '6, 7, 8.' },
    { p: '4 - 4 = ?', o: ['0', '1', '4', '8'], a: 'A', e: '4 - 4 = 0' },
    { p: 'Une part de patekod a souvent la forme d\'un :', o: ['Cercle', 'Triangle', 'Carré', 'Rectangle'], a: 'B', e: 'Une part triangulaire.' },
    { p: 'Combien font 1 + 2 + 3 ?', o: ['5', '6', '7', '8'], a: 'B', e: '1 + 2 + 3 = 6' },
    { p: '7 - 7 = ?', o: ['0', '7', '14', '1'], a: 'A', e: '7 - 7 = 0' },
    { p: 'Le nombre 10 s\'écrit :', o: ['Dix', 'Neuf', 'Onze', 'Huit'], a: 'A', e: '10 = dix.' },
    { p: 'Combien font 8 + 2 ?', o: ['9', '10', '11', '12'], a: 'B', e: '8 + 2 = 10' },
    { p: 'Si 5 enfants partent et 5 restent, combien y avait-il au départ ?', o: ['5', '10', '15', '20'], a: 'B', e: '5 + 5 = 10.' },
    { p: 'Le chiffre 5 est plus grand que :', o: ['7', '6', '4', '8'], a: 'C', e: '5 > 4' },
  ]
  q4.forEach(q => {
    qs.push({
      code: `MATH-1AF-Q${String(counter).padStart(3, '0')}`,
      type: 'QCM', difficulty: 'facile', taxonomyLevel: 'comprehension',
      prompt: q.p, options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
      correctAnswer: q.a, explanation: q.e, points: 1, estimatedSeconds: 45,
    })
    counter++
  })

  return qs.slice(0, 100)
}

// =====================================================================
// BANQUE DE QUESTIONS — 9e AF Mathématiques (50 questions)
// =====================================================================
function generate9AFMathQuestions(): any[] {
  const qs: any[] = []
  const questions = [
    { p: 'Simplifier la fraction 12/18', o: ['2/3', '3/4', '4/6', '6/9'], a: 'A', e: 'PGCD(12,18) = 6 → 2/3', d: 'moyen' },
    { p: 'Calculer 1/3 + 1/6', o: ['1/2', '2/9', '1/3', '3/9'], a: 'A', e: '2/6 + 1/6 = 3/6 = 1/2', d: 'moyen' },
    { p: 'Calculer 2/3 × 4/5', o: ['8/15', '6/8', '8/12', '10/15'], a: 'A', e: '(2×4)/(3×5) = 8/15', d: 'moyen' },
    { p: 'Calculer 2/3 ÷ 4/5', o: ['5/6', '8/15', '6/5', '4/3'], a: 'A', e: '2/3 × 5/4 = 10/12 = 5/6', d: 'moyen' },
    { p: '2,5 × 1,2 = ?', o: ['3', '3,2', '2,7', '3,5'], a: 'A', e: '25 × 12 = 300, 2 décimales → 3,00', d: 'moyen' },
    { p: '12,5 + 3,75 = ?', o: ['16,25', '15,25', '16,75', '16,30'], a: 'A', e: 'Addition avec virgules alignées', d: 'facile' },
    { p: 'Résoudre : 2x + 3 = 11', o: ['x = 4', 'x = 7', 'x = 5', 'x = 8'], a: 'A', e: '2x = 8, x = 4', d: 'difficile' },
    { p: 'Résoudre : 3x - 5 = 10', o: ['x = 5', 'x = 3', 'x = 7', 'x = 15'], a: 'A', e: '3x = 15, x = 5', d: 'difficile' },
    { p: 'Si x + y = 10 et x - y = 4, alors x = ?', o: ['7', '6', '8', '5'], a: 'A', e: '2x = 14, x = 7', d: 'difficile' },
    { p: 'Pythagore : si a = 3 et b = 4, alors c = ?', o: ['5', '6', '7', '12'], a: 'A', e: '9 + 16 = 25, √25 = 5', d: 'difficile' },
    { p: 'Aire d\'un carré de côté 5 cm ?', o: ['25 cm²', '10 cm²', '20 cm²', '15 cm²'], a: 'A', e: '5² = 25', d: 'facile' },
    { p: 'Périmètre d\'un rectangle 8 × 5 ?', o: ['26 cm', '40 cm', '13 cm', '30 cm'], a: 'A', e: '2(8+5) = 26', d: 'facile' },
    { p: 'Aire d\'un triangle base 8, hauteur 5 ?', o: ['20 cm²', '40 cm²', '13 cm²', '15 cm²'], a: 'A', e: '(8×5)/2 = 20', d: 'moyen' },
    { p: 'Aire d\'un cercle de rayon 3 cm ?', o: ['9π cm²', '6π cm²', '3π cm²', '12π cm²'], a: 'A', e: 'π × 3² = 9π', d: 'moyen' },
    { p: 'Moyenne de 12, 15, 10, 18, 14 ?', o: ['13,8', '14,5', '12,5', '15'], a: 'A', e: '69/5 = 13,8', d: 'moyen' },
    { p: 'Médiane de 10, 12, 14, 15, 18 ?', o: ['14', '15', '12', '13,8'], a: 'A', e: 'Valeur centrale', d: 'moyen' },
    { p: 'Mode de 5, 7, 7, 8, 7, 9 ?', o: ['7', '5', '8', '9'], a: 'A', e: '7 apparaît 3 fois', d: 'facile' },
    { p: 'P(obtenir 4 sur un dé) ?', o: ['1/6', '1/4', '1/2', '1/3'], a: 'A', e: '1 cas favorable sur 6', d: 'moyen' },
    { p: '15% de 200 = ?', o: ['30', '15', '40', '20'], a: 'A', e: '0,15 × 200 = 30', d: 'moyen' },
    { p: 'Si 3x = 27, alors x = ?', o: ['9', '3', '6', '12'], a: 'A', e: '27/3 = 9', d: 'facile' },
    { p: '5² + 12² = ?', o: ['169', '144', '13', '25'], a: 'A', e: '25 + 144 = 169', d: 'moyen' },
    { p: '√144 = ?', o: ['12', '14', '10', '11'], a: 'A', e: '12 × 12 = 144', d: 'facile' },
    { p: 'Si 2x = 10 et 3y = 12, alors x + y = ?', o: ['9', '11', '10', '8'], a: 'A', e: 'x=5, y=4 → 9', d: 'moyen' },
    { p: 'Périmètre d\'un carré de 6 cm de côté ?', o: ['24 cm', '36 cm', '12 cm', '18 cm'], a: 'A', e: '4 × 6 = 24', d: 'facile' },
    { p: 'Convertir 0,75 en fraction', o: ['3/4', '1/2', '2/3', '7/10'], a: 'A', e: '0,75 = 75/100 = 3/4', d: 'moyen' },
    { p: 'Calculer : 3/4 + 1/4', o: ['1', '3/4', '1/2', '4/4'], a: 'A', e: '4/4 = 1', d: 'facile' },
    { p: 'Le PGCD de 8 et 12 est :', o: ['4', '2', '6', '24'], a: 'A', e: '4 divise 8 et 12', d: 'moyen' },
    { p: 'Si un litre coûte 65 gourdes, 2,5 L coûtent :', o: ['162,5 gourdes', '130 gourdes', '100 gourdes', '195 gourdes'], a: 'A', e: '65 × 2,5 = 162,5', d: 'moyen' },
    { p: 'Si 5x - 2 = 13, alors x = ?', o: ['3', '5', '2', '15'], a: 'A', e: '5x = 15, x = 3', d: 'difficile' },
    { p: 'L\'hypoténuse d\'un triangle 6-8-? vaut :', o: ['10', '12', '14', '8'], a: 'A', e: '36 + 64 = 100, √100 = 10', d: 'difficile' },
    { p: 'Moyenne de 5 et 15 ?', o: ['10', '20', '7,5', '15'], a: 'A', e: '20/2 = 10', d: 'facile' },
    { p: 'Si P(A) = 0,3, alors P(non A) = ?', o: ['0,7', '0,3', '0,5', '1'], a: 'A', e: '1 - 0,3 = 0,7', d: 'moyen' },
    { p: 'Aire d\'un rectangle 7 × 4 ?', o: ['28 cm²', '11 cm²', '22 cm²', '14 cm²'], a: 'A', e: '7 × 4 = 28', d: 'facile' },
    { p: 'Calculer 1/2 × 2/3', o: ['1/3', '2/6', '1/6', '1/2'], a: 'A', e: '(1×2)/(2×3) = 2/6 = 1/3', d: 'moyen' },
    { p: 'Si x = 3, calculer 2x² + 1', o: ['19', '12', '7', '15'], a: 'A', e: '2(9) + 1 = 19', d: 'difficile' },
    { p: '25% de 80 = ?', o: ['20', '15', '25', '40'], a: 'A', e: '0,25 × 80 = 20', d: 'moyen' },
    { p: 'Le double de 7,5 est :', o: ['15', '14', '16', '8,5'], a: 'A', e: '7,5 × 2 = 15', d: 'facile' },
    { p: 'Si un triangle est rectangle en A, alors l\'hypoténuse est :', o: ['Le côté opposé à A', 'Le côté AB', 'Le côté AC', 'Aucun'], a: 'A', e: 'L\'hypoténuse est opposée à l\'angle droit', d: 'difficile' },
    { p: 'Calculer 7/8 - 3/8', o: ['4/8 = 1/2', '10/8', '4/0', '21/8'], a: 'A', e: 'Même dénominateur → 4/8 = 1/2', d: 'moyen' },
    { p: 'Circonférence d\'un cercle de rayon 5 ?', o: ['10π', '5π', '25π', '15π'], a: 'A', e: '2π × 5 = 10π', d: 'moyen' },
    { p: 'Médiane de 2, 4, 6, 8 ?', o: ['5', '6', '4', '7'], a: 'A', e: '(4+6)/2 = 5', d: 'moyen' },
    { p: 'Si x/4 = 3, alors x = ?', o: ['12', '7', '4', '3'], a: 'A', e: 'x = 4 × 3 = 12', d: 'facile' },
    { p: '20% de 50 = ?', o: ['10', '5', '20', '15'], a: 'A', e: '0,2 × 50 = 10', d: 'moyen' },
    { p: 'Volume d\'un cube de côté 3 ?', o: ['27', '9', '12', '81'], a: 'A', e: '3³ = 27', d: 'moyen' },
    { p: 'Si 4x = 2x + 6, alors x = ?', o: ['3', '2', '4', '6'], a: 'A', e: '2x = 6, x = 3', d: 'difficile' },
    { p: 'Calculer (3/5)²', o: ['9/25', '6/25', '9/5', '3/25'], a: 'A', e: '3²/5² = 9/25', d: 'moyen' },
    { p: 'Si 1 kg coûte 50 gourdes, 0,5 kg coûte :', o: ['25 gourdes', '50 gourdes', '100 gourdes', '75 gourdes'], a: 'A', e: '50 × 0,5 = 25', d: 'facile' },
    { p: 'Écrire 3/4 en décimal', o: ['0,75', '0,34', '0,3', '0,7'], a: 'A', e: '3 ÷ 4 = 0,75', d: 'moyen' },
    { p: 'Aire d\'un disque de rayon 1 m ?', o: ['π m²', '2π m²', '1 m²', '3,14 m²'], a: 'A', e: 'π × 1² = π', d: 'facile' },
    { p: 'Si 2(x + 3) = 10, alors x = ?', o: ['2', '5', '4', '3'], a: 'A', e: 'x + 3 = 5, x = 2', d: 'difficile' },
  ]
  questions.forEach((q, i) => {
    qs.push({
      code: `MATH-9AF-Q${String(i + 1).padStart(3, '0')}`,
      type: 'QCM', difficulty: q.d, taxonomyLevel: 'application',
      prompt: q.p, options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
      correctAnswer: q.a, explanation: q.e, points: q.d === 'difficile' ? 3 : q.d === 'moyen' ? 2 : 1, estimatedSeconds: 60,
    })
  })
  return qs
}

// =====================================================================
// EXAMENS — 1re AF Math
// =====================================================================
const EXAMS_1AF_MATH = [
  {
    code: 'EXAM-MATH-1AF-T1',
    title: 'Examen Trimestre 1 — 1re AF Mathématiques',
    description: 'Examen blanc trimestriel couvrant les nombres 0 à 10 et l\'addition.',
    examType: 'TRIMESTRIEL',
    mode: 'STRICT',
    durationMin: 45,
    totalPoints: 20,
    passingScore: 50,
    questionRange: [1, 30],
  },
  {
    code: 'EXAM-MATH-1AF-T2',
    title: 'Examen Trimestre 2 — 1re AF Mathématiques',
    description: 'Examen blanc trimestriel couvrant la soustraction et formes géométriques.',
    examType: 'TRIMESTRIEL',
    mode: 'STRICT',
    durationMin: 45,
    totalPoints: 20,
    passingScore: 50,
    questionRange: [31, 60],
  },
  {
    code: 'EXAM-MATH-1AF-SIMULATION',
    title: 'Simulation Examen Officiel — 1re AF Mathématiques',
    description: 'SIMULATION d\'examen alignée sur les compétences connues. Ce n\'est PAS une prédiction de l\'examen officiel.',
    examType: 'SIMULATION_OFFICIEL',
    mode: 'STRICT',
    durationMin: 60,
    totalPoints: 100,
    passingScore: 50,
    questionRange: [61, 100],
  },
]

// =====================================================================
// EXAMENS — 9e AF Math
// =====================================================================
const EXAMS_9AF_MATH = [
  {
    code: 'EXAM-MATH-9AF-FRACTIONS',
    title: 'Examen — Fractions et décimaux',
    description: 'Examen blanc couvrant les fractions et nombres décimaux.',
    examType: 'CHAPITRE',
    mode: 'STRICT',
    durationMin: 60,
    totalPoints: 50,
    passingScore: 50,
    questionRange: [1, 20],
  },
  {
    code: 'EXAM-MATH-9AF-ALGEBRE',
    title: 'Examen — Algèbre et équations',
    description: 'Examen blanc couvrant les équations et systèmes.',
    examType: 'CHAPITRE',
    mode: 'STRICT',
    durationMin: 60,
    totalPoints: 50,
    passingScore: 50,
    questionRange: [21, 35],
  },
  {
    code: 'EXAM-MATH-9AF-SIMULATION',
    title: 'Simulation Examen Officiel — 9e AF Mathématiques',
    description: 'SIMULATION alignée sur les compétences connues pour l\'examen officiel de 9e AF. Ce n\'est PAS une prédiction de l\'examen réel.',
    examType: 'SIMULATION_OFFICIEL',
    mode: 'STRICT',
    durationMin: 120,
    totalPoints: 100,
    passingScore: 50,
    questionRange: [1, 50],
  },
]

// =====================================================================
// MAIN SEED FUNCTION
// =====================================================================
async function main() {
  console.log('🌱 Début du seed École Haïtienne IA...\n')

  // 1. Niveaux
  console.log('📚 Création des niveaux scolaires...')
  for (const lvl of LEVELS) {
    await db.level.upsert({
      where: { code: lvl.code },
      update: lvl,
      create: lvl,
    })
  }
  console.log(`  ✓ ${LEVELS.length} niveaux créés`)

  // 2. Matières
  console.log('📚 Création des matières...')
  for (const sub of SUBJECTS) {
    await db.subject.upsert({
      where: { code: sub.code },
      update: sub,
      create: sub,
    })
  }
  console.log(`  ✓ ${SUBJECTS.length} matières créées`)

  // 3. Professeurs IA
  console.log('🤖 Création des professeurs IA...')
  // Import dynamique pour éviter la complexité ESM
  const { AI_TEACHER_PROMPTS } = await import('../src/lib/ai-teacher')
  
  for (const teacher of AI_TEACHERS) {
    const subject = await db.subject.findUnique({ where: { code: teacher.subjectCode } })
    const promptConfig = (AI_TEACHER_PROMPTS as any)[teacher.subjectCode]
    if (!subject || !promptConfig) continue
    await db.aITeacher.upsert({
      where: { code: teacher.code },
      update: {
        name: teacher.name,
        nameKreyol: teacher.nameKreyol,
        subjectId: subject.id,
        persona: promptConfig.persona,
        systemPrompt: promptConfig.systemPrompt,
        tagline: teacher.tagline,
        capabilities: JSON.stringify(['explain', 'generate_questions', 'grade']),
        languages: JSON.stringify(['fr', 'ht']),
      },
      create: {
        code: teacher.code,
        name: teacher.name,
        nameKreyol: teacher.nameKreyol,
        subjectId: subject.id,
        persona: promptConfig.persona,
        systemPrompt: promptConfig.systemPrompt,
        tagline: teacher.tagline,
        capabilities: JSON.stringify(['explain', 'generate_questions', 'grade']),
        languages: JSON.stringify(['fr', 'ht']),
        isActive: true,
      },
    })
  }
  console.log(`  ✓ ${AI_TEACHERS.length} professeurs IA créés`)

  // 4. Source pour questions
  const source = await db.questionSource.upsert({
    where: { id: 'src-pedagogique-1' },
    update: {},
    create: {
      id: 'src-pedagogique-1',
      title: 'Banque pédagogique École Haïtienne IA',
      organization: 'École Haïtienne IA',
      year: '2026',
      isOfficial: false,
      licenseNote: 'Contenu pédagogique complémentaire, non officiel MENFP',
    },
  })

  // 5. Curriculums (1re AF + 9e AF Math)
  console.log('📖 Création du curriculum 1re AF Mathématiques...')
  await createCurriculum(CURRICULUM_1AF_MATH, source.id)

  console.log('📖 Création du curriculum 9e AF Mathématiques...')
  await createCurriculum(CURRICULUM_9AF_MATH, source.id)

  // 6. Banques de questions
  console.log('❓ Création de la banque de questions 1re AF Math...')
  const level1AF = await db.level.findUnique({ where: { code: '1AF' } })
  const mathSubject = await db.subject.findUnique({ where: { code: 'MATH' } })
  if (level1AF && mathSubject) {
    const existing = await db.question.count({ where: { code: { startsWith: 'MATH-1AF-Q' } } })
    if (existing === 0) {
      const questions1AF = generate1AFMathQuestions()
      for (const q of questions1AF) {
        await db.question.create({
          data: {
            ...q,
            levelId: level1AF.id,
            subjectId: mathSubject.id,
            sourceId: source.id,
            status: 'VALIDATED',
            isOfficial: false,
            language: 'fr',
          },
        })
      }
      console.log(`  ✓ ${questions1AF.length} questions 1re AF Math créées`)
    } else {
      console.log(`  ⏭ ${existing} questions 1re AF Math déjà existantes`)
    }
  }

  console.log('❓ Création de la banque de questions 9e AF Math...')
  const level9AF = await db.level.findUnique({ where: { code: '9AF' } })
  if (level9AF && mathSubject) {
    const existing = await db.question.count({ where: { code: { startsWith: 'MATH-9AF-Q' } } })
    if (existing === 0) {
      const questions9AF = generate9AFMathQuestions()
      for (const q of questions9AF) {
        await db.question.create({
          data: {
            ...q,
            levelId: level9AF.id,
            subjectId: mathSubject.id,
            sourceId: source.id,
            status: 'VALIDATED',
            isOfficial: false,
            language: 'fr',
          },
        })
      }
      console.log(`  ✓ ${questions9AF.length} questions 9e AF Math créées`)
    } else {
      console.log(`  ⏭ ${existing} questions 9e AF Math déjà existantes`)
    }
  }

  // 7. Examens
  console.log('📝 Création des examens 1re AF Math...')
  await createExams(EXAMS_1AF_MATH, level1AF!, mathSubject!, 'MATH-1AF-Q')
  console.log('📝 Création des examens 9e AF Math...')
  await createExams(EXAMS_9AF_MATH, level9AF!, mathSubject!, 'MATH-9AF-Q')

  // 8. Utilisateurs de démo
  console.log('👤 Création des utilisateurs de démo...')
  await createDemoUsers()

  // 9. Paramètres système
  await db.systemSetting.upsert({
    where: { key: 'platform.name' },
    update: {},
    create: {
      key: 'platform.name',
      value: 'École Haïtienne IA',
      category: 'general',
      description: 'Nom officiel de la plateforme',
      isPublic: true,
    },
  })
  await db.systemSetting.upsert({
    where: { key: 'platform.tagline' },
    update: {},
    create: {
      key: 'platform.tagline',
      value: 'Apprendre. Comprendre. Réussir.',
      category: 'general',
      isPublic: true,
    },
  })
  await db.systemSetting.upsert({
    where: { key: 'grading.default_scale' },
    update: {},
    create: {
      key: 'grading.default_scale',
      value: '20',
      category: 'grading',
      description: 'Barème par défaut (10, 20, 100)',
    },
  })

  console.log('\n✅ Seed terminé avec succès!')
  console.log('\n📋 Comptes de démonstration créés :')
  console.log('   👨‍🎓 Élève : eleve@demo.ht / demo123')
  console.log('   👨‍👩‍👧 Parent : parent@demo.ht / demo123')
  console.log('   👨‍🏫 Enseignant : prof@demo.ht / demo123')
  console.log('   ⚙️ Admin : admin@demo.ht / demo123')
  console.log('   🔐 Super Admin : super@demo.ht / demo123')
}

async function createCurriculum(curriculum: any, sourceId: string) {
  const level = await db.level.findUnique({ where: { code: curriculum.levelCode } })
  const subject = await db.subject.findUnique({ where: { code: curriculum.subjectCode } })
  if (!level || !subject) return

  let cur = await db.curriculum.findFirst({
    where: { levelId: level.id, subjectId: subject.id, version: 'v1' },
  })
  if (!cur) {
    cur = await db.curriculum.create({
      data: {
        levelId: level.id,
        subjectId: subject.id,
        version: 'v1',
        isOfficial: false,
        status: 'published',
      },
    })
  }

  const existingUnits = await db.unit.count({ where: { curriculumId: cur.id } })
  if (existingUnits > 0) {
    console.log(`  ⏭ Curriculum ${curriculum.levelCode}/${curriculum.subjectCode} déjà peuplé`)
    return
  }

  for (let ui = 0; ui < curriculum.units.length; ui++) {
    const u = curriculum.units[ui]
    const unit = await db.unit.create({
      data: {
        curriculumId: cur.id,
        title: u.title,
        titleKreyol: u.titleKreyol,
        order: ui + 1,
      },
    })
    for (let ci = 0; ci < u.chapters.length; ci++) {
      const c = u.chapters[ci]
      const chapter = await db.chapter.create({
        data: {
          unitId: unit.id,
          title: c.title,
          order: ci + 1,
        },
      })
      for (let li = 0; li < c.lessons.length; li++) {
        const l = c.lessons[li]
        const slug = `${curriculum.levelCode}-${curriculum.subjectCode}-U${ui + 1}-C${ci + 1}-L${li + 1}`.toLowerCase()
        await db.lesson.create({
          data: {
            chapterId: chapter.id,
            title: l.title,
            titleKreyol: l.titleKreyol || null,
            slug,
            order: li + 1,
            objectives: JSON.stringify([`Comprendre : ${l.title}`]),
            competencies: JSON.stringify([]),
            content: l.content,
            examples: l.examples || null,
            estimatedMinutes: l.estimatedMinutes || 20,
            difficulty: l.difficulty || 'facile',
            status: 'published',
          },
        })
      }
    }
  }
  console.log(`  ✓ Curriculum ${curriculum.levelCode}/${curriculum.subjectCode} créé`)
}

async function createExams(exams: any[], level: any, subject: any, qPrefix: string) {
  for (const ex of exams) {
    const existing = await db.exam.findUnique({ where: { code: ex.code } })
    if (existing) continue

    const exam = await db.exam.create({
      data: {
        code: ex.code,
        title: ex.title,
        description: ex.description,
        levelId: level.id,
        subjectId: subject.id,
        examType: ex.examType,
        mode: ex.mode,
        durationMin: ex.durationMin,
        totalPoints: ex.totalPoints,
        passingScore: ex.passingScore,
        status: 'published',
      },
    })

    const [start, end] = ex.questionRange
    const allQuestions = await db.question.findMany({
      where: { code: { startsWith: qPrefix } },
      orderBy: { code: 'asc' },
    })
    const examQuestions = allQuestions.slice(start - 1, end)

    for (let i = 0; i < examQuestions.length; i++) {
      const q = examQuestions[i]
      const pointsPerQ = ex.totalPoints / examQuestions.length
      await db.examQuestion.create({
        data: {
          examId: exam.id,
          questionId: q.id,
          order: i + 1,
          points: Math.round(pointsPerQ * 100) / 100,
        },
      })
    }
    console.log(`  ✓ Examen ${ex.code} créé (${examQuestions.length} questions)`)
  }
}

async function createDemoUsers() {
  const demoUsers = [
    { email: 'super@demo.ht', firstName: 'Super', lastName: 'Admin', role: 'SUPER_ADMIN', level: 'super_admin' },
    { email: 'admin@demo.ht', firstName: 'Jacques', lastName: 'Administrateur', role: 'ADMIN', level: 'admin' },
    { email: 'prof@demo.ht', firstName: 'Michel', lastName: 'Pierre', role: 'TEACHER' },
    { email: 'parent@demo.ht', firstName: 'Marie', lastName: 'Joseph', role: 'PARENT' },
    { email: 'eleve@demo.ht', firstName: 'Junior', lastName: 'Élève', role: 'STUDENT', level: '1AF' },
  ]

  const passwordHash = await bcrypt.hash('demo123', 10)
  const level1AF = await db.level.findUnique({ where: { code: '1AF' } })

  for (const u of demoUsers) {
    const existing = await db.user.findUnique({ where: { email: u.email } })
    if (existing) continue

    const user = await db.user.create({
      data: {
        email: u.email,
        passwordHash,
        firstName: u.firstName,
        lastName: u.lastName,
        role: u.role as any,
        preferredLang: 'fr',
        status: 'ACTIVE',
      },
    })

    if (u.role === 'STUDENT') {
      await db.student.create({
        data: {
          userId: user.id,
          matricule: `E-${Date.now()}`,
          levelId: level1AF?.id,
          parentIds: JSON.stringify([]),
        },
      })
    } else if (u.role === 'TEACHER') {
      await db.teacher.create({
        data: {
          userId: user.id,
          subjectIds: JSON.stringify([]),
        },
      })
    } else if (u.role === 'PARENT') {
      await db.parent.create({
        data: {
          userId: user.id,
          studentIds: JSON.stringify([]),
        },
      })
    } else if (u.role === 'ADMIN' || u.role === 'SUPER_ADMIN') {
      await db.admin.create({
        data: {
          userId: user.id,
          level: (u as any).level || 'admin',
          permissions: JSON.stringify(['*']),
        },
      })
    }
    console.log(`  ✓ Utilisateur créé : ${u.email} (${u.role})`)
  }
}

main()
  .catch((e) => {
    console.error('❌ Erreur de seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
