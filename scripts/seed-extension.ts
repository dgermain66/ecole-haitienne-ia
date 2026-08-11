// =====================================================================
// SEED EXTENSION — Vrais programmes haïtiens (Histoire, Géo, Kreyòl, FR, Philo)
// =====================================================================
// Exécuter: bun run /home/z/my-project/scripts/seed-extension.ts
// =====================================================================

import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

// =====================================================================
// CURRICULUM — 1re AF Kreyòl (10 leçons)
// =====================================================================
const CURRICULUM_1AF_KRE = {
  levelCode: '1AF',
  subjectCode: 'KRE',
  units: [
    {
      title: 'Inite 1 — Alfwa kreyòl',
      titleKreyol: 'Inite 1 — Alfwa kreyòl',
      chapters: [
        {
          title: 'Chapit 1 — Lèt ak son',
          lessons: [
            {
              title: 'Leçon 1 — Lèt vwayèl yo (a, e, è, i, o, ò, u, ou)',
              titleKreyol: 'Leçon 1 — Lèt vwayèl yo',
              content: `# Lèt vwayèl yo

Nou gen 8 lèt vwayèl nan lang kreyòl ayisyen :

| Lèt | Son | Egzanp |
|-----|-----|--------|
| a   | a  | kay, lakou, manman |
| e   | é  | leson, bèl, te |
| è   | è  | pè, fè, lè |
| i   | i  | pitit, simityè, li |
| o   | o  | bon, solo, moun |
| ò   | ò  | pò, fò, sòt |
| u   | ou | moun,ou, buro |
| ou  | ou | woulo, jou, nou |

## Aktivite
Li lèt yo di yo byen fò.
Ekri 5 mo ki kòmanse ak "a".

## Egzanp nan lavi chak jou
- a → abriko, abitan
- e → bèl, leson
- o → bon, bonjou!`,
              difficulty: 'tres_facile',
              estimatedMinutes: 20,
            },
            {
              title: 'Leçon 2 — Lèt konsòn yo',
              titleKreyol: 'Leçon 2 — Lèt konsòn yo',
              content: `# Lèt konsòn yo

Nou gen lèt konsòn tankou : b, k, d, f, g, m, n, p, s, t, v...

## Egzanp
- b → bonjou, bèl, batay
- k → kay, kreyòl, kite
- m → manman, moun, manje
- p → papa, pitit, pale
- t → tab, ti, tout

## Aktivite
Trouvè 3 mo ki kòmanse ak "k".`,
              difficulty: 'tres_facile',
              estimatedMinutes: 20,
            },
            {
              title: 'Leçon 3 — Mo senp (2-3 lèt)',
              titleKreyol: 'Leçon 3 — Mo senp',
              content: `# Mo senp

Nou ap aprann mo ki kout :

- **mo** (2 lèt) : pa, ma, se, te, li, mwen
- **mo** (3 lèt) : kay, man, bon, tout, pitit

## Egzanp
- mwen → mwen renmen kay la
- pitit → pitit la domi
- bonjou → bonjou zanmi!

## Aktivite
Li mo yo epi ekri yo sou papye.`,
              difficulty: 'tres_facile',
              estimatedMinutes: 25,
            },
          ],
        },
      ],
    },
    {
      title: 'Inite 2 — Konpreyansyon',
      titleKreyol: 'Inite 2 — Konpreyansyon',
      chapters: [
        {
          title: 'Chapit 2 — Ti istwa',
          lessons: [
            {
              title: 'Leçon 4 — Ti istwa : Mak ak Jaloulou',
              titleKreyol: 'Leçon 4 — Ti istwa : Mak ak Jaloulou',
              content: `# Ti istwa : Mak ak Jaloulou

Yon jou, Mak te mache nan bwa a. Li wè Jaloulou, zanmi li yo.

Mak di : "Bonjou, Jaloulou!"
Jaloulou di : "Bonjou, Mak! Kijan ou ye?"
Mak di : "Mwen byen, mèsi."

## Kesyon konpreyansyon
1. Kilè Mak ak Jaloulou rankontre?
2. Kisa Mak di an premye?
3. Kisa Jaloulou reponn?

## Pou w aprann
"Bonjou" se yon mo pou salye moun.`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 5 — Lekti : Lavi lakay',
              titleKreyol: 'Leçon 5 — Lekti : Lavi lakay',
              content: `# Lavi lakay

Nan lakay nou, nou gen anpil moun :
- **manman** : li kuit manje, li okipe nou
- **papa** : li travay pou li bay nou sa nou bezwen
- **grann** : li konte istwa pou nou
- **frè ak sè** : nou jwe ansanm

## Aktivite
1. Kilè ki nan lakay ou?
2. Kisa manman ou fè?
3. Kisa ou renmen fè ak frè ak sè ou?

## Vokabilè
lakay, manman, papa, frè, sè, grann, granpè`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 6 — Vokabilè : Koulè yo',
              titleKreyol: 'Leçon 6 — Vokabilè : Koulè yo',
              content: `# Koulè yo

Nou gen koulè diferan nan lemonn :

| Franse | Kreyòl |
|--------|--------|
| rouge  | wouj   |
| bleu   | ble    |
| jaune  | jòn    |
| vert   | vèt    |
| noir   | nwa    |
| blanc  | blan   |

## Egzanp
- Mango mi → jòn
- Syèl la → ble
- Fèy pye bwa → vèt

## Aktivite
Montre koulè sou yon bagay nan klas la.`,
              difficulty: 'facile',
              estimatedMinutes: 20,
            },
          ],
        },
      ],
    },
    {
      title: 'Inite 3 — Gramè kreyòl',
      titleKreyol: 'Inite 3 — Gramè kreyòl',
      chapters: [
        {
          title: 'Chapit 3 — PWONON',
          lessons: [
            {
              title: 'Leçon 7 — Pwonon pèsonèl',
              titleKreyol: 'Leçon 7 — Pwonon pèsonèl',
              content: `# Pwonon pèsonèl yo

Nou gen pwonon pou nou pale de tèt nou, de lòt moun :

| Kreyòl | Franse |
|--------|--------|
| mwen   | je / moi |
| ou     | tu / toi |
| li     | il / elle |
| nou    | nous |
| yo     | ils / elles |

## Egzanp
- Mwen ale lekòl.
- Ou renmen manje a?
- Li gen yon bèl kay.
- Nou ap jwe.
- Yo vini demen.

## Aktivite
Konplete : ___ ale lekòl. (mwen/ou/li)`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 8 — Vèb "se" ak "ye"',
              titleKreyol: 'Leçon 8 — Vèb "se" ak "ye"',
              content: `# Vèb "se" ak "ye"

Nou itilize :
- **se** : pou di ki moun ou ye
- **ye** : pou poze kesyon oswa nan fen fraz

## Egzanp
- Mwen **se** elèv.
- Kilè ou ye?
- Kisa sa **ye** a?
- Li **se** pwofesè mwen.

## Aktivite
Konplete :
1. Mwen ___ pitit.
2. Ou ___ ki?`,
              difficulty: 'facile',
              estimatedMinutes: 25,
            },
            {
              title: 'Leçon 9 — Mojo ak demosntratif',
              titleKreyol: 'Leçon 9 — Sa a, sa a',
              content: `# Mojo ak demonstratif

Nou gen :
- **sa a** → pou yon bagay pre
- **la a** → pou yon moun oswa yon bagay pre
- **lòt la** → pou yon bagay lwen

## Egzanp
- Kay **sa a** se pa mwen.
- Madanm **la a** se manman mwen.
- Moun **lòt la** se pwofesè nou.

## Aktivite
Montre : kay sa a, liv la a, pwen lòt la.`,
              difficulty: 'facile',
              estimatedMinutes: 20,
            },
            {
              title: 'Leçon 10 — Reyvizon jeneral',
              titleKreyol: 'Leçon 10 — Reyvizon',
              content: `# Reyvizon jeneral

Nou aprann :
1. ✅ Lèt vwayèl ak konsòn
2. ✅ Ti mo ak lekti
3. ✅ Vokabilè (koulè, manman, papa)
4. ✅ Pwonon (mwen, ou, li, nou, yo)
5. ✅ Vèb "se" ak "ye"

## Pti tès
1. Ekri "bonjou" nan kreyòl.
2. Konplete : Mwen ___ pitit. (se/ye)
3. Koulè "wouj" se ki koulè nan franse?
4. Ki pwonon pou "je"?
5. Bay yon egzanp ak "sa a".`,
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
// CURRICULUM — 9e AF Histoire (Histoire d'Haïti + Caraïbes + Monde)
// =====================================================================
const CURRICULUM_9AF_HIST = {
  levelCode: '9AF',
  subjectCode: 'HIST',
  units: [
    {
      title: 'Unité 1 — Les peuples autochtones et la colonisation',
      titleKreyol: 'Inite 1 — Pèp orijinè yo ak kolonizasyon',
      chapters: [
        {
          title: 'Chapitre 1 — Les Taïnos et la période précolombienne',
          lessons: [
            {
              title: 'Leçon 1 — Les Taïnos d\'Haïti (Ayiti/Bohio)',
              titleKreyol: 'Leçon 1 — Tayino yo',
              content: `# Les Taïnos d'Haïti

## Origine
Les **Taïnos** étaient les premiers habitants de l'île qu'ils appelaient **Ayiti** ("terre des hautes montagnes"), Bohio ("maison"), et Kiskeya.

## Société taïno
- **Population** : 200 000 à 1 million avant 1492
- **Cacique** : chef politique
- **Bohique** : prêtre/médecin
- **Nitainos** : nobles
- **Naborias** : peuple

## Économie
- Agriculture : manioc, mais, patate douce
- Pêche
- Chasse

## Culture
- Polythéistes (Yocahu, Atabey...)
- Caciques : Caonabo, Bohechio, Anacaona, Guarionex
- Langue arawak (origines de mots comme "kanawa", "tabak", "hamak", "mayi")

## 1492 — Arrivée de Christophe Colomb
Colomb arrive le 5 décembre 1492 à Môle-Saint-Nicolas. Il rebaptise l'île "La Española" (Saint-Domingue).

## Conséquences
En moins de 50 ans, la population taïno est décimée par les maladies, le travail forcé et les massacres.`,
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
            {
              title: 'Leçon 2 — La colonisation espagnole (1492-1697)',
              titleKreyol: 'Leçon 2 — Kolonizasyon panyòl la',
              content: `# La colonisation espagnole

## L'île espagnole
Après 1492, l'Espagne colonise toute l'île. Les Taïnos sont réduits en esclavage et décimés.

## Le système de l'encomienda
Les colons espagnols reçoivent des terres et des Indiens à exploiter (encomienda, repartimiento).

## L'importation d'esclaves africains
Dès 1503, l'Espagne commence à importer des esclaves africains pour remplacer la main-d'œuvre taïno disparue.

## Bartolomé de Las Casas
Prêtre espagnol qui a défendu les Indiens et demandé l'importation d'Africains (qu'il a regretté plus tard).

## L'île se divise
- 1697 : **Traité de Ryswick** — La France reçoit la partie ouest de l'île (Saint-Domingue)
- L'Espagne garde la partie est (Saint-Domingue espagnol, future République Dominicaine)`,
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
          ],
        },
        {
          title: 'Chapitre 2 — Saint-Domingue, la colonie française',
          lessons: [
            {
              title: 'Leçon 3 — Saint-Domingue, "la perle des Antilles"',
              titleKreyol: 'Leçon 3 — Sen Domeng, "laperèl Zantiy yo"',
              content: `# Saint-Domingue colonial

## La "perle des Antilles"
Au XVIIIe siècle, **Saint-Domingue** est la colonie la plus riche du monde, grâce à :
- La canne à sucre
- Le café
- L'indigo
- Le coton
- Le tabac

## Société de Saint-Domingue
1. **Grands Blancs** : propriétaires terriens, planteurs riches
2. **Petits Blancs** : artisans, marchands, journaliers
3. **Affranchis / Gens de couleur libres** : métis et noirs libres, souvent instruits
4. **Esclaves** : la grande majorité (90% de la population)

## Le Code Noir (1685)
Loi de Louis XIV qui règle l'esclavage :
- Obligation du baptême catholique
- Interdiction de cultes africains
- Mariage autorisé mais limité
- Châtiments corporels autorisés
- Manumission (affranchissement) possible

## Chiffres
- 1789 : ~500 000 esclaves, ~30 000 Blancs, ~28 000 affranchis
- Saint-Domingue produisait 40% du sucre et 60% du café consommés en Europe`,
              difficulty: 'difficile',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 4 — La vie des esclaves à Saint-Domingue',
              titleKreyol: 'Leçon 4 — Lavi esklav yo',
              content: `# La vie des esclaves à Saint-Domingue

## Conditions de vie
- Journée de 14-18 heures de travail
- Espérance de vie : 7-10 ans après l'arrivée
- Coups de fouet, mutilations, viols fréquents
- Punitions pour tentative de fuite : oreille coupée, tendon coupé

## Résistances
1. **Marronnage** : fuite dans les montagnes
2. **Empoisonnements** : par les "docteurs-feuilles"
3. **Révoltes armées** : Mackandal (1750s), etc.

## François Mackandal
- Marabout et leader révolutionnaire (1728-1758)
- Originaire d'Afrique (Guinée, Sénégal, ou Congo)
- A organisé un réseau d'empoisonneurs
- Condamné au bûcher en 1758 au Cap-Français

## Culture syncrétique
- Vaudou : mélange de religions africaines (Fon, Yoruba, Kongo) et catholicisme
- Kreyòl : langue née du contact entre français et langues africaines
- Musiques et danses : Yanvalou, Nago, Ibo, Mayi...

## Le Bois Caïman
Nuit du 14 août 1791 : cérémonie vaudou qui a déclenché la Révolution haïtienne`,
              difficulty: 'difficile',
              estimatedMinutes: 40,
            },
          ],
        },
        {
          title: 'Chapitre 3 — La Révolution haïtienne',
          lessons: [
            {
              title: 'Leçon 5 — La nuit du Bois Caïman et le début de la révolte',
              titleKreyol: 'Leçon 5 — Nwit Bwa Kayiman',
              content: `# La Révolution haïtienne (1791-1804)

## Contexte
- 1789 : Révolution française
- 1790-1791 : Révoltes des affranchis (Vincent Ogé, Chavannes)
- 1789-1794 : La question de l'abolition de l'esclavage

## Bois Caïman — 14 août 1791
Cérémonie vaudou organisée par Boukman et la mambo Cécile Fatiman.
- Serment de se libérer ou de mourir
- Sacrifice d'un cochon noir
- Début de l'insurrection générale

## Boukman Dutty
- Chef religieux et militaire
- Meneur de la première phase de la révolte
- Capturé et exécuté en novembre 1791

## L'insurrection d'août 1791
- 100 000 esclaves se soulèvent dans la plaine du Nord
- Plantations incendiées
- Cap-Français menacé

## Conséquence
La Révolution haïtienne devient la seule révolte d'esclaves réussie de l'histoire.`,
              difficulty: 'difficile',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 6 — Toussaint Louverture, le précurseur',
              titleKreyol: 'Leçon 6 — Tousen Luvèti',
              content: `# Toussaint Louverture (1743-1803)

## Origines
- Né esclave vers 1743 à Bréda (près du Cap-Français)
- Affranchi en 1776
- Connaissant l'écriture, la lecture, le français et le latin
- Surnommé "le Napoléon noir"

## Son rôle
- 1791 : rejoint la révolte après Bois Caïman
- 1793-1794 : joue les Espagnols contre les Français
- 1794 : rallie la France après l'abolition de l'esclavage (4 février 1794)
- 1797-1801 : Général en chef de l'armée de Saint-Domingue
- 1801 : Promulgue une **Constitution autonomiste** (sans déclarer l'indépendance)

## Réalisations
- Unifie l'île (Est et Ouest) en 1801
- Restaure l'économie par le travail forcé rémunéré
- Négocie avec les Anglais et les Américains
- Crée une administration moderne

## Sa chute
- 1802 : Expédition Napoléon envoyée par Bonaparte (général Leclerc)
- Trahison : Toussaint capturé le 7 juin 1802
- Déporté au Fort de Joux (France)
- **Mort le 7 avril 1803** au Fort de Joux, du froid et de la malnutrition

## Citation célèbre
« En renversant les monuments de l'esclavage, j'ai obéi à l'appel de la nature et de la justice. »`,
              difficulty: 'difficile',
              estimatedMinutes: 45,
            },
            {
              title: 'Leçon 7 — Dessalines et l\'indépendance de 1804',
              titleKreyol: 'Leçon 7 — Desalin ak endepandans 1804',
              content: `# Jean-Jacques Dessalines et l'Indépendance (1803-1804)

## Dessalines (1758-1806)
- Né esclave à Cormier (Grande-Rivière-du-Nord)
- Lieutenant de Toussaint Louverture
- Surnommé "le Tigre"
- Vainqueur de la bataille de la Crête-à-Pierrot (mars 1802)

## La lutte finale
- 1802 : Leclerc meurt de fièvre jaune, Rochambeau prend la tête
- Rochambeau utilise la guerre raciste (noyés de Nègre, chiens cubains)
- Dessalines, Christophe, Pétion s'unissent
- Aide des Anglais (blockade) et des Américains (ventes d'armes)

## Bataille de Vertières — 18 novembre 1803
- Dernière grande bataille
- Capitulation du général Rochambeau
- Les Français quittent l'île le 30 novembre 1803

## Indépendance — 1er janvier 1804
- À Gonaïves, **Jean-Jacques Dessalines** déclare l'indépendance
- Le pays prend le nom d'**Haïti** (nom taïno)
- Première République noire indépendante du monde
- Seconde République libre des Amériques (après les USA)

## Symboles
- Drapeau bleu et rouge (retirant le blanc du drapeau français)
- Hymne : "La Dessalinienne"
- Devise : "L'Union fait la force"`,
              difficulty: 'difficile',
              estimatedMinutes: 45,
            },
            {
              title: 'Leçon 8 — Le massacre de 1804 et la consolidation',
              titleKreyol: 'Leçon 8 — Masak 1804 la',
              content: `# Le massacre des Français (1804)

## Contexte
Après l'indépendance, Dessalines craint une contre-révolution intérieure aidée par les Français restants.

## L'ordre de Dessalines (avril 1804)
- Ordonne l'exécution de tous les Français restés sur l'île
- Sauf : médecins, prêtres, certains artisans utiles
- Épargne les femmes polonaises et les Allemands (qui avaient rallié les Haïtiens)

## Le déroulement
- Massacres organisés d'avril à avril 1804
- Estimation : 3 000 à 5 000 morts
- Principalement au Cap, Port-au-Prince, Jacmel, Jérémie

## Conséquences
- Élimine la "cinquième colonne" française
- Traumatisé la nouvelle nation
- Image négative à l'international (utilisée par les puissances coloniales pour justifier l'isolation d'Haïti)

## Dessalines empereur
- Septembre 1804 : Dessalines se proclame **empereur Jacques Ier**
- Constitution impériale de 1805
- Réforme agraire : terres distribuées aux soldats`,
              difficulty: 'difficile',
              estimatedMinutes: 40,
            },
          ],
        },
        {
          title: 'Chapitre 4 — Après l\'indépendance (XIXe siècle)',
          lessons: [
            {
              title: 'Leçon 9 — Le règne de Christophe et Pétion',
              titleKreyol: 'Leçon 9 — Kristòf ak Petyon',
              content: `# Le partage de l'Haïti (1806-1820)

## Assassinat de Dessalines (17 octobre 1806)
- Dessalines tué à Pont-Rouge par ses anciens lieutenants
- Conspiration menée par Alexandre Pétion et Henri Christophe

## La division
1. **État du Nord** — Henri Christophe
   - Capitale : Cap-Haïtien (alors Cap-Français/Cap-Henri)
   - 1811 : Christophe devient roi Henri Ier (royaume du Nord)
   - Construit la Citadelle Laferrière et le Palais Sans-Souci
   - Système de travail obligatoire (corvée)

2. **République du Sud** — Alexandre Pétion
   - Capitale : Port-au-Prince
   - Président de 1807 à 1818
   - Distribue des terres aux paysans (réforme agraire)
   - Soutient Simón Bolívar (libérateur de l'Amérique latine)

## Réunification (1820)
- 1818 : Pétion meurt, Boyer lui succède au Sud
- 1820 : Christophe se suicide à Sans-Souci après une révolte
- Boyer unifie le pays
- 1822 : Boyer envahit la partie espagnole — Haïti unifiée jusqu'en 1844

## Jean-Pierre Boyer (1818-1843)
- Payer la dette d'indépendance à la France (1825 : 150 millions de francs, réduit à 90M en 1838)
- Dette finie en 1883 — étouffe l'économie haïtienne`,
              difficulty: 'difficile',
              estimatedMinutes: 45,
            },
            {
              title: 'Leçon 10 — Récapitulatif et héritage',
              titleKreyol: 'Leçon 10 — Reykapitilasyon ak eritaj',
              content: `# Récapitulatif de la Révolution haïtienne

## Dates clés à retenir
| Date | Événement |
|------|-----------|
| 1492 | Christophe Colomb arrive à Môle-Saint-Nicolas |
| 1503 | Début de l'importation d'esclaves africains |
| 1685 | Code Noir |
| 1697 | Traité de Ryswick — la France reçoit Saint-Domingue |
| 1758 | Exécution de Mackandal |
| 1789 | Révolution française |
| 14 août 1791 | Cérémonie du Bois Caïman |
| Août 1791 | Soulèvement des esclaves du Nord |
| 4 février 1794 | Abolition de l'esclavage par la Convention |
| 1801 | Constitution autonomiste de Toussaint |
| 1802 | Capture de Toussaint ; Expédition Leclerc |
| 7 avril 1803 | Mort de Toussaint au Fort de Joux |
| 18 novembre 1803 | Bataille de Vertières |
| 1er janvier 1804 | Indépendance d'Haïti |
| 17 octobre 1806 | Assassinat de Dessalines |
| 1820 | Réunification par Boyer |

## Héritage
1. **Première République noire indépendante**
2. **Première abolition définitive de l'esclavage**
3. **Inspiration** pour les luttes d'indépendance en Amérique latine (Bolívar reçu par Pétion en 1816)
4. **Promesse de liberté** pour tous les peuples opprimés

## Conséquences négatives
- Isolement international (jusqu'à 1862 pour les USA)
- Dette d'indépendance (France, 1825-1883)
- boycottage économique
- Influence étrangère (USA, 1915-1934)

## À méditer
« La liberté de Haïti n'appartient pas seulement aux Haïtiens, elle appartient à tous les peuples qui luttent contre l'oppression. »`,
              difficulty: 'difficile',
              estimatedMinutes: 40,
            },
          ],
        },
      ],
    },
  ],
}

// =====================================================================
// CURRICULUM — 9e AF Géographie (Haïti, Caraïbes, Monde)
// =====================================================================
const CURRICULUM_9AF_GEO = {
  levelCode: '9AF',
  subjectCode: 'GEO',
  units: [
    {
      title: 'Unité 1 — Géographie d\'Haïti',
      titleKreyol: 'Inite 1 — Jewografi Ayiti',
      chapters: [
        {
          title: 'Chapitre 1 — Le territoire haïtien',
          lessons: [
            {
              title: 'Leçon 1 — Situation et superficie',
              titleKreyol: 'Leçon 1 — Sitiyasyon ak sipèfisi',
              content: `# Le territoire d'Haïti

## Situation
Haïti occupe la **partie occidentale** de l'île d'Hispaniola (ou Haïti, Kiskeya, Bohio).
- **Coordonnées** : 19°N, 72°O
- **Capitale** : Port-au-Prince
- **Mer** : Mer des Caraïbes (au sud), Océan Atlantique (au nord)
- **Détroit** : Canal de la Tortue, Canal du Vent, Canal de la Jamaïque

## Superficie
- **Total** : 27 750 km²
- Haïti occupe environ 36% de l'île d'Hispaniola
- La République Dominicaine occupe les 64% restants à l'est

## Frontières
- **À l'est** : République Dominicaine (360 km)
- **Au nord** : Océan Atlantique
- **Au sud** : Mer des Caraïbes
- **À l'ouest** : Canal du Vent (séparé de Cuba)
- **Au nord-ouest** : Canal de la Tortue (séparé de l'île de la Tortue)

## Îles dépendantes
- Île de la Tortue (180 km²)
- Île à Vaches
- Île de la Gonâve (690 km² — la plus grande)
- Les Cayemites`,
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
            {
              title: 'Leçon 2 — Les départements d\'Haïti',
              titleKreyol: 'Leçon 2 — Depatman Ayiti',
              content: `# Les 10 départements d'Haïti

Haïti est divisée en **10 départements** :

| # | Département | Chef-lieu |
|---|-------------|-----------|
| 1 | Artibonite | Gonaïves |
| 2 | Centre | Hinche |
| 3 | Grand'Anse | Jérémie |
| 4 | Nippes | Miragoâne |
| 5 | Nord | Cap-Haïtien |
| 6 | Nord-Est | Fort-Liberté |
| 7 | Nord-Ouest | Port-de-Paix |
| 8 | Ouest | Port-au-Prince |
| 9 | Sud-Est | Jacmel |
| 10 | Sud | Les Cayes |

## Subdivisions
- 42 arrondissements
- 146 communes
- 575 sections communales

## Villes principales
1. **Port-au-Prince** (capitale, ~2,7 millions dans l'aire métropolitaine)
2. **Cap-Haïtien** (~300 000 hab.)
3. **Gonaïves** (~300 000)
4. **Les Cayes** (~250 000)
5. **Jacmel** (~170 000)`,
              difficulty: 'facile',
              estimatedMinutes: 30,
            },
            {
              title: 'Leçon 3 — Le relief d\'Haïti',
              titleKreyol: 'Leçon 3 — Relièf Ayiti',
              content: `# Le relief d'Haïti

Haïti est un pays montagneux — son nom même "Ayiti" signifie "terre des hautes montagnes".

## 80% du territoire en montagnes
Haïti est composée de 2 péninsules séparées par le **Golfe de la Gonâve**.

## Massifs principaux
1. **Massif du Nord** — prolonge la Cordillère Centrale
2. **Massif de la Hotte** (péninsule du Sud)
3. **Massif de la Selle** (au sud de Port-au-Prince)
   - **Pic la Selle** : 2 680 m (point culminant d'Haïti)
4. **Massif des Montagnes Noires** (centre)
5. **Chaine du Matheux**

## Plaines
- **Plaine du Nord** (autour du Cap-Haïtien)
- **Plaine de l'Artibonite** (la plus grande)
- **Plaine du Cul-de-Sac** (autour de Port-au-Prince)
- **Plaine des Cayes**

## Rivières
- **Artibonite** (la plus longue — 320 km)
- Fleuve Trois-Rivières
- Rivière l'Estère
- Rivière Grise (Port-au-Prince)

## Lacs
- **Lac Saumâtre** (Etang Saumâtre / Azuéi) — lac salé, le plus grand
- **Lac de Péligre** — lac artificiel (barrage hydroélectrique)
- **Lac Étang Saumâtre**`,
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 4 — Le climat haïtien',
              titleKreyol: 'Leçon 4 — Klima Ayiti',
              content: `# Le climat d'Haïti

## Type
Haïti a un climat **tropical** à deux saisons :
- **Saison sèche** : novembre à mars
- **Saison des pluies** : avril à octobre

## Températures
- **Moyenne annuelle** : 25°C à 28°C
- **Variation** : très faible (3-5°C)
- **Plateau central** : plus frais (15-20°C la nuit)

## Précipitations
- **Nord et Sud-Est** : 2 500 à 3 000 mm/an
- **Nord-Ouest** : très sec (500 mm/an) — région semi-aride
- **Port-au-Prince** : 1 200 mm/an

## Cyclones
Haïti est située sur le passage des cyclones atlantiques.
- Saison cyclonique : juin à novembre
- Cyclones majeurs :
  - Hazel (1954)
  - Allen (1980)
  - Gordon (1994)
  - Jeanne (2004 — 3000+ morts inondations Gonaïves)
  - Matthew (2016)
  - Fiona (2022)

## Conséquences
- Déforestation aggravée
- Inondations et glissements de terrain
- Sécheresses dans le Nord-Ouest`,
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
          ],
        },
        {
          title: 'Chapitre 2 — Population et économie',
          lessons: [
            {
              title: 'Leçon 5 — La population haïtienne',
              titleKreyol: 'Leçon 5 — Popilasyon Ayisyen',
              content: `# La population d'Haïti

## Démographie
- **Population** : ~12 millions d'habitants (2024)
- **Densité** : ~430 hab/km² (très élevée, surtout en zone urbaine)
- **Croissance** : ~1,3%/an
- **Espérance de vie** : ~65 ans
- **Âge médian** : ~24 ans (population jeune)

## Répartition
- **Urbain** : ~58% (Port-au-Prince concentre une grande partie)
- **Rural** : ~42%
- **Diaspora** : 1,5 à 2 millions à l'étranger (USA, Canada, France, RD, Bahamas)

## Langues
- **Kreyòl ayisyen** : langue maternelle de 100% de la population
- **Français** : langue officielle (parlée par ~10-15%)
- **Anglais** et **Espagnol** : minorités

## Religion
- Catholicisme : ~50%
- Protestantisme : ~30%
- Vaudou : reconnu comme religion officielle en 2003
- Beaucoup pratiquent un syncrétisme

## Migration
- Migration interne : vers Port-au-Prince (urbanisation)
- Migration externe : économique, politique
- **Diaspora** envoie ~3 milliards USD/an en transferts (~20% du PIB)`,
              difficulty: 'moyen',
              estimatedMinutes: 35,
            },
            {
              title: 'Leçon 6 — L\'économie haïtienne',
              titleKreyol: 'Leçon 6 — Ekonomi Ayiti',
              content: `# L'économie d'Haïti

## PIB
- ~20 milliards USD (2023)
- **PIB/habitant** : ~1 700 USD (parmi les plus bas du monde hors conflits)
- **Croissance** : souvent négative ou très faible

## Secteurs économiques
1. **Agriculture** (40% de la population active, ~20% du PIB)
   - Manioc, maïs, riz, haricots
   - Canne à sucre, café, cacao, mangues
   - Déficit alimentaire important (importation de riz)

2. **Industrie** (~20% du PIB)
   - Textile (assemblage de vêtements pour USA)
   - Construction
   - Agro-industrie

3. **Services** (~50% du PIB)
   - Commerce
   - Télécommunications (Digicel, Natcom)
   - Tourisme (faible, mais potentiel)

## Sources de revenus
- **Transferts de la diaspora** : ~3 milliards USD/an (~20% du PIB)
- **Exportations** : textiles (80%), mangues, cacao
- **Aide internationale** : USAID, ONU, UE

## Défis
- Chômage massif (~70%)
- Inflation chronique
- Insécurité (gangs)
- Dépendance aux importations
- Déforestation (2% de couverture forestière)`,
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
// CURRICULUM — NS4 Philosophie (Programme officiel)
// =====================================================================
const CURRICULUM_NS4_PHILO = {
  levelCode: 'NS4',
  subjectCode: 'PHILO',
  units: [
    {
      title: 'Unité 1 — La philosophie et la sagesse',
      titleKreyol: 'Inite 1 — Filozofi ak sajès',
      chapters: [
        {
          title: 'Chapitre 1 — Qu\'est-ce que la philosophie ?',
          lessons: [
            {
              title: 'Leçon 1 — Définition et origine de la philosophie',
              titleKreyol: 'Leçon 1 — Definisyon ak orijin filozofi a',
              content: `# Qu'est-ce que la philosophie ?

## Étymologie
Le mot **philosophie** vient du grec **philosophia** :
- *philein* : aimer
- *sophia* : la sagesse, le savoir

→ **L'amour de la sagesse**, ou « l'amour du savoir ».

## Origine
- **VIIe siècle av. J.-C.** en Grèce antique (Ionie, Milet)
- Premiers penseurs : Thalès, Anaximandre, Anaximène
- Avant la philosophie, les Grecs expliquaient le monde par la **mythologie** (Homère, Hésiode)

## Définition
La philosophie est une **activité rationnelle** qui cherche à comprendre :
- L'être et le réel (métaphysique)
- La connaissance (épistémologie)
- La conduite humaine (morale/éthique)
- La société et le pouvoir (politique)
- Le beau et l'art (esthétique)

## La philosophie comme interrogation
Le philosophe ne se contente pas des opinions (doxa) : il cherche la **vérité** (épistémè) par la **raison**.

Citation de Karl Jaspers : « *La philosophie ne commence pas par une réponse, mais par une question.* »`,
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 2 — Le philosophe et le sage',
              titleKreyol: 'Leçon 2 — Filozòf ak saj',
              content: `# Le philosophe et le sage

## Le sage
- Possède la **sagesse** (état accompli)
- Vit selon la raison
- Maître de ses passions
- Modèle : Socrate, les Stoïciens, le Bouddha, Confucius

## Le philosophe
- Cherche la sagesse sans la posséder pleinement
- Reconnaît son ignorance
- Questionne, doute, interroge

## Socrate et la sagesse
Le **Dieu de Delphes** a dit que Socrate était le plus sage des hommes. Socrate s'en étonne, interroge les prétendus sages, et découvre qu'ils **croient savoir sans savoir**.

Citation de Socrate : « *Tout ce que je sais, c'est que je ne sais rien.* »

→ La vraie sagesse commence par la reconnaissance de son ignorance.

## La sagesse pratique
Le philosophe ne cherche pas seulement à **savoir**, mais aussi à **mieux vivre** :
- Bien mourir (Socrate, Sénèque)
- Bien vivre (Épicure, Aristote)
- Bien gouverner (Platon)
- Bien aimer (Spinoza)

## Conclusion
La philosophie est un **chemin** vers la sagesse, jamais une possession définitive. Le philosophe est en marche.`,
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
            {
              title: 'Leçon 3 — Caractères de la philosophie',
              titleKreyol: 'Leçon 3 — Karakteristik filozofi a',
              content: `# Caractères de la philosophie

## 1. Rationalité
La philosophie n'accepte aucun argument sans examen. Elle procède par **raisonnement** (logique) et non par croyance, intuition ou autorité.

## 2. Esprit critique
La philosophie **doute** des évidences, des préjugés, des opinions. Elle interroge ce qui semble aller de soi.

## 3. Universalité
La philosophie s'adresse à **tous les êtres rationnels**. Elle dépasse les particularités culturelles (mais s'exprime dans une culture donnée).

## 4. Réflexivité
La philosophie **réfléchit sur elle-même**. Elle questionne ses propres méthodes (philosophie de la philosophie, métaphilosophie).

## 5. Radicalité
La philosophie remonte aux **racines** des problèmes. Elle ne se contente pas des solutions partielles.

## 6. Liberté
La philosophie exige la **liberté de penser**. Elle est incompatible avec tout dogmatisme.

## Philosophie et autres disciplines
- **Religion** : la religion propose des dogmes ; la philosophie questionne
- **Science** : la science explique le "comment" ; la philosophie questionne le "pourquoi"
- **Art** : l'art exprime ; la philosophie analyse
- **Mythologie** : le mythe raconte ; la philosophie argumente

## Pourquoi philosopher ?
- Pour **comprendre** le monde
- Pour **vivre mieux** (moralité, bonheur)
- Pour **penser par soi-même** (autonomie, liberté)
- Pour **résister** aux opinions, idéologies, manipulations`,
              difficulty: 'moyen',
              estimatedMinutes: 45,
            },
            {
              title: 'Leçon 4 — Philosophie et sens commun',
              titleKreyol: 'Leçon 4 — Filozofi ak bon sans',
              content: `# Philosophie et sens commun

## Qu'est-ce que le sens commun ?
Le **sens commun** (ou opinion, *doxa*) désigne l'ensemble des croyances partagées par une société :
- Ce qui "va de soi"
- Ce que "tout le monde pense"
- Ce qui est "évident"

## Pourquoi le sens commun ne suffit-il pas ?
1. Il est **variable** selon les époques et cultures (ex. : l'esclavage paraissait normal en 1750)
2. Il est souvent **contradictoire* ("Il faut du temps pour faire du temps", "L'argent ne fait pas le bonheur mais y contribue")
3. Il est **non examiné** : on le tient des parents, amis, médias

## Le philosophe et le sens commun
Le philosophe n'est pas **contre** le sens commun, il le **questionne**.

### Exemple
- Sens commun : « Il faut travailler dur pour réussir. »
- Philosophie : Qu'est-ce que "réussir" ? Pourquoi "travailler dur" ? Le travail est-il le seul moyen de réussir ? Réussir conduit-il au bonheur ?

## Citation de Kant
« *Sapere aude* » — **Ose savoir**. Aie le courage de te servir de ton propre entendement.

C'est la ** devise des Lumières** : penser par soi-même plutôt que de se laisser guider par les autres.

## La philosophie : rupture et continuité
La philosophie **rompt** avec les préjugés mais **garde** les questions essentielles posées par le sens commun. Elle élève l'opinion au rang de pensée réfléchie.`,
              difficulty: 'moyen',
              estimatedMinutes: 40,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 2 — La connaissance et la vérité',
      titleKreyol: 'Inite 2 — Konnésans ak verite',
      chapters: [
        {
          title: 'Chapitre 2 — Connaissance et vérité',
          lessons: [
            {
              title: 'Leçon 5 — La raison et l\'expérience',
              titleKreyol: 'Leçon 5 — Rezon ak eksperyans',
              content: `# Raison et expérience

## Le grand débat
L'épistémologie oppose deux grandes thèses sur l'origine de la connaissance :

## 1. Le rationalisme (Descartes, Spinoza, Leibniz)
- La raison est la source principale de la connaissance
- Les **idées innées** existent (Descartes)
- Les sens trompent (exemple du bâton dans l'eau)
- Mathématiques = modèle de connaissance certaine

### Descartes — *Méditations métaphysiques*
- Doute méthodique
- **« Je pense, donc je suis »** (*Cogito ergo sum*)
- La première certitude vient de la raison pure

## 2. L'empirisme (Locke, Hume, Condillac)
- Toute connaissance vient de l'**expérience sensible**
- À la naissance, l'esprit est une *tabula rasa* (table rase)
- Idées = impressions sensibles

### Locke : *Essai sur l'entendement humain* (1690)
- Pas d'idées innées
- Source de la connaissance : **la sensation** (externe) et la **réflexion** (interne)

### Hume : critique de la causalité
- On ne perçoit jamais la cause elle-même, seulement des **constantes conjonctions**
- La causalité est une **habitude** psychologique, pas une vérité objective

## 3. La synthèse kantienne
**Kant** (*Critique de la raison pure*, 1781) propose une synthèse :
- « *Des pensées sans contenu sont vides, des intuitions sans concepts sont aveugles.* »
- Connaissance = union de la **sensation** (matière) et de la **raison** (forme)

## 4. La science contemporaine
- La science moderne combine observation et théorie
- Les **théories scientifiques** sont des constructions rationnelles testées par l'expérience (Popper, Kuhn)

## Conclusion
Raison et expérience sont **complémentaires**. La raison seule produit des abstractions sans réalité ; l'expérience seule ne donne que des faits isolés. La connaissance véritable naît de leur dialogue.`,
              difficulty: 'difficile',
              estimatedMinutes: 50,
            },
            {
              title: 'Leçon 6 — La vérité',
              titleKreyol: 'Leçon 6 — Verite a',
              content: `# La vérité

## Définitions
La vérité peut se définir de plusieurs façons :

### 1. Vérité-correspondance (Aristote, Thomas d'Aquin)
- Une proposition est vraie si elle **correspond** à la réalité
- « *Veritas est adaeequatio rei et intellectus* » (La vérité est l'adéquation de l'esprit et de la chose)
- Ex. : « Il pleut » est vraie si, de fait, il pleut

### 2. Vérité-cohérence (Kant, Hegel, logiciens modernes)
- Une proposition est vraie si elle est **cohérente** avec un système logique
- Vrai = non-contradictoire dans un système

### 3. Vérité-pragmatique (Peirce, Dewey, James)
- Une idée est vraie si elle **fonctionne** dans l'action
- Vrai = utile, efficace

### 4. Vérité-dévoilement (Heidegger)
- Vérité = *aletheia* (ce qui se dévoile, sort de l'oubli)
- La vérité n'est pas statique, elle est un **processus**

## La vérité et l'opinion
- **Opinion (doxa)** : croyance non fondée, subjective
- **Vérité (épistémè)** : croyance fondée en raison, objective

## Nietzsche et la vérité
Nietzsche critique la notion de vérité :
- « *Qu'est-ce qui nous oblige à croire qu'il y a une essence des choses ?* »
- Les vérités sont des **illusions** dont on a oublié qu'elles le sont
- La vérité est une **force**, une **volonté de puissance**

## Vérité scientifique vs vérité philosophique
- **Science** : vérité provisoire, falsifiable (Popper)
- **Philosophie** : vérité à visée universelle, mais toujours discutée

## Conclusion
La vérité n'est pas une possession définitive. C'est une **quête**, un idéal régulateur. Comme le dit Hegel : « *Le vrai est le tout.* » — il ne se révèle que dans le processus complet de la pensée.`,
              difficulty: 'difficile',
              estimatedMinutes: 50,
            },
          ],
        },
      ],
    },
    {
      title: 'Unité 3 — La conscience et l\'inconscient',
      titleKreyol: 'Inite 3 — Konsyans ak enkonsyan',
      chapters: [
        {
          title: 'Chapitre 3 — Conscience et liberté',
          lessons: [
            {
              title: 'Leçon 7 — La conscience',
              titleKreyol: 'Leçon 7 — Konsyans',
              content: `# La conscience

## Sens du mot
1. **Conscience psychologique** : sentiment immédiat de soi, attention
2. **Conscience morale** : jugement moral sur nos actions (bien/mal)
3. **Conscience politique** : prise de conscience collective

## La conscience chez Descartes
- La conscience est le **point de départ** de la philosophie
- *Cogito* : « Je pense, donc je suis »
- La conscience est transparente à elle-même
- Pas d'inconscient possible

## La conscience chez Kant
- Distinction entre **phénomène** (ce qui apparaît) et **noumène** (la chose en soi)
- Le sujet connaissant est **transcendantal** : condition de possibilité de la connaissance
- Le *je* est une **forme vide** qui accompagne toutes nos pensées

## La conscience chez Husserl (phénoménologie)
- La conscience est toujours **conscience de quelque chose** (intentionnalité)
- Pas de "je" pur séparé du monde
- La conscience est **intentionnelle** : elle vise un objet

## La critique freudienne — L'inconscient
**Freud** (1856-1939) ruine l'idée d'une conscience transparente :
- La plus grande part de notre vie psychique est **inconsciente**
- Le « moi » n'est pas « maître dans sa propre maison »
- Trois instances : **ça** (pulsions), **moi** (réalité), **surmoi** (morale)

## Conséquences
1. Nous ne nous connaissons pas nous-mêmes
2. Nos actes sont déterminés par des forces inconscientes
3. La psychanalyse vise à rendre conscient l'inconscient

## Sartre et la contre-attaque
Sartre (*L'Être et le Néant*) refuse l'inconscient :
- La conscience est **translucide**
- Ce que Freud appelle « inconscient » est en fait de la **mauvaise foi** (mensonge à soi-même)

## Conclusion
La conscience est sans doute **les deux** :
- Lumière qui nous permet de penser (Descartes, Sartre)
- Surface d'un océan inconscient plus vaste (Freud, Jung, Lacan)

D'où la question philosophique : **sommes-nous vraiment libres ?**`,
              difficulty: 'difficile',
              estimatedMinutes: 50,
            },
            {
              title: 'Leçon 8 — La liberté',
              titleKreyol: 'Leçon 8 — Libète',
              content: `# La liberté

## Définitions
1. **Liberté physique** : absence de contrainte externe (je peux aller où je veux)
2. **Liberté psychologique** : absence de contrainte interne (je veux ce que je fais)
3. **Liberté morale** : capacité de choisir le bien
4. **Liberté politique** : autonomie collective

## Le problème
La liberté est-elle **réelle** ou **illusoire** ?

## 1. Le libre arbitre (Descartes, Kant)
- L'homme est libre de choisir entre le bien et le mal
- « *Libertas est spontaneitas* » (la liberté est spontanéité)
- La liberté est la **condition** de la morale : pas de responsabilité sans liberté

### Kant
- La liberté est un **postulat** de la raison pratique
- On ne peut pas la prouver théoriquement, mais on doit la supposer pour agir moralement

## 2. Le déterminisme (Spinoza, d'Holbach, Schopenhauer)
- Tout est déterminé par des causes antérieures
- L'illusion de la liberté vient de ce que nous ignorons les causes

### Spinoza
- « *L'homme se croit libre parce qu'il a conscience de ses actions et ignore les causes qui le déterminent.* »
- Métaphore de la pierre : une pierre jetée croit avoir choisi sa trajectoire

### Schopenhauer
- « *L'homme peut faire ce qu'il veut, mais il ne peut pas vouloir ce qu'il veut.* »

## 3. Le fatalisme
- Le destin (dieu, destin, karma) a tout écrit d'avance
- Position religieuse (calvinisme, islam prédestinationniste)

## Synthèse — Sartre
« *L'homme est condamné à être libre.* »
- Pas de déterminisme absolu
- La liberté est une **responsabilité** angoissante
- Nous sommes **choisis** par notre liberté

## Conditions de la liberté
Même si libre arbitre il y a, la liberté réelle suppose :
- Éducation (savoir choisir)
- Lois justes (liberté politique)
- Conditions matérielles (la faim rend esclave)
- Liberté des autres (« *La liberté de l'un s'arrête où commence celle de l'autre* »)

## Conclusion
La liberté n'est pas donnée : elle se **conquiert**. Elle est à la fois un fait (psychologique) et un idéal (politique).`,
              difficulty: 'difficile',
              estimatedMinutes: 50,
            },
            {
              title: 'Leçon 9 — La morale et le devoir',
              titleKreyol: 'Leçon 9 — Mòl ak devwa',
              content: `# La morale et le devoir

## Définition
La **morale** est l'ensemble des règles qui régissent la conduite humaine en vue du bien.

## 1. La morale du bonheur (Aristote, Épicure)
Le but de la vie morale est le **bonheur** (eudaimonia).
- Aristote : la vertu est un juste milieu, habitude de bien agir
- Épicure : le bonheur est l'absence de douleur (ataraxie)

## 2. La morale du devoir (Kant)
La morale ne dépend pas du bonheur mais du **devoir**.
- **Impératif catégorique** : « *Agis uniquement d'après la maxime qui fait que tu peux vouloir en même temps qu'elle devienne une loi universelle.* »
- L'action morale vaut par son **intention**, non par ses conséquences
- L'homme doit être traité comme une **fin**, jamais comme un moyen

### Trois formulations de l'impératif catégorique
1. Universalité : « Agis comme si ta maxime devait devenir loi universelle »
2. Humanité : « Traite l'humanité en toi et en autrui toujours comme une fin, jamais seulement comme un moyen »
3. Autonomie : « Agis comme un membre d'un royaume des fins »

## 3. L'utilitarisme (Bentham, Mill)
La morale cherche le **plus grand bonheur du plus grand nombre**.
- Bon = utile = plaisir/souffrance évitée
- Calcul des plaisirs et des peines
- Conséquentialisme : juger selon les effets

## 4. La morale de la vertu (Aristote, MacIntyre)
La morale n'est pas d'appliquer des règles mais de **devenir une bonne personne**.
- Vertus = habitudes morales acquises
- Courage, justice, prudence, tempérance

## 5. L'éthique du care (Gilligan, Noddings)
Critique féministe de la morale kantienne (trop abstraite, masculine) :
- La morale est dans le **souci des autres**
- Contextuelle, relationnelle, émotionnelle

## Conflit des morales
Que faire quand deux morales s'opposent ?
- Ex : mentir pour sauver une vie (Kant dit non, utilitarisme dit oui)

## Conclusion
Il n'y a pas **une** morale, mais **plusieurs** morales possibles. La philosophie morale ne vise pas à imposer une réponse, mais à apprendre à **délibérer**.

Citation de Levinas : « *Le visage d'autrui m'ordonne de ne pas le tuer.* »`,
              difficulty: 'difficile',
              estimatedMinutes: 50,
            },
            {
              title: 'Leçon 10 — Le travail et la technique',
              titleKreyol: 'Leçon 10 — Travay ak teknik',
              content: `# Le travail et la technique

## Définitions
- **Travail** : activité humaine transformative (du grec *tripalium* = instrument de torture)
- **Technique** : ensemble des moyens mis en œuvre pour transformer la nature
- **Technologie** : étude des techniques

## 1. Le travail comme malédiction
Dans la **Genèse** : « *Tu gagneras ton pain à la sueur de ton visage.* »
- Le travail est une punition divine
- Idée confirmée par l'étymologie (travail = torture)

## 2. Le travail comme libération (Marx)
Pour **Marx**, le travail est l'essence de l'homme :
- L'homme se **réalise** par le travail (matérialisation de soi)
- Mais sous le capitalisme, le travail est **aliéné** (exploitation, déshumanisation)
- La révolution doit rendre le travail **libérateur**

### Aliénation chez Marx
1. Aliénation du produit (le travailleur ne possède pas ce qu'il produit)
2. Aliénation de l'acte (le travailleur ne contrôle pas son geste)
3. Aliénation de l'essence (le travailleur perd son humanité)
4. Aliénation sociale (les travailleurs sont séparés les uns des autres)

## 3. La technique comme danger (Heidegger)
Pour **Heidegger**, la technique moderne n'est pas neutre :
- Elle transforme la nature en **fonds** disponible (*Gestell*)
- Elle risque de transformer l'homme lui-même en ressource
- La technique est une **manière de voir** le monde, pas seulement un outil

### Citation de Heidegger
« *L'essence de la technique n'est rien de technique.* »

## 4. La technique comme progrès (Bacon, Descartes, Condorcet)
- La technique libère l'homme des servitudes naturelles
- « *Nous rendre comme maîtres et possesseurs de la nature.* » (Descartes)
- Progrès technique = progrès humain (croyance des Lumières)

## 5. Le transhumanisme contemporain
- La technique permettrait de **dépasser** l'homme (transhumanisme)
- Modification génétique, intelligence artificielle, immortalité
- Risque : perte de l'humanité ?

## Critique d'Ellul
Jacques Ellul (*La Technique*, 1954) :
- La technique est devenue **autonome**
- Elle détermine la société, pas l'inverse
- Tout doit s'adapter à la technique, même l'homme

## Conclusion
- Le travail peut **libérer** ou **aliéner**
- La technique peut **émanciper** ou **asservir**
- Question centrale : **qui maîtrise qui ?**

« *Le travail n'est ni une malédiction, ni une rédemption. C'est l'homme qui lui donne son sens.* »`,
              difficulty: 'difficile',
              estimatedMinutes: 50,
            },
          ],
        },
      ],
    },
  ],
}

// =====================================================================
// QUESTIONS — Histoire d'Haïti 9e AF (30 questions)
// =====================================================================
const QUESTIONS_9AF_HIST: any[] = [
  { p: 'Comment les Taïnos appelaient-ils l\'île d\'Haïti ?', o: ['Kiskeya', 'Cuba', 'Jamaïque', 'Porto Rico'], a: 'A', e: 'Kiskeya ou Ayiti ou Bohio' },
  { p: 'En quelle année Christophe Colomb est-il arrivé à Haïti ?', o: ['1492', '1502', '1510', '1625'], a: 'A', e: 'Le 5 décembre 1492 à Môle-Saint-Nicolas' },
  { p: 'Qui était le cacique taïno capturé et exécuté par les Espagnols ?', o: ['Caonabo', 'Columbus', 'Las Casas', 'Bohechio'], a: 'A', e: 'Caonabo, mari d\'Anacaona' },
  { p: 'Quel traité a donné la partie ouest de l\'île à la France en 1697 ?', o: ['Ryswick', 'Utrecht', 'Paris', 'Versailles'], a: 'A', e: 'Le Traité de Ryswick' },
  { p: 'Quelle était la principale culture de Saint-Domingue au XVIIIe siècle ?', o: ['Canne à sucre', 'Café', 'Cacao', 'Tabac'], a: 'A', e: 'La canne à sucre, mais aussi café, indigo, coton' },
  { p: 'Quand a eu lieu la cérémonie du Bois Caïman ?', o: ['14 août 1791', '1er janvier 1804', '18 novembre 1803', '22 septembre 1791'], a: 'A', e: 'Nuit du 14 août 1791' },
  { p: 'Qui a organisé la cérémonie du Bois Caïman ?', o: ['Boukman et Cécile Fatiman', 'Dessalines seul', 'Toussaint seul', 'Napoléon'], a: 'A', e: 'Boukman Dutty et la mambo Cécile Fatiman' },
  { p: 'Quand Toussaint Louverture est-il mort ?', o: ['7 avril 1803', '1er janvier 1804', '17 octobre 1806', '18 novembre 1803'], a: 'A', e: 'Le 7 avril 1803 au Fort de Joux (France)' },
  { p: 'Où Toussaint Louverture a-t-il été déporté ?', o: ['Fort de Joux', 'Bastille', 'Mont Saint-Michel', 'Château d\'If'], a: 'A', e: 'Fort de Joux dans le Jura français' },
  { p: 'Qui a dirigé l\'expédition française de 1802 ?', o: ['Leclerc', 'Napoléon', 'Rochambeau', 'Toussaint'], a: 'A', e: 'Charles Leclerc, gendre de Napoléon' },
  { p: 'Quelle a été la dernière grande bataille de la Révolution haïtienne ?', o: ['Vertières', 'Crête-à-Pierrot', 'Môle-Saint-Nicolas', 'Bois Caïman'], a: 'A', e: 'Bataille de Vertières, 18 novembre 1803' },
  { p: 'Quand Haïti a-t-elle proclamé son indépendance ?', o: ['1er janvier 1804', '18 novembre 1803', '14 août 1791', '7 avril 1803'], a: 'A', e: 'Le 1er janvier 1804 à Gonaïves' },
  { p: 'Qui a proclamé l\'indépendance d\'Haïti ?', o: ['Jean-Jacques Dessalines', 'Toussaint Louverture', 'Alexandre Pétion', 'Henri Christophe'], a: 'A', e: 'Jean-Jacques Dessalines à Gonaïves' },
  { p: 'Pourquoi le blanc a-t-il été retiré du drapeau haïtien ?', o: ['Pour symboliser l\'élimination des Blancs', 'Pour économiser', 'Par erreur', 'Pas de raison'], a: 'A', e: 'Dessalines a retiré le blanc pour symboliser l\'élimination des colons' },
  { p: 'Qui était l\'épouse de l\'empereur Jacques Ier ?', o: ['Marie-Claire Heureuse', 'Anacaona', 'Cécile Fatiman', 'Suzanne Bélair'], a: 'A', e: 'Marie-Claire Heureuse Félicité Bonheur' },
  { p: 'En quelle année Dessalines a-t-il été assassiné ?', o: ['1806', '1804', '1803', '1810'], a: 'A', e: 'Le 17 octobre 1806 à Pont-Rouge' },
  { p: 'Qui a partagé Haïti en deux après la mort de Dessalines ?', o: ['Christophe (Nord) et Pétion (Sud)', 'Boyer et Pétion', 'Dessalines et Toussaint', 'Personne'], a: 'A', e: 'Christophe au Nord, Pétion au Sud' },
  { p: 'Quelle citadelle Henri Christophe a-t-il construite ?', o: ['La Citadelle Laferrière', 'Bastille', 'Tour Eiffel', 'Palais Sans-Souci'], a: 'A', e: 'La Citadelle Laferrière, près du Cap-Haïtien' },
  { p: 'Qui a succédé à Pétion à la tête de la République du Sud ?', o: ['Jean-Pierre Boyer', 'Dessalines', 'Christophe', 'Toussaint'], a: 'A', e: 'Jean-Pierre Boyer (1818-1843)' },
  { p: 'En quelle année Boyer a-t-il unifié l\'île entière ?', o: ['1822', '1804', '1820', '1844'], a: 'A', e: 'Boyer envahit la partie est en 1822' },
  { p: 'Combien la France a-t-elle exigé de francs d\'indemnité en 1825 ?', o: ['150 millions', '50 millions', '1 million', '500 millions'], a: 'A', e: '150 millions de francs (réduits à 90M en 1838)' },
  { p: 'En quelle année la dette d\'indépendance a-t-elle été payée ?', o: ['1883', '1825', '1900', '1947'], a: 'A', e: 'Payée en 1883' },
  { p: 'Qui a soutenu Simón Bolívar dans sa lutte pour l\'indépendance de l\'Amérique latine ?', o: ['Alexandre Pétion', 'Dessalines', 'Christophe', 'Boyer'], a: 'A', e: 'Pétion a fourni armes et asile à Bolívar en 1816' },
  { p: 'Quand les États-Unis ont-ils reconnu l\'indépendance d\'Haïti ?', o: ['1862', '1804', '1825', '1900'], a: 'A', e: 'En 1862, pendant la Guerre de Sécession' },
  { p: 'Quelle île dépend d\'Haïti et est la plus grande de ses îles ?', o: ['Gonâve', 'Tortue', 'À Vaches', 'Cayemites'], a: 'A', e: 'L\'île de la Gonâve (690 km²)' },
  { p: 'Quel était le système d\'exploitation espagnol des Taïnos ?', o: ['Encomienda', 'Esclavage moderne', 'Salariat', 'Coopérative'], a: 'A', e: 'Le système de l\'encomienda' },
  { p: 'Qui a organisé un réseau d\'empoisonneurs à Saint-Domingue ?', o: ['Mackandal', 'Boukman', 'Toussaint', 'Dessalines'], a: 'A', e: 'François Mackandal, exécuté en 1758' },
  { p: 'Comment s\'appelle l\'hymne national d\'Haïti ?', o: ['La Dessalinienne', 'La Marseillaise', 'Haïti Chérie', 'Le Carillon'], a: 'A', e: 'La Dessalinienne, composée en 1903' },
  { p: 'Quelle est la devise d\'Haïti ?', o: ['L\'Union fait la force', 'Liberté, égalité, fraternité', 'In God we trust', 'Dieu et mon droit'], a: 'A', e: 'L\'Union fait la force' },
  { p: 'Combien de départements compte Haïti ?', o: ['10', '9', '14', '5'], a: 'A', e: '10 départements' },
]

// =====================================================================
// MAIN
// =====================================================================
async function main() {
  console.log('🌱 Extension du seed — Vrais programmes haïtiens...\n')

  // 1. Créer les curriculums
  console.log('📖 Kreyòl 1re AF...')
  await createCurriculum(CURRICULUM_1AF_KRE)
  console.log('📖 Histoire 9e AF...')
  await createCurriculum(CURRICULUM_9AF_HIST)
  console.log('📖 Géographie 9e AF...')
  await createCurriculum(CURRICULUM_9AF_GEO)
  console.log('📖 Philosophie NS4...')
  await createCurriculum(CURRICULUM_NS4_PHILO)

  // 2. Banque de questions Histoire 9e AF
  console.log('❓ Questions Histoire 9e AF...')
  const level9AF = await db.level.findUnique({ where: { code: '9AF' } })
  const histSubject = await db.subject.findUnique({ where: { code: 'HIST' } })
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

  if (level9AF && histSubject) {
    const existing = await db.question.count({ where: { code: { startsWith: 'HIST-9AF-Q' } } })
    if (existing === 0) {
      for (let i = 0; i < QUESTIONS_9AF_HIST.length; i++) {
        const q = QUESTIONS_9AF_HIST[i]
        await db.question.create({
          data: {
            code: `HIST-9AF-Q${String(i + 1).padStart(3, '0')}`,
            type: 'QCM',
            difficulty: 'moyen',
            taxonomyLevel: 'connaissance',
            prompt: q.p,
            options: JSON.stringify(['A. ' + q.o[0], 'B. ' + q.o[1], 'C. ' + q.o[2], 'D. ' + q.o[3]]),
            correctAnswer: q.a,
            explanation: q.e,
            points: 2,
            estimatedSeconds: 60,
            levelId: level9AF.id,
            subjectId: histSubject.id,
            sourceId: source.id,
            status: 'VALIDATED',
            language: 'fr',
          },
        })
      }
      console.log(`  ✓ ${QUESTIONS_9AF_HIST.length} questions Histoire 9e AF créées`)
    } else {
      console.log(`  ⏭ ${existing} questions Histoire 9e AF déjà existantes`)
    }
  }

  // 3. Créer un examen Histoire 9e AF
  if (level9AF && histSubject) {
    const existingExam = await db.exam.findUnique({ where: { code: 'EXAM-HIST-9AF-SIMULATION' } })
    if (!existingExam) {
      const exam = await db.exam.create({
        data: {
          code: 'EXAM-HIST-9AF-SIMULATION',
          title: 'Simulation Examen — Histoire 9e AF (Révolution haïtienne)',
          description: 'SIMULATION d\'examen sur l\'histoire d\'Haïti, de la colonisation à l\'indépendance. Non-officiel — pas une prédiction de l\'examen officiel.',
          levelId: level9AF.id,
          subjectId: histSubject.id,
          examType: 'SIMULATION_OFFICIEL',
          mode: 'STRICT',
          durationMin: 90,
          totalPoints: 100,
          passingScore: 50,
          status: 'published',
        },
      })
      const questions = await db.question.findMany({
        where: { code: { startsWith: 'HIST-9AF-Q' } },
        orderBy: { code: 'asc' },
      })
      for (let i = 0; i < questions.length; i++) {
        await db.examQuestion.create({
          data: {
            examId: exam.id,
            questionId: questions[i].id,
            order: i + 1,
            points: Math.round((100 / questions.length) * 100) / 100,
          },
        })
      }
      console.log(`  ✓ Examen Histoire 9e AF créé (${questions.length} questions)`)
    }
  }

  // 4. Assigner un enfant au parent demo
  const parentUser = await db.user.findUnique({
    where: { email: 'parent@demo.ht' },
    include: { parent: true },
  })
  const studentUser = await db.user.findUnique({
    where: { email: 'eleve@demo.ht' },
    include: { student: true },
  })

  if (parentUser?.parent && studentUser?.student) {
    const currentIds: string[] = JSON.parse(parentUser.parent.studentIds || '[]')
    if (!currentIds.includes(studentUser.student.id)) {
      currentIds.push(studentUser.student.id)
      await db.parent.update({
        where: { id: parentUser.parent.id },
        data: { studentIds: JSON.stringify(currentIds) },
      })
      console.log('  ✓ Parent demo lié à l\'élève demo')
    }
  }

  // 5. Créer un enseignant demo avec matières et classes
  const teacherUser = await db.user.findUnique({
    where: { email: 'prof@demo.ht' },
    include: { teacher: true },
  })
  if (teacherUser?.teacher) {
    const mathSubject = await db.subject.findUnique({ where: { code: 'MATH' } })
    const level1AF = await db.level.findUnique({ where: { code: '1AF' } })
    const level9AF = await db.level.findUnique({ where: { code: '9AF' } })
    
    if (mathSubject) {
      await db.teacher.update({
        where: { id: teacherUser.teacher.id },
        data: {
          subjectIds: JSON.stringify(['MATH']),
        },
      })
      if (level1AF && level9AF) {
        const existingAssignment1 = await db.teacherAssignment.findFirst({
          where: {
            teacherId: teacherUser.teacher.id,
            subjectId: mathSubject.id,
            schoolYear: '2025-2026',
          },
        })
        if (!existingAssignment1) {
          await db.teacherAssignment.create({
            data: {
              teacherId: teacherUser.teacher.id,
              subjectId: mathSubject.id,
              schoolYear: '2025-2026',
            },
          })
          console.log('  ✓ Enseignant demo assigné à Mathématiques')
        }
      }
    }
  }

  // 6. Créer quelques grades pour l'élève demo
  if (studentUser?.student) {
    const subjects = await db.subject.findMany({
      where: { code: { in: ['MATH', 'FR', 'HIST', 'KRE'] } },
    })
    const existingGrades = await db.grade.count({
      where: { studentId: studentUser.student.id },
    })
    if (existingGrades === 0) {
      for (const subject of subjects) {
        await db.grade.create({
          data: {
            studentId: studentUser.student.id,
            subjectId: subject.id,
            levelId: level1AF?.id,
            periodType: 'trimestre',
            periodLabel: 'Trimestre 1 2025-2026',
            score: Math.floor(Math.random() * 8) + 12,
            maxScore: 20,
            weight: 1,
            appreciation: ['Excellent travail', 'Bon trimestre', 'Continue tes efforts', 'Peut mieux faire'][Math.floor(Math.random() * 4)],
          },
        })
      }
      console.log('  ✓ Notes démo créées pour l\'élève')
    }
  }

  console.log('\n✅ Extension terminée avec succès!')
}

async function createCurriculum(curriculum: any) {
  const level = await db.level.findUnique({ where: { code: curriculum.levelCode } })
  const subject = await db.subject.findUnique({ where: { code: curriculum.subjectCode } })
  if (!level || !subject) {
    console.log(`  ⚠ Niveau ou matière introuvable: ${curriculum.levelCode}/${curriculum.subjectCode}`)
    return
  }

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
            estimatedMinutes: l.estimatedMinutes || 30,
            difficulty: l.difficulty || 'moyen',
            status: 'published',
          },
        })
      }
    }
  }
  console.log(`  ✓ Curriculum ${curriculum.levelCode}/${curriculum.subjectCode} créé`)
}

main()
  .catch((e) => {
    console.error('❌ Erreur:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
