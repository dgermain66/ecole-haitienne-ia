// =====================================================================
// SEED ÉTENDU — Curriculum haïtien complet
// FR, Kreyòl, Histoire, Géographie, Sciences pour 1AF et 9AF
// =====================================================================

import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

const CURRICULA = [
  // ============================================================
  // 1re AF — FRANÇAIS (10 leçons)
  // ============================================================
  {
    levelCode: '1AF', subjectCode: 'FR',
    units: [
      {
        title: "Unité 1 — L'alphabet et les sons",
        titleKreyol: "Inite 1 — Alfabè ak son",
        chapters: [{
          title: "Chapitre 1 — Les voyelles et consonnes",
          lessons: [
            {
              title: "Leçon 1 — Les voyelles (a, e, i, o, u, y)",
              titleKreyol: "Leçon 1 — Vwayèl yo (a, e, i, o, u, y)",
              content: `# Les voyelles

Les voyelles sont les lettres qui font résonner la voix : **a, e, i, o, u, y**.

## Les 6 voyelles
- **A** comme dans **A**ssiette
- **E** comme dans **É**cole  
- **I** comme dans **I**le (comme l'Île-à-Vaches en Haïti)
- **O** comme dans **O**iseau
- **U** comme dans **U**rne
- **Y** comme dans **Y**anvalou (musique haïtienne)

## Chanson
A, E, I, O, U, Y — les voyelles, c'est ainsi !

## À retenir
Les voyelles sont 6 : **A E I O U Y**`,
              examples: JSON.stringify(['A = Avocat', 'I = Ibo (pois)', 'O = Olivye']),
              difficulty: 'tres_facile', estimatedMinutes: 20,
            },
            {
              title: "Leçon 2 — Les consonnes",
              titleKreyol: "Leçon 2 — Konsòn yo",
              content: `# Les consonnes

Les consonnes sont les autres lettres de l'alphabet : **b, c, d, f, g, h, j, k, l, m, n, p, q, r, s, t, v, w, x, z**.

## Exemples
- **B** comme **B**anane
- **M** comme **M**ango
- **K** comme **K**apital (Port-au-Prince est la capitale)
- **P** comme **P**ain (le pain haïtien qu'on mange au petit-déjeuner)

## Activité
Trouve des objets dans ta maison qui commencent par chaque consonne.`,
              examples: JSON.stringify(['B = Banann', 'M = Mango', 'P = Pen']),
              difficulty: 'tres_facile', estimatedMinutes: 20,
            },
            {
              title: "Leçon 3 — Former des syllabes (ba, be, bi, bo, bu)",
              titleKreyol: "Leçon 3 — Fòme silab (ba, be, bi, bo, bu)",
              content: `# Les syllabes

Une syllabe, c'est une **consonne + une voyelle**.

## Exemples avec B
- B + A = **BA** (comme dans Ba-obab)
- B + E = **BE** 
- B + I = **BI** (comme dans Bi-bliothèque)
- B + O = **BO** (comme dans Bo-kal)
- B + U = **BU** (comme dans Bu-reau)

## Avec M
- MA, ME, MI, MO, MU

## Exercice
Lis ces syllabes : BA, BE, BI, BO, BU, MA, ME, MI, MO, MU`,
              examples: JSON.stringify(['BA-BE-BI-BO-BU', 'MA-ME-MI-MO-MU']),
              difficulty: 'tres_facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 2 — Lire des mots simples",
        titleKreyol: "Inite 2 — Li mo senp",
        chapters: [{
          title: "Chapitre 2 — Mots de 2-3 syllabes",
          lessons: [
            {
              title: "Leçon 4 — Mots avec BA, BE, BI",
              titleKreyol: "Leçon 4 — Mo ak BA, BE, BI",
              content: `# Lire des mots simples

Combinons des syllabes pour former des mots.

## Mots avec BA
- BA-BA (le baba qu'on porte bébé)
- BA-LA (comme dans Ba-laïne)
- BA-NA-NE (banane, fruit tropical d'Haïti)

## Mots avec MA
- MA-MA (maman)
- MA-LA (maladroit)
- MA-NGO (mango, le roi des fruits haïtiens)

## Activité
Découpe ces mots en syllabes : 
- BANANE → BA-NA-NE
- MANGUE → MAN-GUE`,
              examples: JSON.stringify(['BA-NA-NE', 'MA-MA', 'PAPA']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 5 — Mon prénom et mon nom",
              titleKreyol: "Leçon 5 — Non mwen",
              content: `# Mon identité

Je m'appelle [ton prénom] [ton nom].

## Écrire son prénom
Chaque lettre a un son. Pour écrire ton prénom, écris chaque lettre dans l'ordre.

## Exemples de prénoms haïtiens
- MA-RIE
- JE-AN
- KE-VIN
- RO-SE-MA-RIE
- WIL-SON

## Activité
1. Écris ton prénom en majuscules.
2. Compte combien de lettres il a.
3. Quelles voyelles sont dans ton prénom ?`,
              examples: JSON.stringify(['MARIE', 'JEAN', 'WILSON']),
              difficulty: 'facile', estimatedMinutes: 20,
            },
            {
              title: "Leçon 6 — Les articles (le, la, les)",
              titleKreyol: "Leçon 6 — Atik (le, la, les)",
              content: `# Les articles

Devant un nom, on met un **article**.

## Articles singuliers
- **LE** pour un nom masculin : **le** livre, **le** mango, **le** pain
- **LA** pour un nom féminin : **la** maison, **la** gourde, **la** banane

## Article pluriel
- **LES** pour plusieurs : **les** livres, **les** mangos, **les** enfants

## Règle
Pour mettre au pluriel, on ajoute souvent un **S** à la fin du mot :
- un mango → des mangos
- une banane → des bananes`,
              examples: JSON.stringify(['le pain', 'la maison', 'les enfants']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 3 — Phrases simples",
        titleKreyol: "Inite 3 — Frament senp",
        chapters: [{
          title: "Chapitre 3 — Construire une phrase",
          lessons: [
            {
              title: "Leçon 7 — La phrase minimale (Sujet + Verbe)",
              titleKreyol: "Leçon 7 — Frament minimal (Sijè + Vèb)",
              content: `# La phrase minimale

Une phrase a au moins un **sujet** (qui fait l'action) et un **verbe** (l'action).

## Exemples
- **Maman** cuisine. (Maman = sujet, cuisine = verbe)
- **Junior** lit. (Junior = sujet, lit = verbe)
- **Le chat** mange. (Le chat = sujet, mange = verbe)

## Phrases haïtiennes
- **Marie** mange du riz.
- **Papa** va au marché.
- **L'écolier** écrit sa leçon.

## À retenir
Une phrase commence par une **MAJUSCULE** et se termine par un **POINT**.`,
              examples: JSON.stringify(['Maman cuisine.', 'Junior lit.']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 8 — Phrases avec complément",
              titleKreyol: "Leçon 8 — Frament ak konplè",
              content: `# Le complément

On peut ajouter un **complément** pour préciser.

## Structure
Sujet + Verbe + Complément

## Exemples
- Maman **cuisine** **du riz**.
- Junior **lit** **un livre**.
- Papa **va** **au marché**.

## À retenir
Le complément répond à la question : **Quoi ?** ou **Où ?**

## Exercice
Complète ces phrases :
- Marie mange ___.
- Papa va ___.
- Je vois ___.`,
              examples: JSON.stringify(['Marie mange du riz.', 'Papa va au marché.']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 4 — Lecture et compréhension",
        titleKreyol: "Inite 4 — Lekti ak konpreyansyon",
        chapters: [{
          title: "Chapitre 4 — Petits textes",
          lessons: [
            {
              title: "Leçon 9 — Lire un petit texte",
              titleKreyol: "Leçon 9 — Li yon ti tèks",
              content: `# Lecture : La journée de Junior

Junior est un petit garçon haïtien. Il habite à Port-au-Prince.

Chaque matin, Junior se lève tôt. Il mange son pain, boit son café au lait. Puis il met son uniforme et part pour l'école.

À l'école, Junior apprend à lire, à écrire et à compter. Son professeur est gentil. Junior aime beaucoup l'école.

## Questions de compréhension
1. Comment s'appelle le garçon ?
2. Où habite-t-il ?
3. Que mange-t-il le matin ?
4. Où va-t-il ensuite ?
5. Aime-t-il l'école ?`,
              examples: JSON.stringify([]),
              difficulty: 'facile', estimatedMinutes: 30,
            },
            {
              title: "Leçon 10 — Révision et évaluation",
              titleKreyol: "Leçon 10 — Reyvizon ak evalyasyon",
              content: `# Révision générale du trimestre

## Ce que nous avons appris

1. ✅ Les voyelles (A, E, I, O, U, Y)
2. ✅ Les consonnes (B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Z)
3. ✅ Former des syllabes (BA, BE, BI...)
4. ✅ Lire des mots (BANANE, MANGO...)
5. ✅ Les articles (LE, LA, LES)
6. ✅ La phrase minimale (Sujet + Verbe)
7. ✅ Lire un petit texte

## Évaluation

**Lis ce texte et réponds :**
"Marie va à l'école. Elle porte son uniforme bleu. Son sac est plein de livres."

1. Qui va à l'école ?
2. Que porte-t-elle ?
3. De quelle couleur est son uniforme ?
4. Qu'y a-t-il dans son sac ?`,
              examples: JSON.stringify([]),
              difficulty: 'facile', estimatedMinutes: 30,
            },
          ],
        }],
      },
    ],
  },
  
  // ============================================================
  // 1re AF — KREYÒL AYISYEN (10 leçons)
  // ============================================================
  {
    levelCode: '1AF', subjectCode: 'KRE',
    units: [
      {
        title: "Inite 1 — Alfabè kreyòl",
        titleKreyol: "Inite 1 — Alfabè kreyòl la",
        chapters: [{
          title: "Chapit 1 — Lèt ak son kreyòl",
          lessons: [
            {
              title: "Leçon 1 — Alfabè kreyòl la (32 lèt)",
              titleKreyol: "Leçon 1 — Alfabè kreyòl la (32 lèt)",
              content: `# Alfabè kreyòl ayisyen

Kreyòl ayisyen gen **32 lèt** :
**a, b, ch, d, e, è, f, g, h, i, j, k, l, m, n, ng, o, ò, ou, on, p, r, s, t, ui, v, w, y, z, an, en**.

## Son ki pa nan franse
- **ch** (tankou "chè")
- **ng** (tankou "boulengè")
- **ou** (tankou "ou")
- **an** (tankou "banann")
- **on** (tankou "bonbon")

## Egzanp
- **ch** = chen, chè, chodyè
- **ou** = ou, nou, louvri
- **an** = banann, manman, ananas

## Enpòtan
Kreyòl se lang manman nou. Li fèt pou nou pale l byen.`,
              examples: JSON.stringify(['ch = chen', 'ou = nou', 'an = banann']),
              difficulty: 'tres_facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 2 — Mo ak yon sèl silab",
              titleKreyol: "Leçon 2 — Mo ak yon sèl silab",
              content: `# Mo ak yon sèl silab

Men kèk mo kout nan kreyòl :

## Mo ak lèt senp
- **ba** (bay)
- **ma** (manman)
- **da** (papa)
- **fi** (ti fi)
- **gason** (ti gason)

## Mo ki itilize chak jou
- **mwen** (mwen)
- **ou** (ou)
- **li** (li)
- **nou** (nou)
- **yo** (yo)

## Egzèsis
Li mo sa yo : ma, ba, fi, chen, kay, pen, diri.`,
              examples: JSON.stringify(['mwen', 'ou', 'li', 'nou', 'yo']),
              difficulty: 'tres_facile', estimatedMinutes: 20,
            },
            {
              title: "Leçon 3 — Non (Moun, bagay, bèt)",
              titleKreyol: "Leçon 3 — Non (Moun, bagay, bèt)",
              content: `# Non nan kreyòl

Yon **non** se yon mo ki bay non yon moun, yon bagay, yon bèt, oswa yon lye.

## Non moun
- manman, papa, tonton, matant
- Jan, Mari, Jak

## Non bagay
- kay, tab, chè, liv, pen

## Non bèt
- chen, chat, kabrit, bèf, poul, kochon

## Non lye (nan Ayiti)
- Pòtoprens, Kap Ayisyen, Jakmèl, Okay, Gonaïv

## Egzèsis
Ban twa non moun, twa non bagay, twa non bèt.`,
              examples: JSON.stringify(['manman, papa', 'kay, pen', 'chen, chat']),
              difficulty: 'tres_facile', estimatedMinutes: 20,
            },
          ],
        }],
      },
      {
        title: "Inite 2 — Vèb ak aksyon",
        titleKreyol: "Inite 2 — Vèb ak aksyon",
        chapters: [{
          title: "Chapit 2 — Aksyon chak jou",
          lessons: [
            {
              title: "Leçon 4 — Vèb kouran (mange, bwè, dòmi)",
              titleKreyol: "Leçon 4 — Vèb kouran (mange, bwè, dòmi)",
              content: `# Vèb kouran nan kreyòl

Yon **vèb** se yon mo ki montre yon aksyon.

## Vèb ki itilize chak jou
- **mange** — Mwen mange diri.
- **bwè** — Mwen bwè dlo.
- **dòmi** — Pitit la dòmi.
- **kouri** — Ti gason an kouri.
- **pale** — Manman pale ak mwen.
- **li** — Elèv la li liv la.
- **ekri** — Mwen ekri non mwen.

## Konjugaison (mwen, ou, li, nou, yo)
- **mwen** mange
- **ou** mange
- **li** manje
- **nou** manje
- **yo** manje`,
              examples: JSON.stringify(['mwen mange', 'ou pale', 'li dòmi']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 5 — Mo ki montre plas (isit, la a)",
              titleKreyol: "Leçon 5 — Mo ki montre plas (isit, la a)",
              content: `# Mo ki montre plas

Kèk mo ki ede nou montre kibò yon bagay ye :

## Advèb plas
- **isit** (ici)
- **la a** (là)
- **lwen** (loin)
- **anlè** (en haut)
- **anba** (en bas)

## Egzanp
- Mwen la a.
- Pen an isit.
- Mango a anlè pye bwa a.
- Chat la anba tab la.

## Keskès sa vle di?
- Isit → kote mwen ye kounye a
- Lwen → yon bagay ki pa pre
- Anlè → wo, anwo`,
              examples: JSON.stringify(['mwen isit', 'pen anlè', 'kay la a']),
              difficulty: 'facile', estimatedMinutes: 20,
            },
            {
              title: "Leçon 6 — Fraz senp (Sijè + Vèb)",
              titleKreyol: "Leçon 6 — Fraz senp (Sijè + Vèb)",
              content: `# Fraz senp nan kreyòl

Yon fraz gen yon **sijè** (ki fè aksyon an) ak yon **vèb** (aksyon an).

## Egzanp
- **Manman** kwit.
- **Papa** pati.
- **Elèv** li.
- **Ti fi a** dòmi.
- **Chen** abye.

## Fraz ak konplè
- Manman kwit **diri**.
- Papa ale **nan mache**.
- Elèv li **liv la**.

## Enpòtan
Fraz la kòmanse ak yon **lèt majiskil** epi li fini ak yon **pwen** (.).`,
              examples: JSON.stringify(['Manman kwit diri.', 'Papa ale nan mache.']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Inite 3 — Lekti ak kilti ayisyen",
        titleKreyol: "Inite 3 — Lekti ak kilti ayisyen",
        chapters: [{
          title: "Chapit 3 — Ti istwa ak tradisyon",
          lessons: [
            {
              title: "Leçon 7 — Ti istwa: Jou mache a",
              titleKreyol: "Leçon 7 — Ti istwa: Jou mache a",
              content: `# Ti istwa: Jou mache a

Yon dimanch maten, Mari deside ale nan mache ak manman l. Yo lev totòtmaten, mete rad pwòp, epi yo pati.

Sou wout la, yo wè anpil moun. Gen kèk k ap vann mango, lòt k ap vann pen frè. Mari kontan wè tout sa.

Nan mache a, manman Mari achte diri, pwa, lwil, ak yon ti bannann. Mari mande pou yon mango. Manman l achte de mango pou li.

Lè yo tounen lakay, yo tonbe dòmi. Jou mache a te bon.

## Kesyon
1. Kèl ki ale nan mache?
2. Ki jou yo te ale?
3. Sa yo achte?
4. Mari kontan? Poukisa?`,
              examples: JSON.stringify([]),
              difficulty: 'facile', estimatedMinutes: 30,
            },
            {
              title: "Leçon 8 — Kilti ayisyen: lakou, kaz, fanmi",
              titleKreyol: "Leçon 8 — Kilti ayisyen: lakou, kaz, fanmi",
              content: `# Kilti ayisyen

Nan Ayiti, gen anpil tradisyon ki enpòtan.

## Lakou
Yon **lakou** se kote anpil fanmi viv ansanm. Se yon kote ki reuni granparan, paran, pitit, ak piti pitit.

## Kaz
Anpil Ayisyen gen yon **kaz** (fanmiByExample) ki montre orijin yo. Egzanp: Kaz Jacques, Kaz Joseph.

## Fanmi
Nan fanmi ayisyen, gen:
- **manman** ak **papa**
- **granparan** (granpapa, granmanman)
- **frè** ak **sè**
- **tonton** ak **matant**
- **kouzen** ak **kouzin**

## Tradisyon
- Manje tradisyonèl: diri ak pwa, griyo, soup joumou
- Mizik: konpa, rabòday, mizik rasin
- Dans: yanvalou, ibo

## Enpòtan
Kilti nou se lajan nou. Nou dwe pwoteje l.`,
              examples: JSON.stringify(['lakou', 'kaz', 'manman, papa']),
              difficulty: 'facile', estimatedMinutes: 30,
            },
          ],
        }],
      },
      {
        title: "Inite 4 — Reyvizon",
        titleKreyol: "Inite 4 — Reyvizon",
        chapters: [{
          title: "Chapit 4 — Egzamen",
          lessons: [
            {
              title: "Leçon 9 — Konpreyansyon: istwa kout",
              titleKreyol: "Leçon 9 — Konpreyansyon: istwa kout",
              content: `# Lekti: Ti Jak ak mango a

Ti Jak se yon ti gason ki rete nan yon ti vil nan sid Ayiti. Li gen yon mango pye devan kay li.

Chak ane, lè mango fin mi, Ti Jak ramase yo. Li manje kèk, li bay vwazen l yo, epi li vann kèk nan mache a.

Yon jou, yon gwo van vann mango a. Ti Jak tris. Men, papa l di l: "Pa gen pwoblèm. Mango a ap pouse ankò."

Twwa mwa pita, ti mango fin grandi. Ti Jak trè kontan.

## Kesyon konpreyansyon
1. Kiyès Ti Jak?
2. Ki kote li rete?
3. Sa li gen devan kay li?
4. Sa pase yon jou?
5. Ki sa papa l di l?`,
              examples: JSON.stringify([]),
              difficulty: 'facile', estimatedMinutes: 30,
            },
            {
              title: "Leçon 10 — Reyvizon jeneral",
              titleKreyol: "Leçon 10 — Reyvizon jeneral",
              content: `# Reyvizon jeneral

Nou konn aprann anpil bagay nan trimestè sa a:

1. ✅ Alfabè kreyòl (32 lèt)
2. ✅ Mo ak yon sèl silab
3. ✅ Non (moun, bagay, bèt)
4. ✅ Vèb kouran (mange, bwè, dòmi)
5. ✅ Fraz senp (Sijè + Vèb)
6. ✅ Kilti ayisyen (lakou, kaz, fanmi)
7. ✅ Lekti ak konpreyansyon

## Egzamen kout
1. Ekri 5 lèt nan alfabè kreyòl.
2. Ban 3 non moun.
3. Ban 3 vèb.
4. Fè yon fraz ak: "manman" + "kwit".
5. Ki sa yon "lakou"?`,
              examples: JSON.stringify([]),
              difficulty: 'facile', estimatedMinutes: 30,
            },
          ],
        }],
      },
    ],
  },
  
  // ============================================================
  // 1re AF — HISTOIRE (10 leçons - Histoire d'Haïti niveau enfant)
  // ============================================================
  {
    levelCode: '1AF', subjectCode: 'HIST',
    units: [
      {
        title: "Unité 1 — Mon pays Haïti",
        titleKreyol: "Inite 1 — Peyi mwen Ayiti",
        chapters: [{
          title: "Chapitre 1 — Découvrir Haïti",
          lessons: [
            {
              title: "Leçon 1 — Haïti, mon pays",
              titleKreyol: "Leçon 1 — Ayiti, peyi mwen",
              content: `# Haïti, mon pays

Je m'appelle [ton nom]. Je suis haïtien(ne).

Haïti est mon pays. Il est situé dans la mer des Caraïbes, sur l'île qu'on appelle Hispaniola.

## Les couleurs du drapeau
Le drapeau haïtien a deux couleurs :
- **Bleu** en haut
- **Rouge** en bas

## La capitale
La capitale d'Haïti est **Port-au-Prince**.

## Les départements
Haïti a 10 départements. En voici quelques-uns :
- l'Ouest (Port-au-Prince)
- le Nord (Cap-Haïtien)
- le Sud (Les Cayes)
- l'Artibonite (Gonaïves)

## Activité
Dessine le drapeau d'Haïti et colorie-le.`,
              examples: JSON.stringify(['Bleu + Rouge', 'Capitale: Port-au-Prince']),
              difficulty: 'tres_facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 2 — Les premiers habitants : les Taïnos",
              titleKreyol: "Leçon 2 — Premye abitan: Tayino yo",
              content: `# Les Taïnos

Avant les Haïtiens d'aujourd'hui, il y avait des gens qui vivaient sur cette terre.

Ils s'appelaient les **Taïnos** (ou Amérindiens).

## Qui étaient les Taïnos ?
- Ils vivaient dans des **campements**
- Ils cultivaient le **manioc**, le **maïs**, la **patate douce**
- Ils pêchaient dans la mer
- Ils fabriquaient des **pirogues** (petits bateaux en bois)

## Leur vie
Les Taïnos vivaient en paix avec la nature. Ils respectaient la terre, la mer, le soleil.

## Un mot taïno qu'on utilise encore
**"Barbecue"** vient du mot taïno "barbacoa" qui signifiait une grille en bois pour faire griller la viande.

## À retenir
Les Taïnos étaient les premiers habitants de notre terre.`,
              examples: JSON.stringify(['Taïnos = premiers habitants', 'manioc, maïs']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 3 — L'arrivée des Blancs (1492)",
              titleKreyol: "Leçon 3 — Arive blan yo (1492)",
              content: `# Christophe Colomb arrive en 1492

En **1492**, un homme appelé **Christophe Colomb** est arrivé d'Europe sur un bateau.

Il croyait arriver en Inde, mais il était arrivé en Amérique.

## Quand il est arrivé
Colomb a vu les Taïnos. Ils étaient gentils. Ils lui ont donné des cadeaux : de l'or, des fruits, du manioc.

## Que s'est-il passé ?
Malheureusement, beaucoup de Taïnos sont morts à cause :
- des maladies apportées par les Blancs
- du travail forcé
- des mauvais traitements

## Une date à retenir
**1492** = Christophe Colomb arrive sur l'île.

## À retenir
Avant 1492, les Taïnos vivaient libres.
Après 1492, tout a changé.`,
              examples: JSON.stringify(['1492 = Colomb arrive']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 2 — La colonie et l'esclavage",
        titleKreyol: "Inite 2 — Koloni ak esklavaj",
        chapters: [{
          title: "Chapitre 2 — Saint-Domingue",
          lessons: [
            {
              title: "Leçon 4 — La colonie de Saint-Domingue",
              titleKreyol: "Leçon 4 — Koloni Sen-Domeng",
              content: `# Saint-Domingue

Après Colomb, les **Français** ont pris la partie ouest de l'île.

Ils ont appelé cette terre **Saint-Domingue**.

## Que faisaient les colons ?
Les Français ont créé de grandes **plantations** :
- de **canne à sucre**
- de **café**
- de **coton**
- de **indigo**

## Pourquoi ont-ils amené des Africains ?
Les Taïnos étaient presque tous morts. Les Français avaient besoin de travailleurs.

Ils ont donc amené des **Africains** capturés en Afrique et vendus comme **esclaves**.

## Une vie très dure
Les esclaves africains :
- travaillaient du lever au coucher du soleil
- étaient battus
- n'avaient aucun droit
- ne pouvaient pas quitter la plantation

## À retenir
Saint-Domingue = colonie française, avec des esclaves africains.`,
              examples: JSON.stringify(['Saint-Domingue', 'esclaves africains']),
              difficulty: 'moyen', estimatedMinutes: 30,
            },
            {
              title: "Leçon 5 — La vie des esclaves",
              titleKreyol: "Leçon 5 — Lavi esklav yo",
              content: `# La vie des esclaves

Les esclaves africains vivaient une vie très difficile.

## Leur quotidien
- **Travail** : du lundi au samedi, dans les champs
- **Nourriture** : peu de nourriture, souvent juste du pain et de l'eau
- **Habitation** : des cases petites et sales
- **Vêtements** : des habits en lambeaux

## Leurs rêves
Malgré tout, les esclaves ne perdaient pas espoir. Ils voulaient être **libres**.

## Comment résistaient-ils ?
- Ils **fuyaient** dans les montagnes (on les appelait les **Maroons**)
- Ils gardaient leurs **traditions africaines** : musique, danses, religion (Vodou)
- Ils se réunissaient en secret pour parler de liberté

## La religion Vodou
Le Vodou était important pour les esclaves. Il leur donnait du courage et les unissait. C'est pendant les cérémonies Vodou qu'ils ont organisé la révolte.

## À retenir
Les esclaves voulaient être libres. Ils ont résisté avec courage.`,
              examples: JSON.stringify(['Maroons = esclaves fugitifs', 'Vodou = religion']),
              difficulty: 'moyen', estimatedMinutes: 30,
            },
          ],
        }],
      },
      {
        title: "Unité 3 — La Révolution haïtienne",
        titleKreyol: "Inite 3 — Revolisyon ayisyen an",
        chapters: [{
          title: "Chapitre 3 — La route vers la liberté",
          lessons: [
            {
              title: "Leçon 6 — La cérémonie de Bois-Caïman (1791)",
              titleKreyol: "Leçon 6 — Seremoni Bwa Kayiman (1791)",
              content: `# La cérémonie de Bois-Caïman

En **août 1791**, dans la nuit, les esclaves se sont réunis en secret dans une forêt près du Morne-Rouge.

Cet endroit s'appelait **Bois-Caïman**.

## La cérémonie
- Un prêtre Vodou appelé **Boukman** a dirigé la cérémonie
- Une femme appelée **Cécile Fatiman** a prophétisé
- Ils ont juré de se battre pour la liberté ou de mourir

## Le serment
Boukman a dit :
« Le Dieu qui a créé la terre, qui a créé le soleil qui nous donne la lumière, qui fait que la mer agitée monte et s'élève, nous ordonne de tuer les Blancs. »

## Après la cérémonie
Les esclaves ont commencé à brûler les plantations et à se battre contre leurs maîtres.

## Date importante
**Août 1791** = Début de la révolte des esclaves à Bois-Caïman.

## À retenir
Bois-Caïman = le départ de la lutte pour la liberté.`,
              examples: JSON.stringify(['Août 1791', 'Boukman', 'Cécile Fatiman']),
              difficulty: 'moyen', estimatedMinutes: 30,
            },
            {
              title: "Leçon 7 — Toussaint Louverture, le chef",
              titleKreyol: "Leçon 7 — Tousen Louvèti, chèf la",
              content: `# Toussaint Louverture

Pendant la révolution, un homme est devenu le chef des esclaves rebelles.

Il s'appelait **Toussaint Louverture**.

## Qui était-il ?
- Il était né esclave vers **1743**
- Il savait lire et écrire (rare pour un esclave)
- Il était intelligent et stratégique

## Ce qu'il a fait
- Il a organisé l'armée des esclaves
- Il a combattu les Français, les Espagnols, les Anglais
- Il a créé une **constitution** en 1801
- Il a aboli l'esclavage dans tout le territoire

## Sa fin tragique
En **1802**, les Français l'ont trahi. Il a été capturé et envoyé en France, dans une prison froide.

Il est mort en **1803**, avant de voir l'indépendance.

## Son surnom
On l'appelait le **"Napoléon noir"**.

## À retenir
Toussaint Louverture a ouvert la voie à l'indépendance.`,
              examples: JSON.stringify(['Toussaint Louverture', '1743-1803']),
              difficulty: 'difficile', estimatedMinutes: 35,
            },
          ],
        }],
      },
      {
        title: "Unité 4 — L'indépendance",
        titleKreyol: "Inite 4 — Endepandans",
        chapters: [{
          title: "Chapitre 4 — 1804, l'indépendance",
          lessons: [
            {
              title: "Leçon 8 — Dessalines et la bataille de Vertières",
              titleKreyol: "Leçon 8 — Desalin ak batay Vètyè",
              content: `# Jean-Jacques Dessalines

Après Toussaint, un autre chef a pris la tête de la lutte : **Jean-Jacques Dessalines**.

## Qui était-il ?
- Né esclave vers **1758**
- Il était né à l'Habitation Cormier, près de Grande-Rivière-du-Nord
- Il était courageux et fort

## La bataille de Vertières (18 novembre 1803)
Le 18 novembre 1803, à **Vertières** (près du Cap-Haïtien), l'armée de Dessalines a battu l'armée française.

C'était la **dernière grande bataille**.

## Le résultat
Les Français ont quitté l'île. Les esclaves étaient vainqueurs.

## Date à retenir
- **18 novembre 1803** = Bataille de Vertières
- C'est devenu la **Journée des Forces Armées** en Haïti`,
              examples: JSON.stringify(['18 novembre 1803', 'Vertières', 'Dessalines']),
              difficulty: 'difficile', estimatedMinutes: 35,
            },
            {
              title: "Leçon 9 — L'indépendance du 1er janvier 1804",
              titleKreyol: "Leçon 9 — Endepandans 1e janvye 1804",
              content: `# L'indépendance d'Haïti

Le **1er janvier 1804**, Dessalines a déclaré l'indépendance à Gonaïves.

## La déclaration
Dessalines a dit :
« Je déclare devant vous, frères, vivants, morts, je déclare que nous sommes libres. »

## Le nouveau nom
La colonie de **Saint-Domingue** a pris le nom d'**Haïti**.

Ce nom vient des Taïnos : "Ayiti" signifiait "terre des hautes montagnes".

## Pourquoi c'est important ?
Haïti est devenue :
- La **première république noire** du monde
- Le **premier pays** à abolir définitivement l'esclavage
- Une inspiration pour tous les peuples opprimés

## Aujourd'hui
Chaque **1er janvier**, les Haïtiens célèbrent l'indépendance en mangeant la **soupe joumou** (soupe de giraumont), qui était interdite aux esclaves.

## Dates à retenir
- **1er janvier 1804** = Indépendance d'Haïti
- **1804** = Naissance de la République d'Haïti`,
              examples: JSON.stringify(['1er janvier 1804', 'Gonaïves', 'Soupe joumou']),
              difficulty: 'difficile', estimatedMinutes: 35,
            },
            {
              title: "Leçon 10 — Révision et héritage",
              titleKreyol: "Leçon 10 — Reyvizon ak eritaj",
              content: `# Révision : Histoire d'Haïti

Récapitulons ce que nous avons appris :

## Les grandes dates
- **1492** : Christophe Colomb arrive
- **1791** : Cérémonie de Bois-Caïman
- **1802** : Toussaint capturé
- **18 novembre 1803** : Bataille de Vertières
- **1er janvier 1804** : Indépendance d'Haïti

## Les personnages importants
- **Boukman** : chef de la cérémonie de Bois-Caïman
- **Toussaint Louverture** : le "Napoléon noir"
- **Jean-Jacques Dessalines** : le fondateur de l'indépendance

## Symboles d'Haïti
- **Drapeau** : bleu et rouge
- **Capitale** : Port-au-Prince
- **Devise** : "L'Union fait la force"
- **Hymne national** : "La Dessalinienne"

## Pourquoi c'est important ?
L'histoire d'Haïti nous apprend :
1. La liberté se gagne par la lutte
2. L'unité est plus forte que la division
3. Personne ne doit être esclave
4. Notre pays a une histoire héroïque

## Évaluation
1. Qui était le premier habitant d'Haïti ?
2. Quand Haïti est-elle devenue indépendante ?
3. Qui a déclaré l'indépendance ?
4. Quelle est la capitale d'Haïti ?
5. Cite un héros de l'indépendance.`,
              examples: JSON.stringify([]),
              difficulty: 'moyen', estimatedMinutes: 35,
            },
          ],
        }],
      },
    ],
  },
  
  // ============================================================
  // 1re AF — GÉOGRAPHIE (10 leçons)
  // ============================================================
  {
    levelCode: '1AF', subjectCode: 'GEO',
    units: [
      {
        title: "Unité 1 — Mon environnement",
        titleKreyol: "Inite 1 — Anviwònman mwen",
        chapters: [{
          title: "Chapitre 1 — Mon quartier, ma commune",
          lessons: [
            {
              title: "Leçon 1 — Ma maison et mon quartier",
              titleKreyol: "Leçon 1 — Kay mwen ak katye mwen",
              content: `# Ma maison et mon quartier

J'habite dans une maison. Ma maison est dans un quartier.

## Ma maison
- Elle a des **murs** (en béton, en bois, en terre)
- Elle a un **toit** (en tôle, en tuile, en paille)
- Elle a des **fenêtres** et des **portes**

## Mon quartier
- Il y a d'autres maisons
- Il y a des **rues** (en terre, en pavé, en asphalte)
- Il y a des **arbres**
- Il y a parfois des **magasins**, une **école**, une **église**

## Activité
1. Décris ta maison en 3 phrases.
2. Qu'est-ce qu'il y a dans ton quartier ?`,
              examples: JSON.stringify(['mur, toit, fenêtre', 'rue, arbre, magasin']),
              difficulty: 'tres_facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 2 — Ma commune",
              titleKreyol: "Leçon 2 — Komin mwen",
              content: `# Ma commune

Une **commune**, c'est un territoire avec plusieurs quartiers et un centre.

## Le centre de la commune
On y trouve :
- la **mairie** (où travaille le maire)
- le **marché** (où on vend à manger, des habits)
- une **église**
- une **école**
- un **terrain de football**

## Exemples de communes d'Haïti
- Pétion-Ville (dans l'Ouest)
- Cap-Haïtien (dans le Nord)
- Jacmel (dans le Sud-Est)
- Les Cayes (dans le Sud)
- Gonaïves (dans l'Artibonite)

## Activité
Quelle est ta commune ? Que trouve-t-on dans le centre de ta commune ?`,
              examples: JSON.stringify(['Pétion-Ville', 'Cap-Haïtien', 'Jacmel']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 3 — Les départements d'Haïti",
              titleKreyol: "Leçon 3 — Depatman Ayiti",
              content: `# Les 10 départements d'Haïti

Haïti est divisé en **10 départements** :

1. **l'Artibonite** (capitale : Gonaïves) — le plus grand
2. **le Centre** (Hinche)
3. **la Grand'Anse** (Jérémie)
4. **les Nippes** (Miragoâne)
5. **le Nord** (Cap-Haïtien)
6. **le Nord-Est** (Fort-Liberté)
7. **le Nord-Ouest** (Port-de-Paix)
8. **l'Ouest** (Port-au-Prince) — le plus peuplé
9. **le Sud** (Les Cayes)
10. **le Sud-Est** (Jacmel)

## Où habites-tu ?
Demande à tes parents dans quel département tu habites.

## À retenir
Haïti = 10 départements.
L'Ouest est le département de la capitale.`,
              examples: JSON.stringify(['10 départements', 'Ouest: Port-au-Prince']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 2 — Le relief et les eaux",
        titleKreyol: "Inite 2 — Relyè ak dlo",
        chapters: [{
          title: "Chapitre 2 — Montagnes, rivières, mers",
          lessons: [
            {
              title: "Leçon 4 — Les montagnes d'Haïti",
              titleKreyol: "Leçon 4 — Mòn Ayiti",
              content: `# Les montagnes d'Haïti

Haïti est un pays de **montagnes**. On dit même : "Haïti, pays de montagnes."

## Les principales montagnes
- **Pic la Selle** (2 680 m) — le plus haut sommet d'Haïti
- **Pic Macaya** (2 347 m) — dans le Sud
- **Morne Cabaio** (1 600 m)
- **Massif de la Hotte** — dans le Sud
- **Massif du Nord** — dans le Nord

## Pourquoi les montagnes sont-elles importantes ?
- Elles retiennent l'eau des pluies
- Elles abritent des forêts
- Elles protègent les sols de l'érosion

## Problème
Malheureusement, beaucoup d'arbres des montagnes ont été coupés. C'est ce qu'on appelle la **déforestation**.

## À retenir
Haïti est un pays de montagnes. Le Pic la Selle est le plus haut sommet.`,
              examples: JSON.stringify(['Pic la Selle 2680m', 'Pic Macaya 2347m']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 5 — Les rivières et lacs",
              titleKreyol: "Leçon 5 — Rivyè ak lak",
              content: `# Les rivières et lacs d'Haïti

## Les rivières
- **Rivière de l'Artibonite** — la plus longue d'Haïti (240 km)
- **Rivière Grise** — passe près de Port-au-Prince
- **Rivière Massacre** — au nord (frontière avec la République Dominicaine)
- **Rivière Trois-Rivières** — dans le Nord-Ouest

## Les lacs
- **Lac de Péligre** — un lac artificiel (barrage hydroélectrique)
- **Lac Saumâtre** (ou Étang Saumâtre) — près de la frontière
- **Lac de Miragoâne**

## Pourquoi l'eau est-elle importante ?
- On boit de l'eau
- On arrose les plantes
- On lave nos habits
- Les poissons vivent dans l'eau

## À retenir
L'Artibonite est la plus longue rivière. Le Péligre est le plus grand lac artificiel.`,
              examples: JSON.stringify(['Artibonite 240km', 'Péligre = barrage']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 6 — La mer autour d'Haïti",
              titleKreyol: "Leçon 6 — La lanmètoutotou Ayiti",
              content: `# La mer autour d'Haïti

Haïti est une **île**. Elle est donc entourée par la mer.

## Les mers autour d'Haïti
- Au **nord** : l'**Océan Atlantique**
- Au **sud** : la **Mer des Caraïbes**

## Les îles autour d'Haïti
- **La Tortue** (Île de la Tortue) — au nord, célèbre dans l'histoire des pirates
- **Île-à-Vaches** — au sud, près des Cayes
- **Les Cayemites** — dans la Grand'Anse
- **Gonave** (Île de la Gonâve) — dans le golfe de la Gonâve

## Pourquoi la mer est-elle importante ?
- On y pêche des **poissons** (vivaneau, mérou, lambi)
- On transporte des marchandises en bateau
- Les touristes viennent voir les plages

## À retenir
Haïti est une île, entourée par l'Atlantique (nord) et la mer des Caraïbes (sud).`,
              examples: JSON.stringify(['Atlantique au nord', 'Caraïbes au sud', 'Tortue, Gonâve']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 3 — Le climat",
        titleKreyol: "Inite 3 — Klima",
        chapters: [{
          title: "Chapitre 3 — Le climat tropical",
          lessons: [
            {
              title: "Leçon 7 — Le climat d'Haïti",
              titleKreyol: "Leçon 7 — Klima Ayiti",
              content: `# Le climat d'Haïti

Haïti a un climat **tropical**. Cela veut dire qu'il fait chaud toute l'année.

## Les températures
- En moyenne : **25 à 30°C**
- Au bord de la mer : plus chaud
- En montagne : plus frais

## Les deux saisons
Haïti a deux saisons principales :

### Saison des pluies (avril à novembre)
- Il pleut beaucoup
- Les plantes poussent bien
- Parfois des ouragans (surtout août-septembre)

### Saison sèche (décembre à mars)
- Il pleut peu
- La terre devient sèche
- Les récoltes peuvent souffrir

## Les ouragans
Un ouragan est une grande tempête avec beaucoup de vent et de pluie.

## Dates importantes
- Saison des pluies : avril à novembre
- Saison sèche : décembre à mars
- Saison des ouragans : juin à novembre`,
              examples: JSON.stringify(['Climat tropical', 'Saison des pluies: avr-nov']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 8 — L'agriculture haïtienne",
              titleKreyol: "Leçon 8 — Agrikilti ayisyen",
              content: `# L'agriculture en Haïti

Beaucoup d'Haïtiens sont des **agriculteurs**. Ils cultivent la terre.

## Les cultures principales
- **Riz** (dans l'Artibonite — la vallée de l'Artibonite)
- **Mais**
- **Manioc**
- **Bananes et bananes plantains**
- **Ignames et patates**
- **Haricots** (pwa)
- **Café** (dans les montagnes)
- **Cacao**
- **Canne à sucre**

## Les fruits
- **Mangues** (variétés : francine, corossol, bite)
- **Avocats**
- **Papayes**
- **Goyaves**
- **Corossols**
- **Agrumes (oranges, citrons)**

## Problème
L'agriculture souffre de :
- la **déforestation** (moins de pluie)
- l'**érosion** (la terre part avec la pluie)
- du manque d'eau dans certaines régions

## À retenir
L'agriculture est importante pour l'économie d'Haïti.`,
              examples: JSON.stringify(['Riz, Mais, Manioc', 'Mangues, Avocats']),
              difficulty: 'facile', estimatedMinutes: 30,
            },
          ],
        }],
      },
      {
        title: "Unité 4 — Révision",
        titleKreyol: "Inite 4 — Reyvizon",
        chapters: [{
          title: "Chapitre 4 — Ma patrie",
          lessons: [
            {
              title: "Leçon 9 — Les villes principales",
              titleKreyol: "Leçon 9 — Vil prensipal yo",
              content: `# Les villes principales d'Haïti

## Port-au-Prince (capitale)
- Située dans l'Ouest
- La plus grande ville
- Capitale politique et économique

## Cap-Haïtien (au nord)
- 2e ville la plus importante
- Surnommée "La Perle des Antilles"
- Historique : cite du Palais Sans Souci

## Les Cayes (au sud)
- 3e ville
- Important port de pêche

## Gonaïves (Artibonite)
- Surnommée "Ville de l'Indépendance"
- C'est ici qu'a été déclarée l'indépendance en 1804

## Jacmel (Sud-Est)
- Ville côtière
- Célèbre pour son carnaval et son artisanat

## Jérémie (Grand'Anse)
- Surnommée "La Cité des Poètes"

## Activité
Trouve sur une carte d'Haïti : Port-au-Prince, Cap-Haïtien, Les Cayes, Gonaïves.`,
              examples: JSON.stringify(['Port-au-Prince', 'Cap-Haïtien', 'Gonaïves']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 10 — Révision générale",
              titleKreyol: "Leçon 10 — Reyvizon jeneral",
              content: `# Révision : Géographie d'Haïti

## Ce que nous avons appris
1. ✅ Les quartiers et communes
2. ✅ Les 10 départements d'Haïti
3. ✅ Les montagnes (Pic la Selle)
4. ✅ Les rivières (Artibonite)
5. ✅ Les lacs (Péligre)
6. ✅ La mer et les îles (Tortue, Gonâve)
7. ✅ Le climat tropical
8. ✅ L'agriculture

## Évaluation

1. Combien de départements compte Haïti ?
2. Quelle est la capitale d'Haïti ?
3. Cite la plus longue rivière d'Haïti.
4. Cite une île autour d'Haïti.
5. Cite 3 fruits cultivés en Haïti.
6. Quelles sont les 2 saisons en Haïti ?

## Carte mentale
Dessine une carte d'Haïti et place :
- Port-au-Prince (Ouest)
- Cap-Haïtien (Nord)
- Les Cayes (Sud)
- Gonaïves (Artibonite)
- Jacmel (Sud-Est)`,
              examples: JSON.stringify([]),
              difficulty: 'facile', estimatedMinutes: 30,
            },
          ],
        }],
      },
    ],
  },
  
  // ============================================================
  // 1re AF — SCIENCES (10 leçons)
  // ============================================================
  {
    levelCode: '1AF', subjectCode: 'SCI',
    units: [
      {
        title: "Unité 1 — Le corps humain",
        titleKreyol: "Inite 1 — Kò moun",
        chapters: [{
          title: "Chapitre 1 — Mon corps",
          lessons: [
            {
              title: "Leçon 1 — Les parties du corps",
              titleKreyol: "Leçon 1 — Pati kò a",
              content: `# Les parties du corps

Mon corps a plusieurs parties :

## La tête
- les **yeux** (pour voir)
- le **nez** (pour sentir)
- la **bouche** (pour manger, parler)
- les **oreilles** (pour entendre)
- les **cheveux**

## Le tronc
- le **cou**
- la **poitrine**
- le **ventre**
- le **dos**

## Les membres
- les **bras** (2)
- les **mains** (2)
- les **jambes** (2)
- les **pieds** (2)

## Activité
Montre chaque partie de ton corps en la nommant.`,
              examples: JSON.stringify(['yeux, nez, bouche', 'bras, mains, jambes']),
              difficulty: 'tres_facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 2 — Les 5 sens",
              titleKreyol: "Leçon 2 — 5 sans yo",
              content: `# Les 5 sens

Notre corps a 5 sens pour comprendre le monde.

## 1. La vue (les yeux)
On voit les couleurs, les formes, les gens.
- Le ciel est bleu.
- Le mango est jaune quand il est mûr.

## 2. L'odorat (le nez)
On sent les odeurs.
- Le café sent bon.
- La fleur d'hibiscus (rose kayenn) sent bon.

## 3. Le goût (la langue)
On goûte les aliments.
- Le sucre est sucré.
- Le citron est acide.
- Le sel est salé.

## 4. L'ouïe (les oreilles)
On entend les sons.
- La musique.
- La voix de maman.
- Le chant des oiseaux.

## 5. Le toucher (la peau)
On touche les objets.
- L'eau est froide ou chaude.
- Le chat est doux.
- La table est dure.

## À retenir
Mes 5 sens : vue, odorat, goût, ouïe, toucher.`,
              examples: JSON.stringify(['Vue', 'Odorat', 'Goût', 'Ouïe', 'Toucher']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 3 — L'hygiène du corps",
              titleKreyol: "Leçon 3 — Lwayen kò a",
              content: `# L'hygiène du corps

Pour être en bonne santé, je dois être **propre**.

## Chaque jour
- Je me **lave** avec de l'eau et du savon
- Je me **brosse les dents** (matin et soir)
- Je **peigne** mes cheveux
- Je mets des **vêtements propres**

## Le lavage des mains
Très important ! Lave-toi les mains :
- Avant de manger
- Après être allé aux toilettes
- Après avoir joué dehors
- Après avoir touché un animal

## Comment laver les mains ?
1. Mouille tes mains avec de l'eau
2. Mets du savon
3. Frotte pendant 20 secondes
4. Rince avec de l'eau propre
5. Sèche avec un linge propre

## À retenir
La propreté protège contre les maladies.`,
              examples: JSON.stringify(['Laver les mains', 'Brosser les dents']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 2 — Les êtres vivants",
        titleKreyol: "Inite 2 — Etid vi",
        chapters: [{
          title: "Chapitre 2 — Animaux et plantes",
          lessons: [
            {
              title: "Leçon 4 — Les animaux d'Haïti",
              titleKreyol: "Leçon 4 — Bèt Ayiti",
              content: `# Les animaux d'Haïti

Il y a des animaux partout en Haïti.

## Les animaux de la ferme
- **poules** et **coqs** (pour les œufs et la viande)
- **cabrits** (chèvres)
- **bœufs** (pour labourer)
- **pourceaux** (cochons)
- **ânes** (pour transporter)

## Les animaux sauvages
- **perroquets** (jako)
- **colibris** (ti zwazo)
- **iguanes** (lézard)
- **crocodiles** (dans le lac Saumâtre)

## Les animaux marins
- **poissons** (vivaneau, mérou)
- **crabes** (krapo)
- **lambi** (coquillage)
- **dauphins**

## Les insectes
- **abeilles** (pour le miel)
- **papillons**
- **moustiques** (à éviter, ils transmettent la malaria)

## Activité
Cite 3 animaux que tu vois dans ton quartier.`,
              examples: JSON.stringify(['poules, cabrits, bœufs', 'perroquets, colibris']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 5 — Les plantes d'Haïti",
              titleKreyol: "Leçon 5 — Plant Ayiti",
              content: `# Les plantes d'Haïti

Les plantes sont importantes pour la vie.

## Les arbres fruitiers
- **manguier** (pye mango) — le roi des fruits !
- **avocatier** (pye zaboka)
- **papayer** (pye papay)
- **bananier** (pye bannann)
- **citronnier** (pye sitwon)
- **corossolier**

## Les arbres à bois
- **caoba** (acajou) — bois précieux
- **chêne** (chen)
- **cèdre**
- **palmier** (pye palmye)

## Les fleurs
- **hibiscus** (rose kayenn) — fleur nationale
- **bougainvillier** — fleurs colorées
- **frangipanier** (pye flè jonn)

## Les cultures
- **riz** (diri)
- **maïs** (mayi)
- **haricots** (pwa)
- **manioc** (manyok)

## Pourquoi les plantes sont-elles importantes ?
- Elles nous donnent à manger
- Elles nous donnent de l'ombre
- Elles nous donnent de l'oxygène
- Elles retiennent la terre

## À retenir
Les plantes sont nos amies. Protégeons-les !`,
              examples: JSON.stringify(['manguier', 'hibiscus', 'riz, maïs']),
              difficulty: 'facile', estimatedMinutes: 30,
            },
            {
              title: "Leçon 6 — Le cycle de l'eau",
              titleKreyol: "Leçon 6 — Sik dlo a",
              content: `# Le cycle de l'eau

L'eau voyage tout le temps.

## Les 4 étapes

### 1. L'évaporation
Le soleil chauffe l'eau de la mer, des rivières, des lacs.
L'eau se transforme en **vapeur** et monte dans le ciel.

### 2. La condensation
En hauteur, il fait plus froid. La vapeur se transforme en **nuages**.

### 3. La précipitation
Quand les nuages sont pleins, l'eau retombe : **pluie**, **neige**, **grêle**.

### 4. Le ruissellement
L'eau de pluie coule sur la terre, retourne dans les rivières, puis dans la mer.

## Et le cycle recommence !

## À retenir
L'eau ne disparaît jamais. Elle voyage en cycle.`,
              examples: JSON.stringify(['évaporation', 'condensation', 'précipitation', 'ruissellement']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 3 — L'environnement",
        titleKreyol: "Inite 3 — Anviwònman",
        chapters: [{
          title: "Chapitre 3 — Protéger notre terre",
          lessons: [
            {
              title: "Leçon 7 — La pollution",
              titleKreyol: "Leçon 7 — Polisyon",
              content: `# La pollution

La pollution, c'est quand on **salit** l'environnement.

## Les types de pollution
- **Air** : fumée des voitures, des usines, des décharges
- **Eau** : déchets jetés dans les rivières et la mer
- **Terre** : sacs plastiques, bouteilles, déchets
- **Son** : bruit trop fort (tap-tap, musique)

## Que se passe-t-il ?
- Les poissons meurent
- Les arbres souffrent
- Les gens tombent malades
- Le climat change

## Comment lutter contre la pollution ?
- **Ne jette pas** de déchets dans la rue
- **Mets les déchets** dans une poubelle
- **Trie** les déchets (plastique, papier, verre)
- **Recycle** : utilise moins de plastique
- **Plante** des arbres
- **Marche** ou prends le tap-tap au lieu de la voiture

## À retenir
Chacun peut aider à garder notre pays propre.`,
              examples: JSON.stringify(['Air, eau, terre, son', 'Recyclage, propreté']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 8 — Protégeons les arbres",
              titleKreyol: "Leçon 8 — Pwoteje pye bwa yo",
              content: `# Protégeons les arbres

Les arbres sont très importants pour notre pays.

## Pourquoi les arbres sont-ils utiles ?
- Ils donnent de **l'ombre**
- Ils donnent des **fruits**
- Ils retiennent la **terre** (contre l'érosion)
- Ils attirent la **pluie**
- Ils donnent de l'**oxygène** (l'air qu'on respire)
- Ils abritent les **oiseaux**

## Le problème de la déforestation
En Haïti, on a coupé trop d'arbres. Pourquoi ?
- Pour faire du **charbon de bois** (pour cuisiner)
- Pour construire des **maisons**
- Pour cultiver la terre

## Conséquences
- L'**érosion** (la terre part avec la pluie)
- Moins de **pluie**
- Les **inondations** (quand il pleut beaucoup)
- Les **sécheresses**

## Que faire ?
- Plante des arbres
- Utilise moins de charbon
- Protège les forêts qui restent

## À retenir
Un arbre planté aujourd'hui donnera des fruits demain.`,
              examples: JSON.stringify(['Arbres = ombre, fruits, oxygène', 'Déforestation = érosion']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
          ],
        }],
      },
      {
        title: "Unité 4 — Révision",
        titleKreyol: "Inite 4 — Reyvizon",
        chapters: [{
          title: "Chapitre 4 — Mon environnement",
          lessons: [
            {
              title: "Leçon 9 — L'alimentation équilibrée",
              titleKreyol: "Leçon 9 — Bon nitrisyon",
              content: `# Bien manger pour grandir

Pour être en bonne santé et grandir, je dois bien manger.

## Les groupes d'aliments

### 1. Les aliments énergétiques (qui donnent de la force)
- **riz**, **maïs**, **manioc**, **pain**, **banane**
- Ils donnent de l'énergie pour courir, jouer, étudier

### 2. Les aliments bâtisseurs (qui font grandir)
- **haricots**, **pois**, **viande**, **poisson**, **œufs**, **lait**
- Ils construisent les muscles

### 3. Les aliments protecteurs (qui protègent)
- **légumes** (carottes, tomates, choux)
- **fruits** (mangues, papayes, goyaves, oranges)
- Ils protègent contre les maladies

## Le repas équilibré
Un bon repas a des aliments des 3 groupes.

## À éviter
- Trop de **sucreries**
- Trop de **sel**
- Les boissons sucrées

## Boire de l'eau
Bois de l'eau **propre** chaque jour.

## À retenir
Bien manger = avoir les 3 groupes d'aliments + de l'eau propre.`,
              examples: JSON.stringify(['Energétiques', 'Bâtisseurs', 'Protecteurs']),
              difficulty: 'facile', estimatedMinutes: 25,
            },
            {
              title: "Leçon 10 — Révision sciences",
              titleKreyol: "Leçon 10 — Reyvizon syans",
              content: `# Révision Sciences

## Ce que nous avons appris

1. ✅ Les parties du corps
2. ✅ Les 5 sens
3. ✅ L'hygiène (lavage des mains, dents)
4. ✅ Les animaux d'Haïti
5. ✅ Les plantes d'Haïti
6. ✅ Le cycle de l'eau
7. ✅ La pollution et comment la réduire
8. ✅ La déforestation
9. ✅ L'alimentation équilibrée

## Évaluation
1. Cite 2 sens et l'organe correspondant.
2. Pourquoi doit-on se laver les mains ?
3. Cite 3 animaux d'Haïti.
4. Cite 3 arbres fruitiers d'Haïti.
5. Quelles sont les 4 étapes du cycle de l'eau ?
6. Cite 3 façons de réduire la pollution.
7. Cite les 3 groupes d'aliments.

## Activité finale
Dessine un arbre et écris pourquoi il est important.`,
              examples: JSON.stringify([]),
              difficulty: 'facile', estimatedMinutes: 30,
            },
          ],
        }],
      },
    ],
  },
]

// =====================================================================
// MAIN
// =====================================================================
async function main() {
  console.log('🌱 Seed étendu — Curriculum haïtien complet...\n')

  const source = await db.questionSource.findUnique({ where: { id: 'src-pedagogique-1' } })
  if (!source) {
    console.error('Source introuvable. Lancez d\'abord scripts/seed.ts')
    return
  }

  for (const cur of CURRICULA) {
    const level = await db.level.findUnique({ where: { code: cur.levelCode } })
    const subject = await db.subject.findUnique({ where: { code: cur.subjectCode } })
    if (!level || !subject) {
      console.log(`⚠️ Niveau ou matière introuvable: ${cur.levelCode}/${cur.subjectCode}`)
      continue
    }

    let curriculum = await db.curriculum.findFirst({
      where: { levelId: level.id, subjectId: subject.id, version: 'v1' },
    })
    if (!curriculum) {
      curriculum = await db.curriculum.create({
        data: {
          levelId: level.id,
          subjectId: subject.id,
          version: 'v1',
          isOfficial: false,
          status: 'published',
        },
      })
    }

    const existingUnits = await db.unit.count({ where: { curriculumId: curriculum.id } })
    if (existingUnits > 0) {
      console.log(`  ⏭ ${cur.levelCode}/${cur.subjectCode} déjà peuplé`)
      continue
    }

    for (let ui = 0; ui < cur.units.length; ui++) {
      const u = cur.units[ui]
      const unit = await db.unit.create({
        data: {
          curriculumId: curriculum.id,
          title: u.title,
          titleKreyol: u.titleKreyol,
          order: ui + 1,
        },
      })
      for (let ci = 0; ci < u.chapters.length; ci++) {
        const c = u.chapters[ci]
        const chapter = await db.chapter.create({
          data: { unitId: unit.id, title: c.title, order: ci + 1 },
        })
        for (let li = 0; li < c.lessons.length; li++) {
          const l = c.lessons[li]
          const slug = `${cur.levelCode}-${cur.subjectCode}-U${ui + 1}-C${ci + 1}-L${li + 1}`.toLowerCase()
          await db.lesson.create({
            data: {
              chapterId: chapter.id,
              title: l.title,
              titleKreyol: l.titleKreyol || null,
              slug,
              order: li + 1,
              objectives: JSON.stringify([`Comprendre: ${l.title}`]),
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
    console.log(`  ✓ ${cur.levelCode}/${cur.subjectCode} créé`)
  }

  console.log('\n✅ Seed étendu terminé!')
}

main().catch(console.error).finally(() => db.$disconnect())
