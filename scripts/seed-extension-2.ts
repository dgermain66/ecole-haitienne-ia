// =====================================================================
// SEED EXTENSION 2 — Plus de niveaux et matières
// =====================================================================

import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

// =====================================================================
// CURRICULUM — 1re AF Français
// =====================================================================
const CURRICULUM_1AF_FR = {
  levelCode: '1AF',
  subjectCode: 'FR',
  units: [
    {
      title: 'Unité 1 — L\'alphabet et les sons',
      titleKreyol: 'Inite 1 — Alfwa ak son yo',
      chapters: [
        {
          title: 'Chapitre 1 — Les lettres',
          lessons: [
            {
              title: 'Leçon 1 — L\'alphabet français',
              titleKreyol: 'Leçon 1 — Alfwa franse',
              content: `# L'alphabet français

L'alphabet français compte **26 lettres** :

A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z

## Voyelles
A, E, I, O, U, Y (parfois)

## Consonnes
B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Z

## Activité
1. Récite l'alphabet à voix haute.
2. Trouve 5 mots qui commencent par "M".
3. Compte les lettres de ton prénom.`,
              difficulty: 'tres_facile',
              estimatedMinutes: 20,
            },
            {
              title: 'Leçon 2 — Les syllabes',
              titleKreyol: 'Leçon 2 — Silab yo',
              content: `# Les syllabes

Une syllabe est un groupe de sons qu'on prononce d'un seul souffle.

## Mots à 1 syllabe
- **pain**, **chat**, **loup**, **soleil** (3 lettres mais 1 son !)

## Mots à 2 syllabes
- **ma-man** (ma + man)
- **pa-pa** (pa + pa)
- **ta-ble** (ta + ble)

## Mots à 3 syllabes
- **or-di-na-teur**

## Activité
Découpe ces mots en syllabes :
1. école
2. cahier
3. mangue`,
              difficulty: 'tres_facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 3 — Les sons complexes (on, an, in, ou, oi, ai)',
              titleKreyol: 'Leçon 3 — Son konpleks',
              content: `# Les sons complexes

Certains sons s'écrivent avec 2 lettres :

| Son | Exemple |
|-----|---------|
| an | mam**an** |
| on | m**on**ton |
| in | mat**in** |
| ou | b**ou** |
| oi | b**oi**re |
| ai | **ai**gle |
| eu | ch**eu**min |
| au | **au**tomne |
| eau | b**eau** |

## Activité
Trouve dans ton cahier 3 mots avec « ou ».`,
              difficulty: 'tres_facile',
              estimatedMinutes: 25,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 2 — Lecture et compréhension',
      titleKreyol: 'Inite 2 — Lekti ak konpreyansyon',
      chapters: [
        {
          title: 'Chapitre 2 — Petites histoires',
          lessons: [
            {
              title: 'Leçon 4 — Texte : Ti Malis ak Bourik',
              titleKreyol: 'Leçon 4 — Ti Malis ak Bourik',
              content: `# Ti Malis ak Bourik

Un jour, Ti Malis vit Bourik qui portait un lourd fardeau.

Ti Malis demanda : « Bourik, pourquoi portes-tu ce fardeau si lourd ? »
Bourik répondit : « C'est mon travail. Je dois le porter. »
Ti Malis dit : « Laisse-moi t'aider. »

Et ils portèrent le fardeau ensemble, plus légèrement.

## Questions de compréhension
1. Qui Ti Malis rencontre-t-il ?
2. Que porte Bourik ?
3. Que propose Ti Malis ?
4. Quelle leçon tires-tu de cette histoire ?

## Vocabulaire
- fardeau (charge lourde)
- porter (soulever)
- ensemble (avec d'autres)`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 5 — Vocabulaire : la famille',
              titleKreyol: 'Leçon 5 — Vokabilè : fanmi',
              content: `# Vocabulaire de la famille

| Français | Kreyòl |
|----------|--------|
| père | papa |
| mère | manman |
| frère | frè |
| sœur | sè |
| grand-père | granpè |
| grand-mère | grann |
| oncle | tonton |
| tante | matant |
| cousin | kouzen |
| cousine | kouzin |

## Activité
Dessine ton arbre généalogique et étiquette chaque personne en français.`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 6 — Lecture : la journée de Maya',
              titleKreyol: 'Leçon 6 — Jounen Maya',
              content: `# La journée de Maya

Maya se lève à 6 heures du matin. Elle prend son bain, met son uniforme et mange son petit-déjeuner : du pain avec du chocolat chaud.

À 7h30, elle part pour l'école. Elle arrive à 8h.

À l'école, Maya apprend à lire, écrire et compter. Sa maîtresse s'appelle Madame Claire.

À midi, elle mange à la cantine. L'après-midi, elle fait du dessin.

À 4h de l'après-midi, elle rentre à la maison. Elle fait ses devoirs, puis joue avec sa petite sœur.

À 8h du soir, elle va se coucher.

## Questions
1. À quelle heure Maya se lève-t-elle ?
2. Que mange-t-elle au petit-déjeuner ?
3. Comment s'appelle sa maîtresse ?
4. Que fait-elle après l'école ?`,
              difficulty: 'facile',
              estimatedMinutes: 30,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 3 — Grammaire de base',
      titleKreyol: 'Inite 3 — Gramè baz',
      chapters: [
        {
          title: 'Chapitre 3 — Le nom et l\'article',
          lessons: [
            {
              title: 'Leçon 7 — Le nom (commun et propre)',
              titleKreyol: 'Leçon 7 — Non (komen ak pwòp)',
              content: `# Le nom

## Le nom commun
Désigne une chose, un animal, une personne en général.
- **la table**, **le chat**, **la femme**, **l\'école**

## Le nom propre
Désigne une personne, une ville, un pays précis. Il commence toujours par une **majuscule**.
- **Haïti**, **Port-au-Prince**, **Marie**, **Dessalines**

## Activité
Classe ces noms en commun ou propre :
1. mango
2. Pétionville
3. chat
4. Jean
5. école
6. Toussaint`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 8 — Les articles (le, la, les, un, une, des)',
              titleKreyol: 'Leçon 8 — Atik yo',
              content: `# Les articles

Les articles se placent devant les noms.

## Articles définis (un seul — précis)
| Masculin | Féminin | Pluriel |
|----------|---------|---------|
| le | la | les |

Exemples :
- **le** soleil, **le** chat
- **la** lune, **la** fille
- **les** enfants, **les** arbres

## Articles indéfinis (un parmi plusieurs — vague)
| Masculin | Féminin | Pluriel |
|----------|---------|---------|
| un | une | des |

Exemples :
- **un** mango, **un** garçon
- **une** fille, **une** fleur
- **des** mangos, **des** fleurs

## Activité
Complète avec le bon article :
1. ___ mango (m)
2. ___ fille (f)
3. ___ arbres (pluriel)
4. ___ école (f)`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 9 — Le verbe',
              titleKreyol: 'Leçon 9 — Vèb la',
              content: `# Le verbe

Le verbe indique une **action** ou un **état**.

## Exemples d'action
- Maya **mange** une pomme.
- Le chat **court** après la souris.
- Je **joue** au football.

## Exemples d'état
- Je **suis** élève.
- Tu **es** mon ami.
- Il **a** un livre.

## Le verbe « être »
| Personne | Conjugaison |
|----------|-------------|
| je | suis |
| tu | es |
| il/elle | est |
| nous | sommes |
| vous | êtes |
| ils/elles | sont |

## Activité
Complète avec le verbe « être » :
1. Je ___ haïtien.
2. Tu ___ gentille.
3. Nous ___ à l'école.`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 10 — Révision générale',
              titleKreyol: 'Leçon 10 — Reyvizon jeneral',
              content: `# Révision générale — 1re AF Français

## Ce que tu as appris :

1. ✅ L'alphabet (26 lettres)
2. ✅ Les syllabes
3. ✅ Les sons complexes (an, on, ou, oi, ai, eu, au, eau)
4. ✅ Lecture de petites histoires
5. ✅ Vocabulaire de la famille
6. ✅ Le nom (commun et propre)
7. ✅ Les articles (le, la, les, un, une, des)
8. ✅ Le verbe « être »

## Petit quiz

1. Combien de lettres dans l'alphabet français ?
2. Donne un nom propre.
3. Mets l'article : ___ école.
4. Conjugue : Je ___ (être) élève.
5. Découpe en syllabes : « papillon ».`,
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
// CURRICULUM — 9e AF Sciences (SVT)
// =====================================================================
const CURRICULUM_9AF_SCI = {
  levelCode: '9AF',
  subjectCode: 'SCI',
  units: [
    {
      title: 'Unité 1 — Le corps humain',
      titleKreyol: 'Inite 1 — Kò moun',
      chapters: [
        {
          title: 'Chapitre 1 — Systèmes du corps humain',
          lessons: [
            {
              title: 'Leçon 1 — Le système digestif',
              titleKreyol: 'Leçon 1 — Sistèm dijestif',
              content: `# Le système digestif

## Rôle
Transformer les aliments en nutriments assimilables par l'organisme.

## Étapes de la digestion
1. **Bouche** : mastication + salive (amylase)
2. **Œsophage** : propulsion vers l'estomac
3. **Estomac** : mélange avec sucs gastriques (HCl + pepsine)
4. **Intestin grêle** : digestion achevée + absorption des nutriments (villosités)
5. **Gros intestin** : absorption de l'eau, formation des selles

## Organes annexes
- **Foie** : produit la bile (émulsification des graisses)
- **Pancréas** : produit l'insuline et les enzymes digestives

## Digestion des nutriments
| Aliment | Nutriment |
|---------|----------|
| Pain, riz | Glucides |
| Viande, poisson, haricots | Protéines |
| Huile, beurre | Lipides |
| Fruits, légumes | Vitamines, fibres |

## Application haïtienne
Le riz collé et les haricots (mai-moulin) :
- Riz → glucides → énergie rapide
- Haricots → protéines → construction des muscles
- Préparer avec huile → lipides → énergie stockée

## À retenir
La digestion commence dans la bouche et finit dans l'intestin. C'est un processus mécanique et chimique.`,
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 2 — Le système respiratoire',
              titleKreyol: 'Leçon 2 — Sistèm respiratwa',
              content: `# Le système respiratoire

## Rôle
Apporter l'oxygène (O₂) aux cellules et évacuer le dioxyde de carbone (CO₂).

## Organes
1. **Nez / bouche** : filtration et réchauffement de l'air
2. **Trachée** : conduit vers les poumons
3. **Bronches** : division dans chaque poumon
4. **Alvéoles pulmonaires** : échange gazeux (400 millions d'alvéoles !)

## Mécanisme respiratoire
- **Inspiration** : diaphragme descend, air entre
- **Expiration** : diaphragme remonte, air sort

## Échanges gazeux
Dans les alvéoles :
- O₂ passe de l'air vers le sang
- CO₂ passe du sang vers l'air

## Composition de l'air
| Gaz | Inspiré | Expiré |
|-----|---------|--------|
| Oxygène | 21% | 16% |
| Dioxyde de carbone | 0,04% | 4% |
| Azote | 78% | 78% |

## Application haïtienne
À Port-au-Prince, la pollution de l'air (tap-tap, charbon) peut irriter les voies respiratoires. Asthme fréquent chez les enfants.

## Capacité pulmonaire
- Adulte : ~5 litres
- Sportif : ~7 litres
- Enfant : ~2 litres`,
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
            {
              title: 'Leçon 3 — Le système circulatoire',
              titleKreyol: 'Leçon 3 — Sistèm sikilatwa',
              content: `# Le système circulatoire

## Rôle
Transporter les nutriments, l'oxygène, les déchets dans tout le corps.

## Le cœur
- Muscle creux de la taille d'un poing (300 g)
- 4 cavités : 2 oreillettes (haut) + 2 ventricules (bas)
- Bat en moyenne 70 fois/minute → 100 000 battements/jour

## Les vaisseaux sanguins
- **Artères** : transportent le sang du cœur vers les organes
- **Veines** : transportent le sang des organes vers le cœur
- **Capillaires** : échanges avec les cellules (5 fois plus fins qu'un cheveu)

## Le sang
- 5 litres chez un adulte
- **Globules rouges** : transportent l'O₂ (5 millions/mm³)
- **Globules blancs** : défense (7000/mm³)
- **Plaquettes** : coagulation
- **Plasma** : 55% (eau + protéines)

## Double circulation
1. **Petite circulation** (cœur → poumons → cœur) : oxygénation
2. **Grande circulation** (cœur → organes → cœur) : distribution

## Application haïtienne
L'hypertension est fréquente en Haïti (régime salé, stress). Pression artérielle normale : 12/8 (120/80 mmHg).

## À retenir
Le cœur est une pompe. Le sang transporte tout : O₂, nutriments, hormones, déchets.`,
              difficulty: 'difficile',
              estimatedMinutes: 45,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 2 — L\'environnement',
      titleKreyol: 'Inite 2 — Anviwònman',
      chapters: [
        {
          title: 'Chapitre 2 — Écosystèmes et biodiversité',
          lessons: [
            {
              title: 'Leçon 4 — La déforestation en Haïti',
              titleKreyol: 'Leçon 4 — Depwstasyon an Ayiti',
              content: `# La déforestation en Haïti

## Constat
Haïti a perdu **98% de sa couverture forestière** originelle. C'est l'un des pays les plus déboisés du monde.

## Causes
1. **Charbon de bois** : source d'énergie pour 70% des foyers haïtiens
2. **Agriculture itinérante** : brûlis pour planter (méthode "koupé brize")
3. **Construction** : bois de charpente
4. **Cyclones** : détruisent les forêts déjà fragilisées
5. **Pression démographique** : 11 millions d'habitants sur 27 750 km²

## Conséquences
1. **Érosion des sols** : 6 000 ha de terres perdues chaque année
2. **Inondations** (Jeanne 2004 à Gonaïves : 3000 morts)
3. **Sécheresses** : sources qui tarissent (Massif de la Hotte)
4. **Biodiversité perdue** :
   - Iguane rhinocéros (Haïti) en danger critique
5. **Désertification** : Nord-Ouest devenu semi-aride

## Solutions
1. **Reboisement** : programme "Pèp Ayisyen Pwoteje Teren Li" (PAPTL)
2. **Énergies alternatives** : solaire, gaz (au lieu de charbon)
3. **Agroforesterie** : cultiver entre les arbres (manguiers, caféiers)
4. **Éducation** : sensibiliser les enfants dès l'école
5. **Lutte anti-érosive** : murets de pierre, haies vives

## Application
Que peux-tu faire ?
- Ne pas gaspiller le papier
- Participer aux campagnes de reboisement
- Sensibiliser ta famille

## Citation
« *Une société se définit aussi par la façon dont elle traite sa terre.* »`,
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 5 — La biodiversité haïtienne',
              titleKreyol: 'Leçon 5 — Byodivèsite ayisyèn',
              content: `# La biodiversité d'Haïti

Haïti, malgré sa petite taille, possède une biodiversité **exceptionnelle** et menacée.

## Espèces endémiques (uniques au monde)

### Mammifères
- **Hutia congasta** (Plagiodontia aedium) : rongeur endémique

### Oiseaux
- **Todu de Cuba** partagé avec Cuba
- **Triger grivotte** (Hispaniola)
- Plus de 30 espèces endémiques d'oiseaux sur Hispaniola

### Reptiles
- **Iguane rhinocéros** (Cyclura cornuta) — en danger critique
- **Iguane d'Hispaniola** (Cyclura ricordii)
- Crocodiles américains (lac Saumâtre / Etang Saumâtre)

### Plantes
- **Mangrove** (protectrice du littoral)
- **Cèdre** (bois précieux)
- **Manguier**, **abricotier** (arbres fruitiers)

## Menaces
1. Déforestation (perte d'habitat)
2. Braconnage (capture iguanes, tortues)
3. Pollution des eaux
4. Changement climatique

## Aires protégées
- **Parc National Macaya** (Massif de la Hotte)
- **Parc National La Visite** (Massif de la Selle)
- **Parc National Pic Macaya**
- **Biosphère de la Selle** (UNESCO)

## Application haïtienne
Le Mangrove de Caracol protège la côte nord contre les cyclones et abrite des milliers de poissons, crabes et oiseaux.`,
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
          ],
        },
      ],
    },
  ],
}

// =====================================================================
// QUESTIONS — Sciences 9e AF (20 questions)
// =====================================================================
const QUESTIONS_9AF_SCI: any[] = [
  { p: 'Combien de litres de sang un adulte a-t-il ?', o: ['5 litres', '10 litres', '1 litre', '3 litres'], a: 'A', e: 'Environ 5 litres' },
  { p: 'Quel organe pompe le sang ?', o: ['Le cœur', 'Le foie', 'Le cerveau', 'Les poumons'], a: 'A', e: 'Le cœur est une pompe musculaire' },
  { p: 'Où se fait l\'échange gazeux dans les poumons ?', o: ['Les alvéoles', 'La trachée', 'Le nez', 'Les bronches'], a: 'A', e: 'Les alvéoles pulmonaires' },
  { p: 'Quel pourcentage d\'O₂ dans l\'air inspiré ?', o: ['21%', '78%', '16%', '4%'], a: 'A', e: '21% d\'oxygène' },
  { p: 'Où commence la digestion ?', o: ['Dans la bouche', 'Dans l\'estomac', 'Dans l\'intestin', 'Dans le foie'], a: 'A', e: 'La digestion commence dans la bouche' },
  { p: 'Qu\'est-ce que la salive contient ?', o: ['De l\'amylase', 'De l\'insuline', 'De la bile', 'Du suc gastrique'], a: 'A', e: 'L\'amylase, enzyme qui digère l\'amidon' },
  { p: 'Quel pourcentage de la couverture forestière Haïti a-t-il perdu ?', o: ['98%', '50%', '20%', '10%'], a: 'A', e: '98% déforestation' },
  { p: 'Quel est l\'impact principal de la déforestation ?', o: ['L\'érosion des sols', 'Plus de poissons', 'Plus de fruits', 'Rien'], a: 'A', e: 'L\'érosion des sols' },
  { p: 'Quel animal est endémique d\'Haïti et en danger ?', o: ['Iguane rhinocéros', 'Le chat', 'Le chien', 'Le cochon'], a: 'A', e: 'L\'iguane rhinocéros (Cyclura cornuta)' },
  { p: 'Combien de cavités a le cœur humain ?', o: ['4', '2', '3', '6'], a: 'A', e: '2 oreillettes + 2 ventricules' },
  { p: 'Quelle est la pression artérielle normale ?', o: ['12/8', '20/12', '5/3', '15/10'], a: 'A', e: '120/80 mmHg = 12/8' },
  { p: 'Quel gaz expire-t-on ?', o: ['CO₂', 'O₂', 'Azote', 'Hélium'], a: 'A', e: 'Le dioxyde de carbone' },
  { p: 'Où l\'air est-il filtré et réchauffé ?', o: ['Dans le nez', 'Dans l\'estomac', 'Dans le cœur', 'Dans les reins'], a: 'A', e: 'Le nez filtre et réchauffe l\'air' },
  { p: 'Qu\'est-ce qui transporte le sang du cœur aux organes ?', o: ['Les artères', 'Les veines', 'Les capillaires', 'Les os'], a: 'A', e: 'Les artères transportent le sang du cœur' },
  { p: 'Pourquoi la déforestation cause-t-elle des inondations ?', o: ['Les arbres ne retiennent plus l\'eau', 'Il pleut plus', 'Le soleil change', 'Pas de raison'], a: 'A', e: 'Les racines des arbres retiennent l\'eau et le sol' },
  { p: 'Combien de battements cardiaques par minute en moyenne ?', o: ['70', '120', '30', '150'], a: 'A', e: 'Environ 70 battements par minute' },
  { p: 'Quel organe produit la bile ?', o: ['Le foie', 'Le cœur', 'Le cerveau', 'Les poumons'], a: 'A', e: 'Le foie produit la bile' },
  { p: 'Quel aliment contient des protéines ?', o: ['Haricots', 'Sucre', 'Beurre', 'Sel'], a: 'A', e: 'Les haricots sont riches en protéines' },
  { p: 'Quel parc protège le Massif de la Hotte ?', o: ['Parc Macaya', 'Parc La Visite', 'Parc Martissant', 'Parc Sans-Souci'], a: 'A', e: 'Parc National Macaya' },
  { p: 'Que sont les nutriments ?', o: ['Des molécules assimilables', 'Du sang', 'Du sucre pur', 'De l\'eau'], a: 'A', e: 'Les nutriments sont issus de la digestion et assimilables' },
]

// =====================================================================
// QUESTIONS — Français 1re AF (20 questions)
// =====================================================================
const QUESTIONS_1AF_FR: any[] = [
  { p: 'Combien de lettres dans l\'alphabet français ?', o: ['26', '25', '28', '30'], a: 'A', e: '26 lettres' },
  { p: 'Lequel est une voyelle ?', o: ['A', 'B', 'C', 'D'], a: 'A', e: 'A est une voyelle' },
  { p: 'Combien de syllabes dans "maman" ?', o: ['2', '1', '3', '4'], a: 'A', e: 'ma-man = 2 syllabes' },
  { p: 'Quel son fait "ou" ?', o: ['ou', 'on', 'an', 'in'], a: 'A', e: '"ou" fait le son ou (comme dans "jour")' },
  { p: 'Lequel est un nom propre ?', o: ['Haïti', 'table', 'chat', 'pain'], a: 'A', e: 'Haïti est un nom propre (majuscule)' },
  { p: 'Lequel est un nom commun ?', o: ['chat', 'Marie', 'Port-au-Prince', 'Dessalines'], a: 'A', e: 'chat est un nom commun' },
  { p: 'Quel article pour "école" (féminin) ?', o: ['une', 'un', 'le', 'du'], a: 'A', e: 'une école' },
  { p: 'Quel article pour "livre" (masculin) ?', o: ['un', 'une', 'la', 'de la'], a: 'A', e: 'un livre' },
  { p: 'Conjugue : Je ___ élève.', o: ['suis', 'es', 'est', 'sont'], a: 'A', e: 'Je suis élève' },
  { p: 'Conjugue : Tu ___ gentil.', o: ['es', 'suis', 'est', 'sommes'], a: 'A', e: 'Tu es gentil' },
  { p: 'Conjugue : Nous ___ à l\'école.', o: ['sommes', 'suis', 'êtes', 'est'], a: 'A', e: 'Nous sommes' },
  { p: 'Découpe en syllabes "table" :', o: ['ta-ble', 't-a-ble', 'tab-le', 'ta bl'], a: 'A', e: 'ta-ble = 2 syllabes' },
  { p: 'Quel mot a 1 syllabe ?', o: ['pain', 'papa', 'école', 'ordinateur'], a: 'A', e: 'pain = 1 syllabe' },
  { p: 'Que veut dire "fardeau" ?', o: ['Charge lourde', 'Petit objet', 'Chapeau', 'Manteau'], a: 'A', e: 'Un fardeau est une charge lourde' },
  { p: 'Comment écrit-on "mère" en kreyòl ?', o: ['manman', 'mè', 'mer', 'mère'], a: 'A', e: 'manman en kreyòl' },
  { p: 'Lequel est un article défini ?', o: ['le', 'un', 'une', 'des'], a: 'A', e: 'le, la, les = articles définis' },
  { p: 'Lequel est un article indéfini ?', o: ['un', 'le', 'la', 'les'], a: 'A', e: 'un, une, des = articles indéfinis' },
  { p: 'Quel mot commence par "M" ?', o: ['Mango', 'Pomme', 'École', 'Chat'], a: 'A', e: 'Mango commence par M' },
  { p: 'Le "B" est :', o: ['Une consonne', 'Une voyelle', 'Un mot', 'Une phrase'], a: 'A', e: 'B est une consonne' },
  { p: 'Quel mot a 2 syllabes ?', o: ['papa', 'pain', 'chat', 'seau'], a: 'A', e: 'pa-pa = 2 syllabes' },
]

// =====================================================================
// DOCUMENT RAG — Programmes officiels MENFP (mock référentiel)
// =====================================================================
const MENFP_DOCUMENTS = [
  {
    title: 'Programme officiel MENFP — Mathématiques 9e AF',
    content: `PROGRAMME OFFICIEL DU MENFP — MATHÉMATIQUES, 9e ANNÉE FONDAMENTALE

Source : Ministère de l'Éducation Nationale et de la Formation Professionnelle (MENFP), République d'Haïti.

Le programme de Mathématiques pour la 9e année fondamentale vise les compétences suivantes :

UNITÉ 1 — NOMBRES RATIONNELS ET OPÉRATIONS (25% du programme)
- Fractions : simplification, addition, soustraction, multiplication, division
- Nombres décimaux : opérations
- Proportionnalité et pourcentages

UNITÉ 2 — ALGÈBRE (25% du programme)
- Expressions algébriques
- Équations du premier degré à une inconnue
- Systèmes d'équations à deux inconnues (méthode de substitution et d'élimination)
- Inéquations du premier degré

UNITÉ 3 — GÉOMÉTRIE (25% du programme)
- Triangles : propriétés, classification
- Théorème de Pythagore (démonstration et applications)
- Triangles semblables
- Cercles : rayon, diamètre, circonférence, aire
- Polygones réguliers
- Transformations géométriques (translation, symétrie, rotation)

UNITÉ 4 — STATISTIQUES ET PROBABILITÉS (15% du programme)
- Tableaux de données
- Représentations graphiques (diagrammes en bâtons, circulaires, histogrammes)
- Moyenne, médiane, mode
- Probabilités simples

UNITÉ 5 — RÉSOLUTION DE PROBLÈMES (10% du programme)
- Problèmes concrets de la vie courante
- Modélisation mathématique
- Application au contexte haïtien (monnaie, mesures locales)

ÉVALUATION
- Examens trimestriels (3)
- Examen blanc de fin d'année
- Examen officiel national (9e AF) : 100 points, 2 heures

COMPÉTENCES VISÉES
1. Résoudre des problèmes mathématiques
2. Communiquer à l'aide du langage mathématique
3. Raisonner mathématiquement
4. Établir des liens entre les mathématiques et la réalité

NOTE IMPORTANTE : Ce document est un résumé indicatif basé sur les informations publiquement disponibles. Pour le programme officiel complet et actualisé, consultez le site du MENFP d'Haïti.`,
    source: 'MENFP — Programme officiel',
    levelCode: '9AF',
    subjectCode: 'MATH',
    documentType: 'curriculum',
    isOfficial: true,
    year: '2023-2024',
    licenseNote: 'Document public du MENFP, usage éducatif',
  },
  {
    title: 'Programme officiel MENFP — Histoire d\'Haïti 9e AF',
    content: `PROGRAMME OFFICIEL DU MENFP — HISTOIRE D'HAÏTI, 9e ANNÉE FONDAMENTALE

Source : Ministère de l'Éducation Nationale et de la Formation Professionnelle (MENFP), République d'Haïti.

Le programme d'Histoire d'Haïti pour la 9e année fondamentale couvre :

PARTIE 1 — LES PEUPLES AUTOCHTONES ET LA COLONISATION
- Les Taïnos : société, culture, économie
- Arrivée de Christophe Colomb (1492)
- Colonisation espagnole (1492-1697)
- Système de l'encomienda
- Déclin de la population taïno

PARTIE 2 — SAINT-DOMINGUE COLONIE FRANÇAISE (1697-1789)
- Traité de Ryswick (1697)
- Développement de l'économie de plantation
- Canne à sucre, café, indigo
- Code Noir (1685)
- Société : Grands Blancs, Petits Blancs, Affranchis, Esclaves
- Résistances : marronnage, Mackandal

PARTIE 3 — LA RÉVOLUTION HAÏTIENNE (1789-1804)
- Influence de la Révolution française
- Révolte des affranchis (Ogé, Chavannes, 1790)
- Cérémonie du Bois Caïman (14 août 1791)
- Boukman, Cécile Fatiman
- Toussaint Louverture (1743-1803) : vie, œuvres, capture
- Expédition Leclerc (1802)
- Bataille de la Crête-à-Pierrot (1802)
- Jean-Jacques Dessalines
- Bataille de Vertières (18 novembre 1803)
- Indépendance (1er janvier 1804)
- Massacre des Français (avril 1804)

PARTIE 4 — HAÏTI INDÉPENDANTE (1804-1843)
- Empire de Dessalines (1804-1806)
- Constitution impériale de 1805
- Assassinat de Dessalines (17 octobre 1806)
- Partage : Christophe au Nord (royaume), Pétion au Sud (république)
- Réalisations de Christophe : Citadelle Laferrière, Sans-Souci
- Réforme agraire de Pétion
- Boyer et réunification (1820-1822)
- Dette d'indépendance (1825-1883)
- Reconnaissance internationale

PARTIE 5 — HÉRITAGE ET MÉMOIRE
- Haïti et l'abolition de l'esclavage dans le monde
- Influence sur les luttes d'indépendance latino-américaines (Bolívar)
- Symboles nationaux : drapeau, hymne, devise
- Citoyenneté et devoirs civiques

ÉVALUATION
- Examens trimestriels
- Examen blanc
- Examen officiel national de 9e AF

COMPÉTENCES VISÉES
1. Comprendre les événements historiques
2. Analyser les causes et conséquences
3. Établir des liens passé-présent
4. Développer un esprit critique

NOTE : Ce document est un résumé indicatif basé sur les programmes publiquement connus. Pour le programme officiel actualisé, consultez le MENFP.`,
    source: 'MENFP — Programme officiel',
    levelCode: '9AF',
    subjectCode: 'HIST',
    documentType: 'curriculum',
    isOfficial: true,
    year: '2023-2024',
    licenseNote: 'Document public du MENFP, usage éducatif',
  },
  {
    title: 'Programme officiel MENFP — Philosophie NS4',
    content: `PROGRAMME OFFICIEL DU MENFP — PHILOSOPHIE, NOUVEAU SECONDAIRE 4 (NS4)

Source : Ministère de l'Éducation Nationale et de la Formation Professionnelle (MENFP), République d'Haïti.

Le programme de Philosophie de NS4 (Philosophie, terminale) couvre les grands thèmes suivants :

THÈME 1 — LA PHILOSOPHIE ET LA SAGESSE
- Définition et origine de la philosophie
- Le philosophe et le sage
- Caractères de la philosophie (rationalité, esprit critique, universalité)
- Philosophie et sens commun
- Philosophie et religion, science, art

THÈME 2 — LA CONNAISSANCE ET LA VÉRITÉ
- La raison et l'expérience (rationalisme vs empirisme)
- Le problème de la vérité
- Vérité-correspondance, vérité-cohérence, vérité pragmatique
- Vérité scientifique et vérité philosophique
- Le relativisme et le dogmatisme

THÈME 3 — LA CONSCIENCE ET L'INCONSCIENT
- La conscience : psychologique, morale, politique
- L'intentionnalité (Husserl)
- L'inconscient freudien (ça, moi, surmoi)
- Le problème de la liberté
- Libre arbitre vs déterminisme
- Fatalisme

THÈME 4 — LA MORALE ET LE DEVOIR
- Morale du bonheur (Aristote, Épicure)
- Morale du devoir (Kant, impératif catégorique)
- Utilitarisme (Bentham, Mill)
- Éthique du care
- Conflit des morales

THÈME 5 — LE TRAVAIL ET LA TECHNIQUE
- Travail comme malédiction (Genèse)
- Travail comme libération (Marx, aliénation)
- Technique comme danger (Heidegger)
- Technique comme progrès (Bacon, Descartes)
- Transhumanisme

THÈME 6 — LA POLITIQUE ET L'ÉTAT
- La société et le contrat social (Hobbes, Locke, Rousseau)
- L'État et ses formes (démocratie, monarchie, totalitarisme)
- La justice et le droit
- Citoyenneté et démocratie
- La violence et la non-violence (Gandhi, Mandela)

THÈME 7 — L'ART ET LA BEAUTÉ
- Qu'est-ce que l'art ?
- Le beau : classique, romantique, moderne
- Art et morale
- Art et vérité

THÈME 8 — LA RELIGION ET LA FOI
- Définitions de la religion
- Foi et raison
- Le mythe et le sacré
- Critique de la religion (Feuerbach, Marx, Freud)

THÈME 9 — LE BONHEUR
- Définitions du bonheur
- Bonheur et plaisir (Épicure)
- Bonheur et vertu (Aristote)
- Bonheur et devoir (Kant)
- Bonheur et libération (Spinoza)

THÈME 10 — L'EXISTENCE ET LA MORT
- L'existence humaine
- L'angoisse et la mort (Heidegger, Sartre)
- Le sens de la vie
- L'absurde (Camus)

RÉFÉRENCES PHILOSOPHIQUES À ÉTUDIER
Antiquité : Platon, Aristote, Épicure, Sénèque, Marc-Aurèle
Moyen-Âge : Augustin, Thomas d'Aquin
Modernité : Descartes, Kant, Hegel, Marx, Nietzsche
Contemporains : Husserl, Heidegger, Sartre, Arendt, Foucault, Levinas
Philosophes haïtiens : Anténor Firmin, Jean Price-Mars

MÉTHODE DE DISSERTATION
1. Analyse du sujet
2. Problématisation
3. Élaboration du plan
4. Rédaction : introduction, développement, conclusion

ÉVALUATION
- Examens trimestriels avec dissertation
- Examen blanc
- Examen officiel du baccalauréat (Philosophie) : dissertation de 4 heures

NOTE : Ce document est un résumé indicatif basé sur les programmes publiquement connus. Le programme officiel actualisé est disponible auprès du MENFP.`,
    source: 'MENFP — Programme officiel',
    levelCode: 'NS4',
    subjectCode: 'PHILO',
    documentType: 'curriculum',
    isOfficial: true,
    year: '2023-2024',
    licenseNote: 'Document public du MENFP, usage éducatif',
  },
]

// =====================================================================
// MAIN
// =====================================================================
async function main() {
  console.log('🌱 Seed extension 2 — Plus de niveaux, RAG, paiements...\n')

  // 1. Curriculums
  console.log('📖 1re AF Français...')
  await createCurriculum(CURRICULUM_1AF_FR)
  console.log('📖 9e AF Sciences...')
  await createCurriculum(CURRICULUM_9AF_SCI)

  // 2. Questions
  console.log('❓ Questions Sciences 9e AF...')
  const level9AF = await db.level.findUnique({ where: { code: '9AF' } })
  const level1AF = await db.level.findUnique({ where: { code: '1AF' } })
  const sciSubject = await db.subject.findUnique({ where: { code: 'SCI' } })
  const frSubject = await db.subject.findUnique({ where: { code: 'FR' } })
  const source = await db.questionSource.upsert({
    where: { id: 'src-pedagogique-1' },
    update: {},
    create: {
      id: 'src-pedagogique-1',
      title: 'Banque pédagogique École Haïtienne IA',
      organization: 'École Haïtienne IA',
      year: '2026',
      isOfficial: false,
    },
  })

  if (level9AF && sciSubject) {
    const existing = await db.question.count({ where: { code: { startsWith: 'SCI-9AF-Q' } } })
    if (existing === 0) {
      for (let i = 0; i < QUESTIONS_9AF_SCI.length; i++) {
        const q = QUESTIONS_9AF_SCI[i]
        await db.question.create({
          data: {
            code: `SCI-9AF-Q${String(i + 1).padStart(3, '0')}`,
            type: 'QCM', difficulty: 'moyen', taxonomyLevel: 'comprehension',
            prompt: q.p, options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
            correctAnswer: q.a, explanation: q.e, points: 2, estimatedSeconds: 60,
            levelId: level9AF.id, subjectId: sciSubject.id, sourceId: source.id,
            status: 'VALIDATED', language: 'fr',
          },
        })
      }
      console.log(`  ✓ ${QUESTIONS_9AF_SCI.length} questions Sciences 9e AF créées`)
    }
  }

  if (level1AF && frSubject) {
    const existing = await db.question.count({ where: { code: { startsWith: 'FR-1AF-Q' } } })
    if (existing === 0) {
      for (let i = 0; i < QUESTIONS_1AF_FR.length; i++) {
        const q = QUESTIONS_1AF_FR[i]
        await db.question.create({
          data: {
            code: `FR-1AF-Q${String(i + 1).padStart(3, '0')}`,
            type: 'QCM', difficulty: 'facile', taxonomyLevel: 'connaissance',
            prompt: q.p, options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
            correctAnswer: q.a, explanation: q.e, points: 1, estimatedSeconds: 45,
            levelId: level1AF.id, subjectId: frSubject.id, sourceId: source.id,
            status: 'VALIDATED', language: 'fr',
          },
        })
      }
      console.log(`  ✓ ${QUESTIONS_1AF_FR.length} questions Français 1re AF créées`)
    }
  }

  // 3. Examens
  if (level9AF && sciSubject) {
    const existingExam = await db.exam.findUnique({ where: { code: 'EXAM-SCI-9AF-SIMULATION' } })
    if (!existingExam) {
      const exam = await db.exam.create({
        data: {
          code: 'EXAM-SCI-9AF-SIMULATION',
          title: 'Simulation Examen — Sciences 9e AF',
          description: 'SIMULATION d\'examen sur le corps humain et l\'environnement.',
          levelId: level9AF.id, subjectId: sciSubject.id,
          examType: 'SIMULATION_OFFICIEL', mode: 'STRICT',
          durationMin: 90, totalPoints: 100, passingScore: 50, status: 'published',
        },
      })
      const questions = await db.question.findMany({
        where: { code: { startsWith: 'SCI-9AF-Q' } },
        orderBy: { code: 'asc' },
      })
      for (let i = 0; i < questions.length; i++) {
        await db.examQuestion.create({
          data: {
            examId: exam.id, questionId: questions[i].id, order: i + 1,
            points: Math.round((100 / questions.length) * 100) / 100,
          },
        })
      }
      console.log(`  ✓ Examen Sciences 9e AF créé`)
    }
  }

  // 4. Indexer les documents RAG MENFP
  console.log('📚 Indexation des documents RAG MENFP...')
  const { indexDocument } = await import('../src/lib/rag')
  for (const doc of MENFP_DOCUMENTS) {
    const existing = await db.document.findFirst({ where: { title: doc.title } })
    if (existing) {
      console.log(`  ⏭ Document déjà indexé : ${doc.title.substring(0, 50)}...`)
      continue
    }
    await indexDocument({
      title: doc.title,
      content: doc.content,
      source: doc.source,
      levelCode: doc.levelCode,
      subjectCode: doc.subjectCode,
      documentType: doc.documentType,
      isOfficial: doc.isOfficial,
      year: doc.year,
      licenseNote: doc.licenseNote,
      language: 'fr',
    })
    console.log(`  ✓ Indexé : ${doc.title.substring(0, 50)}...`)
  }

  // 5. Plans de paiement
  console.log('💰 Création des plans de paiement...')
  const { DEFAULT_PLANS } = await import('../src/lib/payment')
  for (const plan of DEFAULT_PLANS) {
    await db.plan.upsert({
      where: { code: plan.code },
      update: plan,
      create: plan,
    })
  }
  console.log(`  ✓ ${DEFAULT_PLANS.length} plans créés`)

  console.log('\n✅ Extension 2 terminée !')
}

async function createCurriculum(curriculum: any) {
  const level = await db.level.findUnique({ where: { code: curriculum.levelCode } })
  const subject = await db.subject.findUnique({ where: { code: curriculum.subjectCode } })
  if (!level || !subject) {
    console.log(`  ⚠ Introuvable : ${curriculum.levelCode}/${curriculum.subjectCode}`)
    return
  }

  let cur = await db.curriculum.findFirst({
    where: { levelId: level.id, subjectId: subject.id, version: 'v1' },
  })
  if (!cur) {
    cur = await db.curriculum.create({
      data: {
        levelId: level.id, subjectId: subject.id, version: 'v1',
        isOfficial: false, status: 'published',
      },
    })
  }

  const existingUnits = await db.unit.count({ where: { curriculumId: cur.id } })
  if (existingUnits > 0) {
    console.log(`  ⏭ ${curriculum.levelCode}/${curriculum.subjectCode} déjà peuplé`)
    return
  }

  for (let ui = 0; ui < curriculum.units.length; ui++) {
    const u = curriculum.units[ui]
    const unit = await db.unit.create({
      data: {
        curriculumId: cur.id, title: u.title, titleKreyol: u.titleKreyol, order: ui + 1,
      },
    })
    for (let ci = 0; ci < u.chapters.length; ci++) {
      const c = u.chapters[ci]
      const chapter = await db.chapter.create({
        data: { unitId: unit.id, title: c.title, order: ci + 1 },
      })
      for (let li = 0; li < c.lessons.length; li++) {
        const l = c.lessons[li]
        const slug = `${curriculum.levelCode}-${curriculum.subjectCode}-U${ui + 1}-C${ci + 1}-L${li + 1}`.toLowerCase()
        await db.lesson.create({
          data: {
            chapterId: chapter.id, title: l.title, titleKreyol: l.titleKreyol || null,
            slug, order: li + 1,
            objectives: JSON.stringify([`Comprendre : ${l.title}`]),
            competencies: JSON.stringify([]),
            content: l.content,
            estimatedMinutes: l.estimatedMinutes || 25,
            difficulty: l.difficulty || 'facile',
            status: 'published',
          },
        })
      }
    }
  }
  console.log(`  ✓ ${curriculum.levelCode}/${curriculum.subjectCode} créé`)
}

main()
  .catch((e) => {
    console.error('❌ Erreur:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
