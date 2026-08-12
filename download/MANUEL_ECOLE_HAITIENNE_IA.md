# 📚 LIVRE DE L'ÉCOLE HAÏTIENNE IA
## Manuel complet d'installation et d'utilisation

### *Liv Ekòl Ayisyèn IA — Manyèl enstale ak itilize konplè*

---

**Version 1.0 — Août 2026**
**École Haïtienne IA — "Apprendre. Comprendre. Réussir."**
**"Aprann. Konprann. Reisi."**

---

# 🇫🇷 PARTIE FRANÇAISE

---

## TABLE DES MATIÈRES — Tablo Matyè

1. [Introduction](#1-introduction)
2. [Ce qu'est l'École Haïtienne IA](#2-ce-quest-lécole-haïtienne-ia)
3. [Installation sur PC (hors ligne)](#3-installation-sur-pc-hors-ligne)
4. [Installation Cloud (en ligne)](#4-installation-cloud-en-ligne)
5. [Installation sur Android](#5-installation-sur-android)
6. [Installation sur iPhone](#6-installation-sur-iphone)
7. [Créer un compte](#7-créer-un-compte)
8. [Se connecter](#8-se-connecter)
9. [Tableau de bord élève](#9-tableau-de-bord-élève)
10. [Explorer les cours](#10-explorer-les-cours)
11. [Lire une leçon](#11-lire-une-leçon)
12. [Le Professeur IA](#12-le-professeur-ia)
13. [L'IA Vocale](#13-lia-vocale)
14. [Passer un examen](#14-passer-un-examen)
15. [Mode Examen Surveillé](#15-mode-examen-surveillé)
16. [Académie de Philosophie](#16-académie-de-philosophie)
17. [Test de positionnement](#17-test-de-positionnement)
18. [Bulletins scolaires](#18-bulletins-scolaires)
19. [Annonces](#19-annonces)
20. [Devoirs](#20-devoirs)
21. [Emploi du temps](#21-emploi-du-temps)
22. [Calendrier scolaire](#22-calendrier-scolaire)
23. [Bibliothèque](#23-bibliothèque)
24. [Notes et évaluations](#24-notes-et-évaluations)
25. [Présences et absences](#25-présences-et-absences)
26. [Discipline](#26-discipline)
27. [Espace Parent](#27-espace-parent)
28. [Espace enseignant](#28-espace-enseignant)
29. [Espace administrateur](#29-espace-administrateur)
30. [Recherche globale](#30-recherche-globale)
31. [Notifications Push](#31-notifications-push)
32. [Abonnements et paiement](#32-abonnements-et-paiement)
33. [RAG — Documents MENFP](#33-rag--documents-menfp)
34. [Upload PDF avec OCR](#34-upload-pdf-avec-ocr)
35. [Génération de questions par IA](#35-génération-de-questions-par-ia)
36. [Profil et paramètres](#36-profil-et-paramètres)
37. [Aide et FAQ](#37-aide-et-faq)
38. [Dépannage](#38-dépannage)
39. [Sécurité](#39-sécurité)
40. [Glossaire](#40-glossaire)

---

## 1. Introduction

Bienvenue dans le livre officiel de l'**École Haïtienne IA** !

Ce livre est votre guide complet pour installer, configurer et utiliser la plateforme pédagogique haïtienne assistée par intelligence artificielle. Que vous soyez élève, parent, enseignant ou administrateur, vous trouverez ici toutes les informations nécessaires pour tirer le meilleur parti de cette école numérique.

L'École Haïtienne IA a été conçue pour les élèves haïtiens, du **1re année fondamentale** jusqu'à la **NS4 / Philosophie**. Elle offre des cours, des professeurs IA, des examens, des bulletins, et bien plus encore — le tout adapté au contexte haïtien.

### Pourquoi ce livre existe

Ce livre a été créé pour répondre à toutes vos questions :

- **Comment installer** l'application sur PC, Android, iPhone
- **Comment créer un compte** et se connecter
- **Comment utiliser** chaque fonctionnalité
- **Comment configurer** les paiements, les notifications, la voix
- **Comment résoudre** les problèmes courants
- **Comment administrer** l'école (pour les directeurs)

### À qui s'adresse ce livre

| Personne | Sections prioritaires |
|----------|----------------------|
| **Élève** | 7-18, 31, 37 |
| **Parent** | 7, 8, 27, 37 |
| **Enseignant** | 7, 8, 28, 35, 37 |
| **Administrateur / Directeur** | 3-4, 29, 32-35, 37-39 |
| **Technicien informatique** | 3-6, 32-34, 38-39 |

---

## 2. Ce qu'est l'École Haïtienne IA

### Définition

L'École Haïtienne IA est une **plateforme éducative numérique** qui combine :

1. **Un curriculum scolaire haïtien** — du 1re AF à la NS4/Philosophie
2. **Des professeurs IA** — un par matière, qui expliquent, guident et corrigent
3. **Une banque de questions** — pour les exercices et examens
4. **Un générateur d'examens** — avec mode normal et mode surveillé
5. **Un système de bulletins** — avec notes, appréciations et recommandations IA
6. **Des espaces dédiés** — élève, parent, enseignant, administrateur

### Les niveaux couverts

| Cycle | Niveaux |
|-------|---------|
| **Fondamental** | 1re AF, 2e AF, 3e AF, 4e AF, 5e AF, 6e AF, 7e AF, 8e AF, 9e AF |
| **Nouveau Secondaire** | NS1, NS2, NS3, NS4 |
| **Philosophie** | NS4 / Philosophie (Baccalauréat) |

### Les matières disponibles

Mathématiques, Français, Kreyòl Ayisyen, Histoire, Géographie, Sciences, Physique, Chimie, Biologie, Anglais, Philosophie, Éducation à la Citoyenneté, Informatique, Éducation Artistique, Éducation Physique.

### Les langues

La plateforme fonctionne en **3 langues** :
- 🇫🇷 **Français** (prioritaire)
- 🇭🇹 **Kreyòl Ayisyen** (prioritaire)
- 🇬🇧 **Anglais**

### Caractéristiques techniques

- **Application web** : Next.js 16 (responsive PC + tablette + téléphone)
- **Application mobile** : React Native (Android + iPhone)
- **PWA installable** : fonctionne hors ligne pour les cours consultés
- **Base de données** : SQLite (local) ou PostgreSQL (cloud)
- **IA** : Modèles de langage avancés (GLM-4)
- **Paiement** : Stripe, NatCash, MonCash, et plus

---

## 3. Installation sur PC (hors ligne)

### Pour qui ?

Cette installation est idéale pour :
- Les **écoles** qui veulent un serveur local
- Les **régions** avec connexion Internet limitée
- Les **utilisateurs** qui veulent une version 100% hors ligne

### Prérequis

| Élément | Minimum requis |
|---------|---------------|
| Système | Windows 10+, macOS 11+, ou Linux Ubuntu 20.04+ |
| RAM | 4 Go (8 Go recommandé) |
| Disque | 2 Go libres |
| Node.js | Version 20 ou supérieure |
| Bun | Gestionnaire de paquets (npm alternatif) |

### Étape 1 : Installer Node.js

1. Allez sur https://nodejs.org
2. Téléchargez la version **LTS** (Long Term Support)
3. Installez en suivant les instructions
4. Vérifiez dans un terminal :
   ```bash
   node --version
   # Doit afficher v20.x.x ou supérieur
   ```

### Étape 2 : Installer Bun

Bun est un gestionnaire de paquets rapide qui remplace npm.

**Sur Linux / macOS :**
```bash
curl -fsSL https://bun.sh/install | bash
```

**Sur Windows :**
```powershell
powershell -c "irm bun.sh/install.ps1|iex"
```

Vérifiez :
```bash
bun --version
# Doit afficher 1.x.x
```

### Étape 3 : Télécharger le projet

Si vous avez reçu le projet sous forme de fichier ZIP :
1. Décompressez-le dans un dossier (ex: `C:\ecole-haitienne-ia` ou `/home/user/ecole`)
2. Ouvrez un terminal dans ce dossier

Si vous avez accès au code source via Git :
```bash
git clone <url-du-projet>
cd ecole-haitienne-ia
```

### Étape 4 : Installer les dépendances

Dans le terminal, à la racine du projet :
```bash
bun install
```

Cette commande télécharge tous les paquets nécessaires. Cela peut prendre 2 à 5 minutes.

### Étape 5 : Configurer la base de données

Créez un fichier `.env` à la racine du projet avec ce contenu :

```bash
DATABASE_URL="file:./db/custom.db"
JWT_SECRET="changez-ce-secret-pour-une-longue-chaine-aleatoire-en-production"
```

**Important** : Remplacez `changez-ce-secret...` par une vraie chaîne aléatoire d'au moins 32 caractères. Par exemple : `mon-ecole-haitienne-2026-secret-jwt-très-sécurisé`.

### Étape 6 : Créer la base de données

```bash
bun run db:push
```

Cette commande crée toutes les tables nécessaires dans le fichier SQLite.

### Étape 7 : Charger les données initiales

```bash
# Données de base (niveaux, matières, professeurs IA, cours, questions)
bun run scripts/seed.ts

# Programmes haïtiens étendus (Histoire, Géo, Kreyòl, Philo)
bun run scripts/seed-extension.ts

# Plus de contenu (Français 1re AF, Sciences 9e AF, documents RAG MENFP)
bun run scripts/seed-extension-2.ts

# Données école (annonces, calendrier, bibliothèque, devoirs)
bun run scripts/seed-school.ts

# Indexation des documents RAG MENFP
bun run scripts/seed-rag.ts
```

### Étape 8 : Démarrer le serveur

```bash
bun run dev
```

Vous devriez voir :
```
▲ Next.js 16.1.3 (Turbopack)
- Local: http://localhost:3000
✓ Ready in xxxms
```

### Étape 9 : Ouvrir l'application

Ouvrez votre navigateur (Chrome, Firefox, Edge) et allez à :
```
http://localhost:3000
```

### Étape 10 : Se connecter avec un compte de démonstration

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Élève | eleve@demo.ht | demo123 |
| Parent | parent@demo.ht | demo123 |
| Enseignant | prof@demo.ht | demo123 |
| Admin | admin@demo.ht | demo123 |
| Super Admin | super@demo.ht | demo123 |

### Sauvegarde de la base de données

La base de données est un **fichier unique** : `db/custom.db`

Pour **sauvegarder** :
- Copiez ce fichier sur un disque externe ou cloud

Pour **restaurer** :
- Remplacez le fichier existant par votre sauvegarde

Pour **partager entre plusieurs PC** :
- Placez le fichier sur un disque réseau partagé

---

## 4. Installation Cloud (en ligne)

### Pour qui ?

- Les écoles qui veulent un accès multi-appareils
- Les élèves qui veulent étudier depuis chez eux
- Les organisations qui veulent une solution scalable

### Option A : Vercel + Supabase (Recommandé, gratuit)

#### Étape 1 : Créer un compte Supabase

1. Allez sur https://supabase.com
2. Créez un compte gratuit
3. Créez un nouveau projet
4. Notez l'URL de connexion : `postgresql://user:password@host:5432/dbname`

#### Étape 2 : Modifier le schéma Prisma

Dans le fichier `prisma/schema.prisma`, changez :

```prisma
datasource db {
  provider = "postgresql"  // était "sqlite"
  url      = env("DATABASE_URL")
}
```

#### Étape 3 : Configurer les variables

Dans le fichier `.env` :
```bash
DATABASE_URL="postgresql://user:password@host:5432/dbname"
JWT_SECRET="votre-secret-jwt-tres-long"
```

#### Étape 4 : Pousser le schéma

```bash
bun run db:push
bun run scripts/seed.ts
bun run scripts/seed-extension.ts
bun run scripts/seed-extension-2.ts
bun run scripts/seed-school.ts
bun run scripts/seed-rag.ts
```

#### Étape 5 : Déployer sur Vercel

1. Poussez votre code sur GitHub
2. Allez sur https://vercel.com
3. Importez votre repository
4. Ajoutez les variables d'environnement :
   - `DATABASE_URL`
   - `JWT_SECRET`
5. Cliquez sur "Deploy"
6. Votre application est en ligne sur `https://votre-projet.vercel.app`

### Option B : Railway

1. Allez sur https://railway.app
2. Créez un compte
3. "New Project" → "Deploy from GitHub repo"
4. Ajoutez une base PostgreSQL
5. Configurez les variables
6. Déployez

### Option C : Render

1. Allez sur https://render.com
2. Créez un compte
3. "New Web Service" → connectez votre repo
4. Ajoutez une base PostgreSQL
5. Configurez les variables
6. Déployez

### Limites des plans gratuits

| Plateforme | Limite | Élèves recommandés |
|-----------|--------|-------------------|
| Vercel + Supabase | 500 Mo DB, 100 GB trafic | ~5 000 |
| Railway | 500 heures/mois | ~1 000 |
| Render | Mise en veille après inactivité | ~500 |

---

## 5. Installation sur Android

### Méthode 1 : PWA (la plus simple)

L'application web est une **PWA** (Progressive Web App). Elle peut être installée comme une application native.

1. Ouvrez **Chrome** sur votre Android
2. Allez sur l'URL de l'application (ex: `http://localhost:3000` ou votre URL cloud)
3. Appuyez sur le **menu** (⋮ en haut à droite)
4. Sélectionnez **"Ajouter à l'écran d'accueil"**
5. Confirmez en appuyant sur **"Ajouter"**
6. Une icône apparaît sur votre écran d'accueil
7. L'application s'ouvre en plein écran, comme une app native

### Méthode 2 : Application native React Native

Si vous avez le code source de l'application mobile :

```bash
cd mobile-app
npm install
npx expo start
```

Puis scannez le QR code avec l'application **Expo Go** sur votre Android.

### Fonctionnement hors ligne

Une fois installée, l'application PWA :
- ✅ **Fonctionne hors ligne** pour les cours déjà consultés
- ✅ **Met en cache** les ressources statiques
- ❌ **Nécessite une connexion** pour les examens et le professeur IA

---

## 6. Installation sur iPhone

### Méthode : Safari + PWA

1. Ouvrez **Safari** sur votre iPhone
2. Allez sur l'URL de l'application
3. Appuyez sur le bouton **Partager** (⬆️ en bas)
4. Sélectionnez **"Sur l'écran d'accueil"**
5. Donnez un nom (ex: "École IA")
6. Appuyez sur **"Ajouter"**
7. L'icône apparaît sur votre écran d'accueil

### Notes importantes pour iPhone

- L'application fonctionne sur **iOS 14+**
- La **synthèse vocale** (lecture à voix haute) fonctionne sur Safari
- La **reconnaissance vocale** (parler au professeur IA) nécessite Safari récent
- Les **notifications push** fonctionnent sur iOS 16.4+

---

## 7. Créer un compte

### Étape par étape

1. Sur la page d'accueil, cliquez sur **"Créer un compte"**
2. Remplissez le formulaire :
   - **Prénom** : votre prénom
   - **Nom** : votre nom de famille
   - **Email** : une adresse email valide
   - **Mot de passe** : au moins 6 caractères
   - **Je suis...** : choisissez votre rôle
3. Cliquez sur **"Créer un compte"**

### Les rôles disponibles

| Rôle | Description | Accès |
|------|-------------|-------|
| **Élève** | Étudiant qui suit les cours | Cours, examens, prof IA, notes, bulletin |
| **Parent** | Parent d'élève | Progression des enfants, notes, bulletins |
| **Enseignant** | Professeur de l'école | Classes, créer examens, valider questions, saisir notes |
| **Administrateur** | Direction de l'école | Tout, incluant gestion utilisateurs, RAG, paiements |

### Important

- **Élèves** : vous pouvez créer votre propre compte
- **Parents** : un administrateur doit lier votre compte à vos enfants
- **Enseignants** : un administrateur doit vous assigner des classes et matières
- **Administrateurs** : créés par un Super Admin

---

## 8. Se connecter

1. Sur la page d'accueil, cliquez sur **"Se connecter"**
2. Entrez votre **email** et **mot de passe**
3. Cliquez sur **"Se connecter"**
4. Vous êtes redirigé vers votre tableau de bord selon votre rôle

### Mot de passe oublié

Contactez l'administrateur de votre école. Il peut réinitialiser votre mot de passe.

### Sécurité

- **Ne partagez jamais** votre mot de passe
- **Déconnectez-vous** sur les ordinateurs partagés
- Le système utilise un **chiffrement sécurisé** (bcrypt + JWT)

---

## 9. Tableau de bord élève

Après connexion en tant qu'élève, vous arrivez sur votre tableau de bord.

### Ce que vous voyez

1. **Message de bienvenue** : "Bonjour, [Prénom] 👋"
2. **Statistiques** :
   - Leçons commencées
   - Leçons terminées
   - Examens passés
   - Moyenne des examens
3. **Actions rapides** :
   - Continuer les cours
   - Parler au professeur IA
   - Préparer un examen
4. **Plan d'apprentissage** : vos tâches du jour
5. **Progression par matière** : barres de progression

### Comment l'utiliser

- Cliquez sur **"Continuer"** pour reprendre une leçon
- Cliquez sur **"Demander au Professeur IA"** pour poser une question
- Cliquez sur **"Passer un examen"** pour vous entraîner

---

## 10. Explorer les cours

### Accéder aux cours

1. Cliquez sur **"Cours"** dans le menu
2. Vous voyez deux filtres : **Niveau** et **Matière**

### Changer de niveau

Cliquez sur le menu déroulant **"Niveau scolaire"** et choisissez :
- 1re AF, 2e AF, ..., 9e AF, NS1, NS2, NS3, NS4

### Changer de matière

Cliquez sur le menu déroulant **"Matière"** et choisissez :
- ➗ Mathématiques
- 📖 Français
- 🇭🇹 Kreyòl
- 🏛️ Histoire
- 🌍 Géographie
- 🔬 Sciences
- 💭 Philosophie (NS4)

### Structure des cours

Les cours sont organisés ainsi :

```
Niveau (ex: 1re AF)
  └── Matière (ex: Mathématiques)
      └── Unité 1 — Les nombres de 0 à 10
          └── Chapitre 1 — Compter de 0 à 5
              ├── Leçon 1 — Le nombre 0
              ├── Leçon 2 — Le nombre 1
              └── Leçon 3 — Les nombres 2, 3, 4, 5
```

Cliquez sur une **unité** pour la déplier, puis sur une **leçon** pour l'ouvrir.

---

## 11. Lire une leçon

### Ouvrir une leçon

Cliquez sur le titre de la leçon dans la liste.

### Contenu d'une leçon

Chaque leçon contient :
- **Titre** et titre en kreyòl
- **Difficulté** (très facile, facile, moyen, difficile)
- **Durée estimée** en minutes
- **Contenu** : texte formaté avec exemples, tableaux, listes
- **Exercices** intégrés

### Actions disponibles

- **← Précédent** : aller à la leçon précédente
- **Demander au Professeur IA** : poser une question sur la leçon
- **Suivant →** : aller à la leçon suivante
- **Passer un examen** : tester vos connaissances

### Mode hors ligne

Les leçons que vous avez déjà consultées sont **mises en cache** par le service worker. Vous pouvez les relire sans connexion Internet.

---

## 12. Le Professeur IA

### Qu'est-ce que le Professeur IA ?

Le Professeur IA est un assistant intelligent qui :
- **Explique** les concepts difficiles
- **Guide** l'élève par questions progressives
- **Corrige** les erreurs avec bienveillance
- **S'adapte** au niveau de l'élève
- **Utilise des exemples haïtiens** (gourdes, mangues, communes)

### Les 7 professeurs IA

| Code | Matière | Nom | Icône |
|------|---------|-----|-------|
| MATH | Mathématiques | Prof. Marc Mathieu | ➗ |
| FR | Français | Prof. Claire Fontaine | 📖 |
| KRE | Kreyòl | Prof. Kétia Kreyòl | 🇭🇹 |
| HIST | Histoire | Prof. Henri Historien | 🏛️ |
| GEO | Géographie | Prof. Gisèle Géografo | 🌍 |
| SCI | Sciences | Prof. Samuel Science | 🔬 |
| PHILO | Philosophie | Prof. Philippe Philosophe | 💭 |

### Comment utiliser le Professeur IA

1. Cliquez sur **"Prof IA"** dans le menu
2. Sélectionnez un professeur (cliquez sur son nom)
3. Tapez votre question dans la zone de texte
4. Appuyez sur **Entrée** ou cliquez sur le bouton **Envoyer** (➤)
5. Le professeur répond

### Bonnes pratiques

- **Soyez précis** : "Comment simplifier la fraction 12/18 ?" est mieux que "Aide-moi en math"
- **Posez des questions de suivi** : si la réponse n'est pas claire, demandez des précisions
- **Le professeur ne donne pas toujours la réponse** : il guide pour que vous trouviez par vous-même
- **Utilisez le mode voix** pour parler au professeur (voir section 13)

### Mode Apprentissage vs Mode Examen

- **Mode Apprentissage** (par défaut) : le professeur peut donner des indices, expliquer
- **Mode Examen** : le professeur ne donne aucune aide, les réponses sont verrouillées

### RAG — Sources officielles

Le professeur IA peut consulter les **documents MENFP** indexés dans le système :
- Programmes officiels
- Anciens examens
- Documents pédagogiques

Quand il utilise une source, il l'indique : "Selon le programme officiel MENFP..."

---

## 13. L'IA Vocale

### Qu'est-ce que l'IA Vocale ?

L'IA Vocale vous permet de :
- **Parler** au professeur IA au lieu d'écrire
- **Écouter** les réponses du professeur à voix haute
- **Dicter** vos dissertations

### Accéder à l'IA Vocale

1. Connectez-vous en tant qu'élève
2. Cliquez sur **"Voix"** dans le menu (ou via le menu "Plus")

### Comment utiliser

1. **Choisissez un professeur** (Math, FR, Histoire, etc.)
2. **Cliquez sur le micro** 🎤 pour parler
3. Le navigateur demande l'autorisation du micro — **acceptez**
4. **Parlez** votre question
5. Votre voix est **transcrite** en texte
6. Cliquez sur **"Demander au Prof IA"**
7. La réponse est **lue à voix haute** automatiquement

### Boutons disponibles

- 🎤 **Parler** : démarrer la reconnaissance vocale
- ⏹ **Arrêter** : arrêter d'enregistrer
- 🔊 **Écouter** : relire la dernière réponse
- ⏹ **Stop** : arrêter la lecture

### Compatibilité

| Navigateur | Reconnaissance vocale | Synthèse vocale |
|-----------|----------------------|-----------------|
| Chrome (Android/Desktop) | ✅ | ✅ |
| Edge | ✅ | ✅ |
| Safari (iOS 14+) | ✅ | ✅ |
| Firefox | ❌ | ✅ |

---

## 14. Passer un examen

### Accéder aux examens

1. Cliquez sur **"Examens"** dans le menu
2. Choisissez un niveau : **1re AF Math** ou **9e AF Math**

### Types d'examens

| Type | Description |
|------|-------------|
| **Trimestriel** | Examen de fin de trimestre |
| **Chapitre** | Examen sur un chapitre spécifique |
| **Simulation Officiel** | Simulation alignée sur l'examen officiel (NE PAS confondre avec l'examen réel) |

### Déroulement d'un examen

1. Cliquez sur **"Commencer"**
2. L'examen démarre avec un **chronomètre**
3. Pour chaque question :
   - Lisez la question
   - Choisissez une réponse (A, B, C, ou D)
   - Cliquez sur **"Suivant →"**
4. Vous pouvez **naviguer** entre les questions avec la palette en bas
5. À la fin, cliquez sur **"Soumettre l'examen"**

### Pendant l'examen

- **Mode Strict** : aucune aide disponible, pas de correction pendant l'examen
- **Chronomètre** : le temps restant s'affiche en haut
- **Navigation** : utilisez les boutons ou la palette de numéros
- **Réponses enregistrées** : les questions répondues sont marquées

### Après l'examen

Vous recevez :
1. **Score** : votre pourcentage (ex: 75%)
2. **Points** : ex: 75/100
3. **Statut** : Réussi (≥50%) ou Échec (<50%)
4. **Correction détaillée** : chaque question avec la bonne réponse et l'explication
5. **Analyse IA** :
   - ✓ Forces : ce que vous avez bien fait
   - ! Faiblesses : ce qu'il faut améliorer
   - 📋 Plan de révision personnalisé

---

## 15. Mode Examen Surveillé

### Qu'est-ce que le Mode Surveillé ?

Le Mode Surveillé est un examen **anti-triche** qui :
- Active votre **webcam** pendant l'examen
- Détecte les **changements d'onglet**
- Bloque le **copier-coller**
- Vérifie le **plein écran**
- Prend des **snapshots** périodiques de votre visage

### Quand l'utiliser ?

- Examens officiels blancs
- Préparation au Baccalauréat
- 9e AF examen national
- Toute évaluation où l'intégrité est cruciale

### Comment démarrer

1. Allez dans **"Examens"**
2. Sur la carte de l'examen, cliquez sur **"Mode Surveillé"** (au lieu de "Commencer")
3. Lisez les **règles de surveillance**
4. Cliquez sur **"Accepter et démarrer la surveillance"**

### Étapes de configuration

1. **Autoriser la webcam** : le navigateur demande l'accès — acceptez
2. **Vérifier la webcam** : votre visage doit être visible dans la petite vidéo
3. **Activer le plein écran** : cliquez sur "Démarrer l'examen en plein écran"

### Pendant l'examen surveillé

- **Bannière de surveillance** en haut (verte = OK, orange = warning, rouge = violation)
- **Compteur de violations** : affiche le nombre de tricheries détectées
- **Preview webcam** en bas à droite
- **Avertissements** : si vous changez d'onglet, un message apparaît

### Violations détectées

| Type | Description |
|------|-------------|
| `tab_switch` | Changement d'onglet |
| `window_blur` | Fenêtre perd le focus |
| `copy` | Tentative de copie (Ctrl+C) |
| `paste` | Tentative de collage (Ctrl+V) |
| `right_click` | Clic droit |
| `fullscreen_exit` | Sortie du plein écran |
| `webcam_off` | Webcam couverte ou visage non détecté |

### Conséquences

- **5 violations** → examen signalé (flagged)
- **10 violations** → examen **terminé automatiquement**

---

## 16. Académie de Philosophie

### Qu'est-ce que c'est ?

L'Académie de Philosophie est un module spécial pour les élèves de **NS4** (Baccalauréat) qui préparent l'épreuve de dissertation philosophique.

### Accéder à l'Académie

Cliquez sur **"Académie de Philosophie"** dans le menu (ou via "Philo" dans la barre de navigation).

### Sujets de dissertation

Vous pouvez :
1. **Choisir un sujet prédéfini** parmi 6 sujets classiques
2. **Générer un sujet avec l'IA** : cliquez sur "Générer 3 nouveaux sujets avec l'IA"

### Exemples de sujets

- La liberté consiste-t-elle à faire ce que l'on veut ?
- La science nous permet-elle de tout connaître ?
- Peut-on être juste sans être libre ?
- La vérité dépend-elle de l'opinion ?
- Le travail nous libère-t-il ?
- La conscience est-elle une malédiction ?

### Rédiger une dissertation

1. Sélectionnez un sujet
2. Écrivez votre dissertation dans la zone de texte
3. Structure recommandée :
   - **Introduction** : amorce, définition, problématique, plan
   - **Développement** : thèse, antithèse, synthèse avec exemples et références
   - **Conclusion** : bilan, ouverture

### Évaluation IA

Cliquez sur **"Évaluer ma dissertation"**. L'IA note sur 7 critères :

| Critère | Points |
|---------|--------|
| Problématisation | /20 |
| Plan | /20 |
| Argumentation | /20 |
| Exemples/Références | /20 |
| Conclusion | /20 |
| Style | /20 |
| Compréhension philosophique | /20 |

Vous recevez aussi :
- ✓ **Points forts**
- → **À améliorer**
- 💡 **Feedback global**

### Méthode de la dissertation

L'onglet "Méthode" en bas de page explique :
1. L'introduction (amorce, définition, problématique, plan)
2. Le développement (thèse, antithèse, synthèse)
3. La conclusion (bilan, ouverture)

### Références philosophiques

L'IA connaît : Platon, Aristote, Descartes, Kant, Hegel, Marx, Nietzsche, Husserl, Heidegger, Sartre, Levinas, et les philosophes haïtiens Anténor Firmin et Jean Price-Mars.

---

## 17. Test de positionnement

### Qu'est-ce que c'est ?

Le test de positionnement évalue vos compétences avant de commencer un niveau. Il identifie vos forces et faiblesses pour créer un **plan de révision personnalisé**.

### Accéder au test

1. Sur la page d'accueil, cliquez sur **"Commencer un test de positionnement"**
2. Ou via le menu "Plus" → "Test de positionnement"

### Comment ça marche

1. **Choisissez une matière** : Math, Français, ou Histoire
2. **Sélectionnez une compétence** : ex: Fractions, Géométrie, Équations
3. Cliquez sur **"Démarrer"**
4. Répondez aux questions
5. À la fin, vous recevez un **diagnostic** :
   - Pourcentage de réussite
   - Forces identifiées
   - Points à renforcer
   - Plan de révision ciblé

---

## 18. Bulletins scolaires

### Qu'est-ce que c'est ?

Le bulletin scolaire est un document officiel qui récapitule vos notes par matière pour une période donnée (trimestre, semestre, année).

### Accéder au bulletin

**Élèves** :
1. Allez dans votre tableau de bord
2. Cliquez sur "Bulletin" (via le menu "Plus")

**Parents** :
1. Allez dans "Espace Parent"
2. Sélectionnez votre enfant
3. Cliquez sur "Bulletin"

### Contenu du bulletin

- **En-tête** : nom de l'école, année scolaire
- **Informations élève** : nom, prénom, matricule, classe
- **Tableau de notes** par matière :
  - Moyenne /20
  - Moyenne en %
  - Appréciation (Excellent, Très bien, Bien, etc.)
- **Moyenne générale**
- **Statistiques** : moyenne examens, absences, retards, progression
- **Recommandations IA** : conseils personnalisés
- **Signatures** : Directeur, Enseignant, Parent

### Imprimer / Exporter PDF

1. Ouvrez le bulletin
2. Cliquez sur **"Imprimer / PDF"**
3. Dans la boîte de dialogue d'impression :
   - Choisissez "Enregistrer au format PDF"
   - Ou choisissez votre imprimante
4. Le bulletin est formaté en **A4** avec un style propre à l'impression

---

## 19. Annonces

### Qu'est-ce que c'est ?

Les annonces sont les communications officielles de l'école : informations importantes, événements, rappels, urgences.

### Accéder aux annonces

Cliquez sur **"Annonces"** dans le menu "Plus".

### Lire une annonce

- Les annonces **non lues** ont un point vert 🟢
- Les annonces **épinglées** 📌 restent en haut
- Les **badges de priorité** indiquent l'urgence : Normal, Haute, Urgente
- Cliquez sur une annonce pour la marquer comme lue

### Créer une annonce (admin/teacher)

1. Cliquez sur **"Nouvelle annonce"**
2. Remplissez :
   - **Titre**
   - **Contenu**
   - **Audience** : Tous, Élèves, Parents, Enseignants
   - **Priorité** : Basse, Normale, Haute, Urgente
3. Cliquez sur **"Publier"**

---

## 20. Devoirs

### Qu'est-ce que c'est ?

Les devoirs sont les travaux assignés par les enseignants : exercices, projets, lectures, rédactions.

### Accéder aux devoirs

Cliquez sur **"Devoirs"** dans le menu "Plus".

### Lire un devoir

Chaque devoir affiche :
- **Type** : homework, project, reading, exercise, essay
- **Difficulté** : easy, normal, hard
- **Matière**
- **Description**
- **Date limite** (en rouge si en retard)
- **Durée estimée**

### Soumettre un devoir (élève)

1. Cliquez sur **"Soumettre"**
2. Tapez votre réponse dans la boîte de dialogue
3. Confirmez

### Créer un devoir (enseignant)

Via l'API `/api/homework` (méthode POST) avec : title, description, subjectId, dueAt, etc.

---

## 21. Emploi du temps

### Accéder à l'emploi du temps

Cliquez sur **"Emploi du temps"** dans le menu "Plus".

### Lire l'emploi du temps

L'emploi du temps s'affiche en **grille hebdomadaire** :
- **Colonnes** : Lundi à Samedi
- **Lignes** : créneaux horaires
- Chaque cours affiche :
  - Heure (ex: 08:00 - 09:30)
  - Matière
  - Salle (ex: Salle 101)
  - Enseignant

---

## 22. Calendrier scolaire

### Accéder au calendrier

Cliquez sur **"Calendrier"** dans le menu "Plus".

### Navigation

- **←** : mois précédent
- **Aujourd'hui** : revenir au mois actuel
- **→** : mois suivant

### Types d'événements

| Type | Couleur | Description |
|------|---------|-------------|
| Événement | Vert | Rentrée, fin d'année |
| Férié | Rouge | Vertières, Indépendance, Fête du Drapeau |
| Examen | Orange | Examens trimestriels |
| Réunion | Bleu | Réunion parents-professeurs |
| Vacances | Violet | Noël, Carnaval, Pâques |

### Événements démo inclus

- Rentrée scolaire (1 septembre)
- Fête de la Vertières (18 novembre)
- Indépendance d'Haïti (1 janvier)
- Fête du Drapeau (18 mai)
- Examens trimestriels
- Réunion parents-professeurs
- Vacances de Noël
- Carnaval
- Vacances de Pâques
- Fête du Travail (1 mai)
- Fin d'année scolaire

---

## 23. Bibliothèque

### Qu'est-ce que c'est ?

La bibliothèque contient des ressources pédagogiques : livres, vidéos, articles, documents, liens externes.

### Accéder à la bibliothèque

Cliquez sur **"Bibliothèque"** dans le menu "Plus".

### Rechercher

- **Barre de recherche** : tapez un mot-clé et appuyez sur Entrée
- **Filtres par type** : Tous, Livre, Vidéo, Article, Document, Lien, Audio

### Ouvrir une ressource

Cliquez sur **"Ouvrir"** pour accéder à la ressource (s'ouvre dans un nouvel onglet).

### Ressources démo incluses

- Gouverneurs de la Rosée (Jacques Roumain)
- Vidéo : Théorème de Pythagore
- Documentaire : Histoire d'Haïti
- Méthode de la Dissertation Philosophique
- Animation : Système digestif
- De l'égalité des races humaines (Anténor Firmin)
- Aide-mémoire Mathématiques 9e AF
- Code Noir de 1685
- Cours de Kreyòl
- Atlas d'Haïti

---

## 24. Notes et évaluations

### Accéder aux notes

Cliquez sur **"Notes"** dans le menu "Plus".

### Pour les élèves

Vous voyez vos notes dans un tableau :
- Matière
- Note (ex: 15/20)
- Période (Trimestre 1, etc.)
- Appréciation

### Pour les enseignants

1. Cliquez sur **"Ajouter"**
2. Remplissez :
   - ID élève
   - ID matière
   - Note (ex: 15)
   - Sur (ex: 20)
   - Période
   - Appréciation
3. Cliquez sur **"Enregistrer"**

---

## 25. Présences et absences

### Accéder aux présences

Cliquez sur **"Présences"** dans le menu "Plus".

### Statuts possibles

| Statut | Couleur | Icône |
|--------|---------|-------|
| Présent | Vert | ✅ |
| Absent | Rouge | ❌ |
| En retard | Orange | ⏰ |
| Excusé | Bleu | ℹ️ |

### Pour les enseignants

Via l'API `/api/attendance` (méthode POST) : studentId, date, status, notes.

---

## 26. Discipline

### Qu'est-ce que c'est ?

Le module Discipline suit le comportement des élèves : avertissements, félicitations, incidents, sanctions, récompenses.

### Accéder à la discipline

Cliquez sur **"Discipline"** dans le menu "Plus".

### Types d'enregistrements

| Type | Icône | Description |
|------|-------|-------------|
| Warning | ⚠️ | Avertissement |
| Praise | ⭐ | Félicitation |
| Incident | 🚫 | Incident reporté |
| Sanction | ⛔ | Sanction appliquée |
| Reward | 🏆 | Récompense |

### Créer un enregistrement (enseignant/admin)

Via l'API `/api/discipline` (méthode POST) : studentId, type, category, title, description, severity, sanction.

---

## 27. Espace parent

### Accéder à l'espace parent

Connectez-vous en tant que parent. Vous arrivez automatiquement sur votre espace.

### Sélectionner un enfant

Si vous avez plusieurs enfants, cliquez sur leur carte pour sélectionner.

### Ce que vous voyez

- **Statistiques** : leçons, examens, moyenne, absences
- **Examens récents** : 5 derniers examens avec score
- **Notes récentes** : 5 dernières notes
- **Actions** :
  - Bulletin (voir et imprimer)
  - Professeur IA (poser une question)
  - Cours (explorer)
  - Message à l'école

### Lier un enfant à votre compte

Contactez l'administrateur de l'école. Il peut lier votre compte parent à vos enfants via le champ `studentIds`.

---

## 28. Espace enseignant

### Accéder à l'espace enseignant

Connectez-vous en tant qu'enseignant.

### Onglet 1 : Résultats élèves

Tableau des derniers examens passés par vos élèves :
- Nom de l'élève
- Examen
- Date
- Score
- Statut (Réussi/Échec)

### Onglet 2 : Valider questions IA

Quand l'IA génère des questions, elles sont en attente de validation. Vous pouvez :
- **Valider** : la question devient disponible pour les examens
- **Rejeter** : la question est archivée

Pour chaque question, vous voyez :
- Énoncé
- Options (A, B, C, D)
- Bonne réponse (en vert)
- Explication

### Onglet 3 : Actions

- Explorer le curriculum
- Voir les examens
- Discuter avec un Prof IA
- Académie de Philosophie

---

## 29. Espace administrateur

### Accéder à l'espace admin

Connectez-vous en tant qu'admin ou super admin.

### Onglet 1 : Vue d'ensemble

Statistiques globales :
- Utilisateurs par rôle
- Questions par matière
- Total leçons, examens, tentatives

### Onglet 2 : Génération IA

Générer automatiquement des questions par IA :
1. Choisissez **niveau** et **matière**
2. Entrez le **chapitre** (ex: Fractions)
3. Choisissez **difficulté**
4. Nombre de questions (3, 5, 10, 20, 50)
5. Type (QCM, Vrai/Faux, Réponse courte)
6. Cliquez sur **"Générer"**

Les questions générées sont en statut **PENDING_REVIEW** — elles doivent être validées avant publication.

### Onglet 3 : Validation

Voir et valider les questions en attente :
- Filtre par statut (En attente, Validées, Rejetées)
- Pour chaque question : valider ✓ ou rejeter ✗

### Onglet 4 : Activité

Derniers examens passés par tous les élèves.

---

## 30. Recherche globale

### Utiliser la recherche

1. Cliquez sur l'icône **loupe** 🔍 dans le header
2. Tapez votre requête (ex: "fractions", "Toussaint", "dissertation")
3. Appuyez sur Entrée

### Résultats catégorisés

La recherche trouve dans :
- 📖 **Leçons** : titres et contenu
- 📝 **Questions** : énoncés
- 📚 **Ressources** bibliothèque : titres et descriptions
- 📢 **Annonces** : titres et contenu

Cliquez sur un résultat pour y accéder directement.

---

## 31. Notifications Push

### Activer les notifications

1. Cliquez sur **"Notifications"** dans le menu "Plus"
2. Cliquez sur **"Activer les notifications"**
3. Le navigateur demande l'autorisation — **acceptez**
4. Vous êtes abonné !

### Types de notifications

- Résultats d'examens
- Nouveaux cours publiés
- Bulletins disponibles
- Messages de l'école
- Annonces urgentes

### Tester les notifications

Sur la page Notifications, cliquez sur **"Envoyer une notification test"**.

### Diffusion (admin)

Les administrateurs peuvent envoyer une notification à tous les utilisateurs :
1. Page Notifications → section "Diffusion"
2. Entrez titre et message
3. Cliquez sur **"Diffuser"**

### Configuration serveur (admin)

Pour activer les notifications push, l'admin doit :
1. Générer les clés VAPID :
   ```bash
   npx web-push generate-vapid-keys
   ```
2. Ajouter dans `.env` :
   ```
   NEXT_PUBLIC_VAPID_PUBLIC_KEY="..."
   VAPID_PRIVATE_KEY="..."
   ```

---

## 32. Abonnements et paiement

### Les plans disponibles

| Plan | Prix HTG | Prix USD | Pour qui ? |
|------|---------|---------|------------|
| Élève Gratuit | 0 | 0 | Élève individuel |
| Premium Mensuel | 500/mois | 5/mois | Élève premium |
| Premium Annuel | 5000/an | 50/an | Élève premium (2 mois offerts) |
| Famille | 1500/mois | 15/mois | Jusqu'à 4 élèves |
| École Mensuel | 25 000/mois | 250/mois | Jusqu'à 100 élèves |
| École Annuel | 250 000/an | 2500/an | École complète |

### Fonctionnalités par plan

**Gratuit** :
- Accès aux cours en lecture
- Quiz basiques
- 5 questions IA par jour
- Voir le bulletin

**Premium** :
- Tout du Gratuit +
- Quiz illimités
- Professeur IA illimité
- Examens blancs
- Simulations officielles
- Bulletin PDF
- Mode voix
- Mode hors ligne

### Méthodes de paiement

| Provider | Type | Devise | Pour qui ? |
|----------|------|--------|------------|
| 📱 NatCash | Mobile Money | HTG, USD | Haïtiens |
| 💰 MonCash | Mobile Money | HTG, USD | Haïtiens |
| 💳 Sogebank | Carte bancaire | HTG, USD | Haïtiens |
| 💳 Unibank | Carte bancaire | HTG, USD | Haïtiens |
| 🌍 Stripe | Carte internationale | USD, EUR | Diaspora |
| 💵 Espèces | Cash | HTG, USD | École physique |

### Comment payer

1. Allez sur **"Premium"** (ou "Tarifs" sur la page d'accueil)
2. Choisissez un plan
3. Choisissez la devise (HTG ou USD)
4. Choisissez le provider
5. Suivez les instructions

### Pour Stripe (carte internationale)

1. Choisissez "Stripe"
2. Vous êtes redirigé vers Stripe Checkout
3. Entrez votre carte (test: 4242 4242 4242 4242)
4. Payez
5. Vous êtes redirigé vers la plateforme
6. Votre abonnement est activé

### Pour NatCash (mobile money)

1. Choisissez "NatCash"
2. Le système crée une demande de paiement
3. Composez `*114#` ou ouvrez l'app NatCash
4. Validez la transaction
5. Le système confirme automatiquement (via webhook)

### Mode démo

Si Stripe et NatCash ne sont pas configurés (pas de clés API), le système fonctionne en **mode démo** :
- Les paiements sont simulés
- Cliquez sur "Confirmer" pour simuler la validation
- Idéal pour tester l'UX sans payer

### Configurer Stripe (admin)

1. Créez un compte sur https://stripe.com
2. Récupérez vos clés dans Developers → API keys
3. Ajoutez dans `.env` :
   ```
   STRIPE_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```
4. Configurez le webhook : URL `/api/payment/stripe/webhook`

### Configurer NatCash (admin)

1. Contactez NatCash Business : natcash@bnc.ht
2. Obtenez vos identifiants marchand
3. Ajoutez dans `.env` :
   ```
   NATCASH_MERCHANT_ID="..."
   NATCASH_API_KEY="..."
   NATCASH_API_SECRET="..."
   ```
4. Configurez le webhook : URL `/api/payment/natcash/webhook`

---

## 33. RAG — Documents MENFP

### Qu'est-ce que le RAG ?

Le RAG (Retrieval Augmented Generation) permet au professeur IA de **consulter des documents officiels** avant de répondre. Cela évite les hallucinations.

### Comment ça marche

1. Un document (ex: programme MENFP Math 9e AF) est **indexé**
2. Le document est découpé en **chunks** (morceaux de ~500 caractères)
3. Quand l'élève pose une question, le système **recherche les chunks pertinents**
4. Ces chunks sont passés au professeur IA dans son prompt système
5. Le professeur répond en **citant les sources**

### Documents déjà indexés

- Programme officiel MENFP — Mathématiques 9e AF
- Programme officiel MENFP — Histoire 9e AF
- Programme officiel MENFP — Philosophie NS4

### Accéder au RAG Admin

1. Connectez-vous en tant qu'admin ou enseignant
2. Cliquez sur **"RAG"** dans le menu

### Onglet "Texte" : Importer du texte

1. Entrez le **titre** (ex: "Programme MENFP — SVT 9e AF")
2. Entrez la **source** (ex: "MENFP")
3. Choisissez le **niveau** et la **matière**
4. Activez "Document officiel" si applicable
5. Collez le **contenu** dans la zone de texte
6. Cliquez sur **"Importer et indexer"**

### Onglet "Rechercher" : Tester la recherche

1. Tapez une question (ex: "Qui était Toussaint Louverture ?")
2. Cliquez sur **Rechercher**
3. Vous voyez les chunks pertinents avec leur score

### Onglet "Documents" : Liste

Voir tous les documents indexés avec leur statut, niveau, matière.

---

## 34. Upload PDF avec OCR

### Qu'est-ce que c'est ?

Vous pouvez télécharger un **PDF ou une image**, et le système extrait automatiquement le texte via **OCR** (Reconnaissance Optique de Caractères).

### Comment utiliser

1. Allez dans **RAG** → onglet **"PDF/OCR"**
2. Cliquez sur **"Choose File"** et sélectionnez un PDF ou image
3. Entrez le **titre** et la **source**
4. Choisissez le **niveau** et la **matière**
5. Activez "Document officiel" si applicable
6. Cliquez sur **"Télécharger et indexer"**

### Méthodes d'extraction

| Type de fichier | Méthode | Vitesse |
|----------------|---------|---------|
| PDF avec couche texte | pdf-parse | Rapide |
| PDF scanné / image | Tesseract.js (OCR) | Lent |
| Image (PNG, JPG) | Tesseract.js (OCR) | Moyen |

Le système détecte automatiquement la meilleure méthode.

### Langues supportées par l'OCR

- 🇫🇷 Français
- 🇬🇧 Anglais

---

## 35. Génération de questions par IA

### Qu'est-ce que c'est ?

L'administrateur peut demander à l'IA de **générer automatiquement des questions** selon des critères précis.

### Comment générer

1. Connectez-vous en tant qu'admin
2. Allez dans **"Administration"** → onglet **"Génération IA"**
3. Configurez :
   - **Niveau** : 1re AF, 9e AF, NS4, etc.
   - **Matière** : Math, FR, Histoire, etc.
   - **Chapitre** : ex: "Fractions", "Révolution haïtienne"
   - **Difficulté** : Très facile à Niveau examen
   - **Nombre** : 3, 5, 10, 20, ou 50
   - **Type** : QCM, Vrai/Faux, Réponse courte
4. Cliquez sur **"Générer"**

### Que se passe-t-il ensuite ?

1. L'IA génère les questions
2. Elles sont sauvegardées avec le statut **PENDING_REVIEW** (en attente de validation)
3. Un enseignant doit les **valider** ou les **rejeter**
4. Une fois validées, elles sont disponibles pour les examens

### Valider les questions

1. Allez dans l'onglet **"Validation"**
2. Pour chaque question :
   - Lisez l'énoncé
   - Vérifiez la bonne réponse (en vert)
   - Lisez l'explication
   - Cliquez sur **"Valider"** ✓ ou **"Rejeter"** ✗

---

## 36. Profil et paramètres

### Accéder au profil

Cliquez sur votre prénom en haut à droite.

### Informations affichées

- Nom complet
- Email
- Rôle

### Changer de langue

Utilisez le sélecteur de langue en haut à droite :
- 🇫🇷 FR (Français)
- 🇭🇹 KRE (Kreyòl Ayisyen)
- 🇬🇧 EN (Anglais)

### Se déconnecter

Cliquez sur l'icône **déconnexion** (⏏) en haut à droite.

---

## 37. Aide et FAQ

### Accéder à l'aide

Cliquez sur **"Aide & FAQ"** dans le menu "Plus" (ou en bas de la page d'accueil).

### Catégories de FAQ

1. **Compte & connexion**
   - Comment créer un compte ?
   - Mot de passe oublié
   - Comment changer de langue ?

2. **Cours & apprentissage**
   - Comment accéder à mes cours ?
   - Télécharger les cours hors ligne
   - Comment fonctionne le Professeur IA ?

3. **Examens**
   - Qu'est-ce que le Mode Surveillé ?
   - Les simulations sont-elles les vraies questions ?

4. **Paiement & abonnements**
   - Comment payer ?
   - Moyens de paiement acceptés
   - Le plan gratuit est-il vraiment gratuit ?

5. **Notifications**
   - Comment activer les notifications push ?
   - Comment installer l'app sur téléphone ?

6. **Bulletins & notes**
   - Comment voir mon bulletin ?
   - Quand sont publiés les bulletins ?

### Support

Pour toute question non couverte :
- Email : support@ecole-haitienne-ia.ht
- Contactez votre école

---

## 38. Dépannage

### Le serveur ne démarre pas

```bash
# Vérifier Node.js
node --version  # doit être ≥ 20

# Vérifier Bun
bun --version  # doit être ≥ 1

# Réinstaller les dépendances
rm -rf node_modules
bun install
```

### Base de données introuvable

```bash
# Recréer la base
bun run db:push

# Recharger les données
bun run scripts/seed.ts
bun run scripts/seed-extension.ts
bun run scripts/seed-extension-2.ts
bun run scripts/seed-school.ts
bun run scripts/seed-rag.ts
```

### Erreur "Prisma Client validation"

```bash
# Régénérer le client Prisma
bun run db:generate

# Redémarrer le serveur
bun run dev
```

### Service worker ne se met pas à jour

- **Chrome** : Outils dev (F12) → Application → Service Workers → Unregister
- **Safari** : Safari → Développer → Vider le cache
- **Firefox** : Outils dev → Storage → Service Workers → Remove

### L'IA ne répond pas

1. Vérifiez votre connexion Internet
2. Le service IA peut être temporairement indisponible
3. Réessayez dans quelques minutes

### La webcam ne fonctionne pas (Mode Surveillé)

1. Vérifiez que votre navigateur a l'autorisation d'accéder à la webcam
2. Chrome → Paramètres → Confidentialité → Paramètres du site → Caméra → Autoriser
3. Essayez un autre navigateur (Chrome recommandé)
4. Vérifiez qu'aucune autre application n'utilise la webcam

### Les notifications push ne fonctionnent pas

1. Vérifiez que vous avez activé les notifications dans votre navigateur
2. L'admin doit avoir configuré les clés VAPID
3. iOS : nécessite iOS 16.4+ et installation PWA
4. Android : Chrome recommandé

### Le paiement échoue

**Stripe** :
- Vérifiez votre carte (test: 4242 4242 4242 4242)
- Vérifiez que STRIPE_SECRET_KEY est configuré
- Contactez votre banque si refus

**NatCash** :
- Vérifiez votre solde NatCash
- Composez *114# pour vérifier votre compte
- Contactez NatCash : natcash@bnc.ht

### L'application est lente

1. Fermez les autres onglets du navigateur
2. Videz le cache : Ctrl+Shift+R (ou Cmd+Shift+R)
3. Utilisez Chrome ou Edge (plus rapides que Firefox)
4. Vérifiez votre connexion Internet

---

## 39. Sécurité

### Bonnes pratiques

1. **Mot de passe** : au moins 8 caractères, mélangeant lettres, chiffres, symboles
2. **Ne partagez jamais** vos identifiants
3. **Déconnectez-vous** sur les ordinateurs partagés
4. **HTTPS** : en production, utilisez toujours HTTPS
5. **Mises à jour** : maintenez le système à jour

### Données sensibles

- Les **mots de passe** sont chiffrés (bcrypt)
- Les **sessions** utilisent des JWT sécurisés
- Les **paiements** ne stockent jamais les numéros de carte
- Les **logs** sont journalisés (AuditLog, PaymentLog)

### Confidentialité des mineurs

- Les données des élèves sont **protégées**
- Les parents contrôlent l'accès aux données de leurs enfants
- Les enseignants ne voient que les élèves de leurs classes
- Les administrateurs ont un accès global avec traçabilité

### Conformité

- Le système respecte les principes du **Code de l'Enfant haïtien**
- Les données sont stockées localement (PC offline) ou dans le cloud choisi
- Aucune donnée n'est vendue à des tiers

### Sauvegardes

**Pour SQLite local** :
- Copiez régulièrement le fichier `db/custom.db`
- Stockez sur un disque externe ou cloud

**Pour PostgreSQL cloud** :
- Configurez les sauvegardes automatiques (Supabase, Neon)
- Testez la restauration régulièrement

---

## 40. Glossaire

| Terme | Définition |
|------|-----------|
| **AF** | Année Fondamentale (1re à 9e) |
| **AI / IA** | Intelligence Artificielle |
| **API** | Application Programming Interface (interface de programmation) |
| **Baccalauréat** | Examen final de NS4 / Philosophie |
| **BNC** | Banque Nationale de Crédit (opérateur NatCash) |
| **Chunk** | Morceau de texte (~500 caractères) pour le RAG |
| **Dashboard** | Tableau de bord |
| **DB** | Database (Base de données) |
| **Dissertation** | Rédaction philosophique structurée |
| **JWT** | JSON Web Token (jeton d'authentification) |
| **MENFP** | Ministère de l'Éducation Nationale et de la Formation Professionnelle |
| **Mobile Money** | Argent mobile (NatCash, MonCash) |
| **NS** | Nouveau Secondaire (NS1 à NS4) |
| **OCR** | Optical Character Recognition (Reconnaissance Optique de Caractères) |
| **PWA** | Progressive Web App (application web progressive) |
| **RAG** | Retrieval Augmented Generation |
| **Service Worker** | Script en arrière-plan pour le cache et les notifications |
| **SQLite** | Base de données légère (fichier unique) |
| **STT** | Speech-to-Text (reconnaissance vocale) |
| **TTS** | Text-to-Speech (synthèse vocale) |
| **VAPID** | Voluntary Application Server Identification (clés pour push) |
| **Webhook** | Callback HTTP automatique |
| **Web Push** | Notifications push pour navigateurs |

---

# 🇭🇹 PATI KREYÒL AYISYEN

---

## TABLO MATYÈ — Table des matières

1. [Entwodiksyon](#1-entwodiksyon)
2. [Kisa Ekòl Ayisyèn IA ye](#2-kisa-ekòl-ayisyèn-ia-ye)
3. [Enstale sou PC (ki pa anliy)](#3-enstale-sou-pc-ki-pa-anliy)
4. [Enstale sou Cloud (anliy)](#4-enstale-sou-cloud-anliy)
5. [Enstale sou Android](#5-enstale-sou-android)
6. [Enstale sou iPhone](#6-enstale-sou-iphone)
7. [Kreye yon kont](#7-kreye-yon-kont)
8. [Konekte](#8-konekte)
9. [Tablo bò elèv](#9-tablo-bò-elèv)
10. [Eksplre kou yo](#10-eksplre-kou-yo)
11. [Li yon leson](#11-li-yon-leson)
12. [Pwofesè IA a](#12-pwofesè-ia-a)
13. [IA Vwa](#13-ia-vwa)
14. [Pase yon egzamen](#14-pase-yon-egzamen)
15. [Mòd Egzamen Siveye](#15-mòd-egzamen-siveye)
16. [Akademi Filozofi](#16-akademi-filozofi)
17. [Tès pozisyònman](#17-tès-pozisyònman)
18. [Bilten skolè](#18-bilten-skolè)
19. [Anons](#19-anons)
20. [Devwa](#20-devwa)
21. [Apwogram tan](#21-apwogram-tan)
22. [Kalandriye skolè](#22-kalandriye-skolè)
23. [Bibliyotèk](#23-bibliyotèk)
24. [Nòt ak evalyasyon](#24-nòt-ak-evalyasyon)
25. [Prezans ak absans](#25-prezans-ak-absans)
26. [Disiplin](#26-disiplin)
27. [Espas paran](#27-espas-paran)
28. [Espas pwofesè](#28-espas-pwofesè)
29. [Espas administratè](#29-espas-administratè)
30. [Rechèch global](#30-rechèch-global)
31. [Notifikasyon Push](#31-notifikasyon-push)
32. [Abònman ak peyman](#32-abònman-ak-peyman)
33. [RAG — Dokiman MENFP](#33-rag--dokiman-menfp)
34. [Upload PDF ak OCR](#34-upload-pdf-ak-ocr)
35. [Jenerasyon kesyon pa IA](#35-jenerasyon-kesyon-pa-ia)
36. [Pwofil ak paramèt](#36-pwofil-ak-paramèt)
37. [Èd ak FAQ](#37-èd-ak-faq)
38. [Depannaj](#38-depannaj)
39. [Sekirite](#39-sekirite)
40. [Glosè](#40-glosè)

---

## 1. Entwodiksyon

Byenveni nan liv ofisyèl **Ekòl Ayisyèn IA** a!

Liv sa a se gid konplè ou pou enstale, konfigire ak itilize platfòm pedagojik ayisyèn an ki ede pa entelijans atifisyèl la. Kit ou se elèv, paran, pwofesè oswa administratè, w ap jwen tout enfòmasyon ou bezwen nan liv sa a pou itilize lekòl dijital sa a byen.

Ekòl Ayisyèn IA te fèt pou elèv ayisyen yo, depi **1e ane fondamantal** jouk **NS4 / Filozofi**. Li ofri kou, pwofesè IA, egzamen, bilten, ak anpil lòt bagay — tout adapte ak kontèks ayisyen an.

### Poukisa liv sa a egziste

Liv sa a te kreye pou reponn tout kesyon ou yo :

- **Kijan pou enstale** aplikasyon an sou PC, Android, iPhone
- **Kijan pou kreye kont** ak konekte
- **Kijan pou itilize** chak fonksyon
- **Kijan pou konfigire** peyman, notifikasyon, vwa
- **Kijan pou rezoud** pwoblèm kouran yo
- **Kijan pou administre** lekòl la (pou direktè yo)

### Pou ki moun liv sa a ye

| Moun | Seksyon priyoritè |
|------|-------------------|
| **Elèv** | 7-18, 31, 37 |
| **Paran** | 7, 8, 27, 37 |
| **Pwofesè** | 7, 8, 28, 35, 37 |
| **Administratè / Direktè** | 3-4, 29, 32-35, 37-39 |
| **Teknisyen enfòmatik** | 3-6, 32-34, 38-39 |

---

## 2. Kisa Ekòl Ayisyèn IA ye

### Definisyon

Ekòl Ayisyèn IA se yon **platfòm edikatif dijital** ki konbine :

1. **Yon pwogram skolè ayisyen** — depi 1e AF rive NS4 / Filozofi
2. **Pwofesè IA** — youn pa matyè, ki esplike, gide ak korije
3. **Yon bank kesyon** — pou egzèsis ak egzamen
4. **Yon jeneratè egzamen** — ak mòd nòmal ak mòd siveye
5. **Yon sistem bilten** — ak nòt, apresyasyon ak rekòmandasyon IA
6. **Espas dedye** — elèv, paran, pwofesè, administratè

### Nivo yo ki kouvri

| Sik | Nivo |
|-----|------|
| **Fondamantal** | 1e AF, 2e AF, 3e AF, 4e AF, 5e AF, 6e AF, 7e AF, 8e AF, 9e AF |
| **Nouvo Segondè** | NS1, NS2, NS3, NS4 |
| **Filozofi** | NS4 / Filozofi (Bakalorya) |

### Matyè yo ki disponib

Matematik, Franse, Kreyòl Ayisyen, Istwa, Jewografi, Syans, Fizik, Chimi, Byoloji, Angle, Filozofi, Edikasyon Sivik, Enfòmatik, Edikasyon Atistik, Edikasyon Fizik.

### Lang yo

Platfòm la fonksyone nan **3 lang** :
- 🇫🇷 **Franse** (priyoritè)
- 🇭🇹 **Kreyòl Ayisyen** (priyoritè)
- 🇬🇧 **Angle**

### Karakteristik teknik

- **Aplikasyon web** : Next.js 16 (responsiv PC + tablèt + telefòn)
- **Aplikasyon mobil** : React Native (Android + iPhone)
- **PWA enstalab** : fonksyone ki pa anliy pou kou yo ki gade deja
- **Baz done** : SQLite (lokal) oswa PostgreSQL (cloud)
- **IA** : Modèl lang avanse (GLM-4)
- **Peyman** : Stripe, NatCash, MonCash, ak plis

---

## 3. Enstale sou PC (ki pa anliy)

### Pou ki moun ?

Enstalasyon sa a ideyal pou :
- **Lekòl** ki vle yon sèvè lokal
- **Rejyon** ak koneksyon Entènèt limite
- **Itilizatè** ki vle yon vèsyon 100% ki pa anliy

### Sa w bezwen

| Eleman | Minimum | Rekòmande |
|--------|---------|-----------|
| Sistèm | Windows 10+, macOS 11+, oswa Linux Ubuntu 20.04+ | — |
| RAM | 4 Go | 8 Go |
| Disk | 2 Go lib | — |
| Node.js | Vèsyon 20 oswa pi wo | — |
| Bun | Manadjè pakè | — |

### Etap 1 : Enstale Node.js

1. Ale sou https://nodejs.org
2. Telechaje vèsyon **LTS** (Long Term Support)
3. Enstale swivan enstriksyon yo
4. Verifye nan yon tèminal :
   ```bash
   node --version
   # Dwe afiche v20.x.x oswa pi wo
   ```

### Etap 2 : Enstale Bun

Bun se yon manadjè pakè rapid ki ranplase npm.

**Sou Linux / macOS :**
```bash
curl -fsSL https://bun.sh/install | bash
```

**Sou Windows :**
```powershell
powershell -c "irm bun.sh/install.ps1|iex"
```

Verifye :
```bash
bun --version
# Dwe afiche 1.x.x
```

### Etap 3 : Telechaje pwojè a

Si w resevwa pwojè a nan fòma ZIP :
1. Dekonpwese li nan yon dosye (egzanp: `C:\ecole-haitienne-ia` oswa `/home/user/ecole`)
2. Louvri yon tèminal nan dosye sa a

Si w gen aksè ak kòd sous la via Git :
```bash
git clone <url-pwojè>
cd ecole-haitienne-ia
```

### Etap 4 : Enstale depandans yo

Nan tèminal la, nan rasin pwojè a :
```bash
bun install
```

Kòmand sa a telechaje tout pakè yo ki nesesè. Sa ka pran 2 a 5 minit.

### Etap 5 : Konfigire baz done a

Kreye yon fichye `.env` nan rasin pwojè a ak kontni sa a :

```bash
DATABASE_URL="file:./db/custom.db"
JWT_SECRET="chanje-sekre-sa-pou-yon-long-chenn-aleatwa-nan-pwodiksyon"
```

**Enpòtan** : Ranplase `chanje-sekre-sa...` ak yon vrè chenn aleatwa omwen 32 karaktè. Pa egzanp : `mon-ecole-haitienne-2026-secret-jwt-trè-sekirize`.

### Etap 6 : Kreye baz done a

```bash
bun run db:push
```

Kòmand sa a kreye tout tab yo ki nesesè nan fichye SQLite a.

### Etap 7 : Chaje done inisyal yo

```bash
# Done baz (nivo, matyè, pwofesè IA, kou, kesyon)
bun run scripts/seed.ts

# Pwogram ayisyen elaji (Istwa, Jewo, Kreyòl, Filo)
bun run scripts/seed-extension.ts

# Plis kontni (Franse 1e AF, Syans 9e AF, dokiman RAG MENFP)
bun run scripts/seed-extension-2.ts

# Done lekòl (anons, kalandriye, bibliyotèk, devwa)
bun run scripts/seed-school.ts

# Endèks dokiman RAG MENFP yo
bun run scripts/seed-rag.ts
```

### Etap 8 : Demare sèvè a

```bash
bun run dev
```

W ap wè :
```
▲ Next.js 16.1.3 (Turbopack)
- Local: http://localhost:3000
✓ Ready in xxxms
```

### Etap 9 : Louvri aplikasyon an

Louvri navigatè w (Chrome, Firefox, Edge) epi ale nan :
```
http://localhost:3000
```

### Etap 10 : Konekte ak yon kont demonstrasyon

| Wòl | Imèl | Modpas |
|-----|------|--------|
| Elèv | eleve@demo.ht | demo123 |
| Paran | parent@demo.ht | demo123 |
| Pwofesè | prof@demo.ht | demo123 |
| Admin | admin@demo.ht | demo123 |
| Super Admin | super@demo.ht | demo123 |

### Sovègad baz done a

Baz done a se yon **sèl fichye** : `db/custom.db`

Pou **sove** :
- Kopye fichye sa a sou yon disk ekstèn oswa cloud

Pou **restère** :
- Ranplase fichye egzistan an ak sovègad ou

Pou **pataje ant plizyè PC** :
- Mete fichye a sou yon disk rezo pataje

---

## 4. Enstale sou Cloud (anliy)

### Pou ki moun ?

- Lekòl ki vle yon aksè multi-aparey
- Elèv ki vle etidye lakay yo
- Òganizasyon ki vle yon solisyon ki ka gradui

### Opsyon A : Vercel + Supabase (Rekòmande, gratis)

#### Etap 1 : Kreye yon kont Supabase

1. Ale sou https://supabase.com
2. Kreye yon kont gratis
3. Kreye yon nouvo pwojè
4. Note URL koneksyon an : `postgresql://user:password@host:5432/dbname`

#### Etap 2 : Chanje schema Prisma a

Nan fichye `prisma/schema.prisma`, chanje :

```prisma
datasource db {
  provider = "postgresql"  // te "sqlite"
  url      = env("DATABASE_URL")
}
```

#### Etap 3 : Konfigire varyab yo

Nan fichye `.env` :
```bash
DATABASE_URL="postgresql://user:password@host:5432/dbname"
JWT_SECRET="sekre-jwt-w ki trè long"
```

#### Etap 4 : Pouche schema a

```bash
bun run db:push
bun run scripts/seed.ts
bun run scripts/seed-extension.ts
bun run scripts/seed-extension-2.ts
bun run scripts/seed-school.ts
bun run scripts/seed-rag.ts
```

#### Etap 5 : Deploye sou Vercel

1. Pouche kòd ou sou GitHub
2. Ale sou https://vercel.com
3. Enpote repozitwa w la
4. Ajoute varyab anviwònman yo :
   - `DATABASE_URL`
   - `JWT_SECRET`
5. Klike sou "Deploy"
6. Aplikasyon w ap anliy sou `https://pwojè-w.vercel.app`

### Opsyon B : Railway

1. Ale sou https://railway.app
2. Kreye yon kont
3. "New Project" → "Deploy from GitHub repo"
4. Ajoute yon baz PostgreSQL
5. Konfigire varyab yo
6. Deploye

### Opsyon C : Render

1. Ale sou https://render.com
2. Kreye yon kont
3. "New Web Service" → konekte repozitwa w la
4. Ajoute yon baz PostgreSQL
5. Konfigire varyab yo
6. Deploye

### Limit plan gratis yo

| Platfòm | Limit | Elèv rekòmande |
|---------|------|----------------|
| Vercel + Supabase | 500 Mo baz, 100 GB trafik | ~5 000 |
| Railway | 500 èdtan/mwa | ~1 000 |
| Render | Sòti nan veille aprè inaktivite | ~500 |

---

## 5. Enstale sou Android

### Metòd 1 : PWA (ki senp)

Aplikasyon web la se yon **PWA** (Progressive Web App). Li ka enstale tankou yon aplikasyon native.

1. Louvri **Chrome** sou Android w lan
2. Ale nan URL aplikasyon an (egzanp: `http://localhost:3000` oswa URL cloud ou a)
3. Peze sou **meni** (⋮ anwo a dwat)
4. Chwazi **"Ajoute a ekran akèy"**
5. Konfime lè w peze sou **"Ajoute"**
6. Yon ikòn parèt sou ekran akèy ou
7. Aplikasyon an louvri nan ekran konplè, tankou yon app native

### Metòd 2 : Aplikasyon native React Native

Si w gen kòd sous aplikasyon mobil la :

```bash
cd mobile-app
npm install
npx expo start
```

Lè sa a, skane kòd QR a ak aplikasyon **Expo Go** sou Android w lan.

### Fonksyonman ki pa anliy

Yon fwa enstale, aplikasyon PWA a :
- ✅ **Fonksyone ki pa anliy** pou kou yo ke w gade deja
- ✅ **Mete nan kach** resous estatik yo
- ❌ **Mandé yon koneksyon** pou egzamen ak pwofesè IA

---

## 6. Enstale sou iPhone

### Metòd : Safari + PWA

1. Louvri **Safari** sou iPhone w lan
2. Ale nan URL aplikasyon an
3. Peze sou bouton **Pataje** (⬆️ anba a)
4. Chwazi **"Sou ekran akèy la"**
5. Bay li yon non (egzanp: "Ekòl IA")
6. Peze sou **"Ajoute"**
7. Ikòn la parèt sou ekran akèy ou

### Nòt enpòtan pou iPhone

- Aplikasyon an fonksyone sou **iOS 14+**
- **Sentes vwa** (li a vwa wo) fonksyone sou Safari
- **Rekonèsans vwa** (pale ak pwofesè IA a) mande Safari resan
- **Notifikasyon push** fonksyone sou iOS 16.4+

---

## 7. Kreye yon kont

### Etap pa etap

1. Sou paj akèy la, klike sou **"Kreye yon kont"**
2. Ranpli fòm nan :
   - **Non** : non ou
   - **Siyati** : siyati ou
   - **Imèl** : yon adrès imèl ki valid
   - **Modpas** : omwen 6 karaktè
   - **Mwen se...** : chwazi wòl ou
3. Klike sou **"Kreye yon kont"**

### Wòl yo ki disponib

| Wòl | Deskripsyon | Aksè |
|-----|-------------|------|
| **Elèv** | Etidyan ki swiv kou yo | Kou, egzamen, pwof IA, nòt, bilten |
| **Paran** | Paran elèv | Pwogresyon pitit yo, nòt, bilten |
| **Pwofesè** | Pwofesè lekòl la | Klas, kreye egzamen, valide kesyon, antre nòt |
| **Administratè** | Direksyon lekòl la | Tout, ki gen ladjes jesyon itilizatè, RAG, peyman |

### Enpòtan

- **Elèv** : w ka kreye pwòp kont ou
- **Paran** : yon administratè dwe konekte kont ou ak pitit ou yo
- **Pwofesè** : yon administratè dwe asiyen w klas ak matyè
- **Administratè** : kreye pa yon Super Admin

---

## 8. Konekte

1. Sou paj akèy la, klike sou **"Konekte"**
2. Antre **imèl** ak **modpas** ou
3. Klike sou **"Konekte"**
4. W ap redirije nan tablo bò ou selon wòl ou

### Modpas ou bliye

Kontakte administratè lekòl ou a. Li ka reynisyale modpas ou.

### Sekirite

- **Pa pataje** modpas ou a janm
- **Dekonekte** sou òdinatè ki pataje yo
- Sistèm lan itilize yon **chifman seki** (bcrypt + JWT)

---

## 9. Tablo bò elèv

Apre w konekte tankou elèv, w arive sou tablo bò ou.

### Sa w wè

1. **Mesaj byenveni** : "Bonjou, [Non] 👋"
2. **Estatistik** :
   - Leson kòmanse
   - Leson fini
   - Egzamen pase
   - Mwayèn egzamen
3. **Aksyon rapid** :
   - Kontinye kou yo
   - Pale ak pwofesè IA a
   - Prepare yon egzamen
4. **Plan aprantisaj** : travay ou jodi a
5. **Pwogresyon pa matyè** : ba pwogresyon

### Kijan pou itilize l

- Klike sou **"Kontinye"** pou reprann yon leson
- Klike sou **"Mande Pwofesè IA"** pou poze yon kesyon
- Klike sou **"Pase yon egzamen"** pou antrene tèt ou

---

## 10. Eksplre kou yo

### Aksè nan kou yo

1. Klike sou **"Kou"** nan meni an
2. W wè de filtre : **Nivo** ak **Matyè**

### Chanje nivo

Klike sou meni dejwe **"Nivo skolè"** epi chwazi :
- 1e AF, 2e AF, ..., 9e AF, NS1, NS2, NS3, NS4

### Chanje matyè

Klike sou meni dejwe **"Matyè"** epi chwazi :
- ➗ Matematik
- 📖 Franse
- 🇭🇹 Kreyòl
- 🏛️ Istwa
- 🌍 Jewografi
- 🔬 Syans
- 💭 Filozofi (NS4)

### Estrikti kou yo

Kou yo òganize konsa :

```
Nivo (egzanp: 1e AF)
  └── Matyè (egzanp: Matematik)
      └── Inite 1 — Nimewo 0 pou 10
          └── Chapit 1 — Konte 0 pou 5
              ├── Leçon 1 — Nimewo 0
              ├── Leçon 2 — Nimewo 1
              └── Leçon 3 — Nimewo 2, 3, 4, 5
```

Klike sou yon **inite** pou devlope l, apre sa sou yon **leson** pou louvri l.

---

## 11. Li yon leson

### Louvri yon leson

Klike sou tit leson an nan lis la.

### Kontni yon leson

Chak leson genyen :
- **Tit** ak tit an kreyòl
- **Difikilte** (trè fasil, fasil, mwayen, difisil)
- **Dire estimasyon** an minit
- **Kontni** : tèks fòmate ak egzanp, tablo, lis
- **Egzèsis** entegre

### Aksyon ki disponib

- **← Anvan** : ale nan leson anvan an
- **Mande Pwofesè IA** : poze yon kesyon sou leson an
- **Pwochen →** : ale nan leson pwochèn nan
- **Pase yon egzamen** : teste konesans ou

### Mòd ki pa anliy

Leson yo ke w gade deja yo se **mete nan kach** pa service worker a. W ka li yo ankò san koneksyon Entènèt.

---

## 12. Pwofesè IA a

### Kisa Pwofesè IA a ye ?

Pwofesè IA a se yon asistan entelijan ki :
- **Eksplike** konsèp difisil yo
- **Gide** elèv la pa kesyon pwogresif
- **Korije** erè yo ak byenvayans
- **Adapte** ak nivo elèv la
- **Itilize egzanp ayisyen** (goud, mango, komin)

### 7 pwofesè IA yo

| Kòd | Matyè | Non | Ikòn |
|-----|-------|-----|------|
| MATH | Matematik | Pwof. Mak Matye | ➗ |
| FR | Franse | Pwof. Klè Fontèn | 📖 |
| KRE | Kreyòl | Pwof. Kétia Kreyòl | 🇭🇹 |
| HIST | Istwa | Pwof. Anri Istwa | 🏛️ |
| GEO | Jewografi | Pwof. Jizèl Jewografi | 🌍 |
| SCI | Syans | Pwof. Samyèl Syans | 🔬 |
| PHILO | Filozofi | Pwof. Filip Filozòf | 💭 |

### Kijan pou itilize Pwofesè IA a

1. Klike sou **"Pwofesè IA"** nan meni an
2. Chwazi yon pwofesè (klike sou non li)
3. Tape kesyon ou nan zòn tèks la
4. Peze sou **Entree** oswa klike sou bouton **Voye** (➤) la
5. Pwofesè a reponn

### Bon pratik

- **Siy presi** : "Kijan pou senplifye fraksyon 12/18 ?" pi bon pase "Ede m an matematik"
- **Poze kesyon swiv** : si repons lan pa klè, mande presizasyon
- **Pwofesè a pa bay repons toujou** : li gide pou w jwenn li poukont ou
- **Itilize mòd vwa** pou pale ak pwofesè a (gade seksyon 13)

### Mòd Aprantisaj vs Mòd Egzamen

- **Mòd Aprantisaj** (pa default) : pwofesè a ka bay endis, esplike
- **Mòd Egzamen** : pwofesè a pa bay okenn èd, repons yo se bowedye

### RAG — Sous ofisyèl yo

Pwofesè IA a ka konsilte **dokiman MENFP** ki endèks nan sistèm lan :
- Pwogram ofisyèl
- Ansyen egzamen
- Dokiman pedagojik

Lè l itilize yon sous, li di sa : "Selon pwogram ofisyèl MENFP..."

---

## 13. IA Vwa

### Kisa IA Vwa a ye ?

IA Vwa a pèmèt ou :
- **Pale** ak pwofesè IA a olye pou ekri
- **Tande** repons pwofesè a a vwa wo
- **Dikte** disètasyon ou yo

### Aksè nan IA Vwa

1. Konekte tankou elèv
2. Klike sou **"Vwa"** nan meni an (oswa via meni "Plis")

### Kijan pou itilize

1. **Chwazi yon pwofesè** (Matematik, Franse, Istwa, elatriye)
2. **Klike sou mikwo** 🎤 pou pale
3. Navigatè a mande pèmèt mikwo a — **aksepte**
4. **Pale** kesyon ou
5. Vwa ou se **transkri** an tèks
6. Klike sou **"Mande Pwofesè IA"**
7. Repons lan se **li a vwa wo** otomatikman

### Bouton ki disponib

- 🎤 **Pale** : kòmanse rekonèsans vwa
- ⏹ **Arete** : sispann anrejistre
- 🔊 **Tande** : li dènye repons lan ankò
- ⏹ **Stop** : arete lekti a

### Konpatibilite

| Navigatè | Rekonèsans vwa | Sentes vwa |
|----------|---------------|------------|
| Chrome (Android/Desktop) | ✅ | ✅ |
| Edge | ✅ | ✅ |
| Safari (iOS 14+) | ✅ | ✅ |
| Firefox | ❌ | ✅ |

---

## 14. Pase yon egzamen

### Aksè nan egzamen yo

1. Klike sou **"Egzamen"** nan meni an
2. Chwazi yon nivo : **1e AF Matematik** oswa **9e AF Matematik**

### Tip egzamen yo

| Tip | Deskripsyon |
|-----|-------------|
| **Trimès** | Egzamen fen trimès |
| **Chapit** | Egzamen sou yon chapit espesifik |
| **Similasyon Ofisyèl** | Similasyon ki aliye ak egzamen ofisyèl la (PA konfonn ak egzamen reyèl la) |

### Kouman egzamen an ye

1. Klike sou **"Kòmanse"**
2. Egzamen an kòmanse ak yon **kwonometr**
3. Pou chak kesyon :
   - Li kesyon an
   - Chwazi yon repons (A, B, C, oswa D)
   - Klike sou **"Pwochen →"**
4. W ka **navige** ant kesyon yo ak palèt la anba a
5. Nan fen an, klike sou **"Soumèt egzamen an"**

### Pandan egzamen an

- **Mòd Strikt** : pa gen okenn èd disponib, pa gen korije pandan egzamen an
- **Kwonometr** : tan ki rete parèt anwo a
- **Navigasyon** : itilize bouton yo oswa palèt nimewo yo
- **Repons anrejistre** : kesyon yo ki reponn yo make

### Apre egzamen an

W ap resevwa :
1. **Skò** : pousantaj ou (egzanp: 75%)
2. **Pwen** : egzanp: 75/100
3. **Estati** : Reisi (≥50%) oswa Echèk (<50%)
4. **Korije detaye** : chak kesyon ak bon repons ak esplikasyon
5. **Analiz IA** :
   - ✓ Fòs : sa w fè byen
   - ! Fèbès : sa w dwe amelyore
   - 📋 Plan revizyon pèsonalize

---

## 15. Mòd Egzamen Siveye

### Kisa Mòd Siveye a ye ?

Mòd Siveye a se yon egzamen **anti-trich** ki :
- Aktive **webcam** ou pandan egzamen an
- Detekte **chanjman onglet**
- Bloke **kopye-kole**
- Verifye **ekran konplè**
- Pran **snapshots** peryodik nan figi w

### Kisa pou itilize l ?

- Egzamen ofisyèl blan
- Preparasyon pou Bakalorya
- 9e AF egzamen nasyonal
- Evalyasyon ki entegrite enpòtan

### Kijan pou kòmanse

1. Ale nan **"Egzamen"**
2. Sou kat egzamen an, klike sou **"Mòd Siveye"** (an plas pou "Kòmanse")
3. Li **règ siveyans** yo
4. Klike sou **"Aksepte ak kòmanse siveyans"**

### Etap konfigirasyon

1. **Pèmèt webcam** : navigatè a mande aksè — aksepte
2. **Verifye webcam** : figi w dwe vizib nan ti videyo a
3. **Aktive ekran konplè** : klike sou "Kòmanse egzamen an nan ekran konplè"

### Pandan egzamen siveye a

- **Bann siveyans** anwo a (vèt = OK, oranj = avètisman, wouj = vyolasyon)
- **Konptè vyolasyon** : di nonb trich ki detekte
- **Preview webcam** anba a dwat
- **Avètisman** : si w chanje onglet, yon mesaj parèt

### Vyolasyon ki detekte

| Tip | Deskripsyon |
|-----|-------------|
| `tab_switch` | Chanjman onglet |
| `window_blur` | Fenèt pèdi konsantrasyon |
| `copy` | Tanontativ kopi (Ctrl+C) |
| `paste` | Tanontativ kole (Ctrl+V) |
| `right_click` | Klik dwat |
| `fullscreen_exit` | Soti nan ekran konplè |
| `webcam_off` | Webcam kouvri oswa figi pa detekte |

### Konsekans

- **5 vyolasyon** → egzamen make (flagged)
- **10 vyolasyon** → egzamen **fini otomatikman**

---

## 16. Akademi Filozofi

### Kisa li ye ?

Akademi Filozofi a se yon modil espesyal pou elèv **NS4** (Bakalorya) ki prepare pou egzamen disètasyon filozofik la.

### Aksè nan Akademi a

Klike sou **"Akademi Filozofi"** nan meni an (oswa via "Filo" nan ba navigasyon an).

### Sijè disètasyon

W ka :
1. **Chwazi yon sijè predefined** nan 6 sijè klasik
2. **Jenere yon sijè ak IA** : klike sou "Jenere 3 nouvo sijè ak IA"

### Egzanp sijè

- Libète a konsiste li nan fè sa w vle ?
- Syans la pèmèt li pou konnen tout bagay ?
- Eske yon moun kapab jis san libète ?
- Verite a depend de lopinyon ?
- Travay la libere n ?
- Konsyans se yon malédiksyon ?

### Ekri yon disètasyon

1. Chwazi yon sijè
2. Ekri disètasyon ou nan zòn tèks la
3. Estrikti rekòmande :
   - **Entwodiksyon** : amòs, definisyon, pwoblematik, plan
   - **Devlopman** : tèz, antitèz, sentèz ak egzanp ak referans
   - **Konklizyon** : bilan, ouvèti

### Evalyasyon IA

Klike sou **"Evalye disètasyon mwen"**. IA a nòt sou 7 kritè :

| Kritè | Pwen |
|-------|------|
| Pwoblematizasyon | /20 |
| Plan | /20 |
| Agimantasyon | /20 |
| Egzanp/Referans | /20 |
| Konklizyon | /20 |
| Stil | /20 |
| Konpreyansyon filozofik | /20 |

W ap resevwa tou :
- ✓ **Pwen fò**
- → **Pou amelyore**
- 💡 **Feedback global**

### Metòd disètasyon an

Onglet "Metòd" anba paj la esplike :
1. Entwodiksyon (amòs, definisyon, pwoblematik, plan)
2. Devlopman (tèz, antitèz, sentèz)
3. Konklizyon (bilan, ouvèti)

### Referans filozofik

IA a konnen : Platon, Aristòt, Descartes, Kant, Hegel, Marx, Nietzsche, Husserl, Heidegger, Sartre, Levinas, ak filozòf ayisyen Anténor Firmin ak Jean Price-Mars.

---

## 17. Tès pozisyònman

### Kisa li ye ?

Tès pozisyònman an evalye kapasite ou anvan w kòmanse yon nivo. Li idantifye fòs ak fèbès ou pou kreye yon **plan revizyon pèsonalize**.

### Aksè nan tès la

1. Sou paj akèy la, klike sou **"Kòmanse yon tès pozisyònman"**
2. Oswa via meni "Plis" → "Tès pozisyònman"

### Kijan li fonksyone

1. **Chwazi yon matyè** : Matematik, Franse, oswa Istwa
2. **Chwazi yon konpetans** : egzanp: Fraksyon, Jewometri, Ekwasyon
3. Klike sou **"Kòmanse"**
4. Reponn kesyon yo
5. Nan fen an, w ap resevwa yon **diagwostik** :
   - Pousantaj reisi
   - Fòs idantifye
   - Pwen pou ranfòse
   - Plan revizyon sible

---

## 18. Bilten skolè

### Kisa li ye ?

Bilten skolè a se yon dokiman ofisyèl ki rezime nòt ou pa matyè pou yon peryòd baye (trimès, semès, ane).

### Aksè nan bilten

**Elèv** :
1. Ale nan tablo bò ou
2. Klike sou "Bilten" (via meni "Plis")

**Paran** :
1. Ale nan "Espas Paran"
2. Chwazi pitit ou
3. Klike sou "Bilten"

### Kontni bilten

- **Tèt** : non lekòl, ane skolè
- **Enfòmasyon elèv** : non, siyati, matrikil, klas
- **Tablo nòt** pa matyè :
  - Mwayèn /20
  - Mwayèn an %
  - Apresyasyon (Ekselan, Trè byen, Byen, elatriye)
- **Mwayèn jeneral**
- **Estatistik** : mwayèn egzamen, absans, reta, pwogresyon
- **Rekòmandasyon IA** : konsèy pèsonalize
- **Sinyati** : Direktè, Pwofesè, Paran

### Enprime / Ekspòte PDF

1. Louvri bilten
2. Klike sou **"Enprime / PDF"**
3. Nan bwat dyalog enpresyon an :
   - Chwazi "Anrejistre nan fòma PDF"
   - Oswa chwazi enprimant ou
4. Bilten se fòmate an **A4** ak yon stil pwòp pou enpresyon

---

## 19. Anons

### Kisa li ye ?

Anons yo se kominikasyon ofisyèl lekòl la : enfòmasyon enpòtan, evènman, rapèl, ijans.

### Aksè nan anons yo

Klike sou **"Anons"** nan meni "Plis".

### Li yon anons

- Anons **ki pa li** yo gen yon pwen vèt 🟢
- Anons **epingl** 📌 rete anwo a
- **Badj priyorite** endike ijans la : Nòmal, Wo, Ijan
- Klike sou yon anons pou make li tankou li

### Kreye yon anons (admin/pwofesè)

1. Klike sou **"Nouvo anons"**
2. Ranpli :
   - **Tit**
   - **Kontni**
   - **Odyans** : Tout, Elèv, Paran, Pwofesè
   - **Priyorite** : Ba, Nòmal, Wo, Ijan
3. Klike sou **"Pibliye"**

---

## 20. Devwa

### Kisa li ye ?

Devwa yo se travay yo ki asiyne pa pwofesè yo : egzèsis, pwojè, lekti, redaksyon.

### Aksè nan devwa yo

Klike sou **"Devwa"** nan meni "Plis".

### Li yon devwa

Chak devwa afiche :
- **Tip** : devwa, pwojè, lekti, egzèsis, redaksyon
- **Difikilte** : fasil, nòmal, difisil
- **Matyè**
- **Deskripsyon**
- **Dat limit** (an wouj si an reta)
- **Dire estimasyon**

### Soumèt yon devwa (elèv)

1. Klike sou **"Soumèt"**
2. Tape repons ou nan bwat dyalog la
3. Konfime

### Kreye yon devwa (pwofesè)

Via API `/api/homework` (metòd POST) ak : title, description, subjectId, dueAt, elatriye.

---

## 21. Apwogram tan

### Aksè nan apwogram tan

Klike sou **"Apwogram tan"** nan meni "Plis".

### Li apwogram tan

Apwogram tan parèt nan yon **gil semèn** :
- **Kolon** : Lendi a Samdi
- **Liy** : kreyo orè
- Chak kou afiche :
  - Èdtan (egzanp: 08:00 - 09:30)
  - Matyè
  - Sal (egzanp: Sal 101)
  - Pwofesè

---

## 22. Kalandriye skolè

### Aksè nan kalandriye

Klike sou **"Kalandriye"** nan meni "Plis".

### Navigasyon

- **←** : mwa anvan an
- **Jodi a** : retounen nan mwa aktyèl la
- **→** : mwa pwochèn

### Tip evènman

| Tip | Koulè | Deskripsyon |
|-----|-------|-------------|
| Evènman | Vèt | Rantre, fen ane |
| Ferye | Wouj | Vètyè, Endepandans, Fèt Drapo |
| Egzamen | Oranj | Egzamen trimès |
| Reyinyon | Ble | Reyinyon paran-pwofesè |
| Vakans | Vyolèt | Nwèl, Kanaval, Pak |

### Evènman demo ki enkli

- Rantre skolè (1 septanm)
- Fèt Vètyè (18 novanm)
- Endepandans Ayiti (1 janvye)
- Fèt Drapo (18 me)
- Egzamen trimès
- Reyinyon paran-pwofesè
- Vakans Nwèl
- Kanaval
- Vakans Pak
- Fèt Travay (1 me)
- Fen ane skolè

---

## 23. Bibliyotèk

### Kisa li ye ?

Bibliyotèk la genyen resous pedagojik : liv, videyo, atik, dokiman, lyen ekstèn.

### Aksè nan bibliyotèk

Klike sou **"Bibliyotèk"** nan meni "Plis".

### Rechèch

- **Ba rechèch** : tape yon mo-kle epi peze sou Entree
- **Filtre pa tip** : Tout, Liv, Videyo, Atik, Dokiman, Lyen, Odyo

### Louvri yon resous

Klike sou **"Ouvri"** pou aksè nan resous la (li louvri nan yon nouvo onglet).

### Resous demo ki enkli

- Gouvènè larosè (Jacques Roumain)
- Videyo : Teorèm Pitagò
- Dokimantè : Istwa Ayiti
- Metòd Disètasyon Filozofik
- Animasyon : Sistèm dijestif
- Egalite ras moun yo (Anténor Firmin)
- Èd-memwa Matematik 9e AF
- Kòd Nwa 1685
- Kou Kreyòl
- Atlas Ayiti

---

## 24. Nòt ak evalyasyon

### Aksè nan nòt yo

Klike sou **"Nòt"** nan meni "Plis".

### Pou elèv yo

W ap wè nòt ou yo nan yon tablo :
- Matyè
- Nòt (egzanp: 15/20)
- Peryòd (Trimès 1, elatriye)
- Apresyasyon

### Pou pwofesè yo

1. Klike sou **"Ajoute"**
2. Ranpli :
   - ID elèv
   - ID matyè
   - Nòt (egzanp: 15)
   - Sou (egzanp: 20)
   - Peryòd
   - Apresyasyon
3. Klike sou **"Anrejistre"**

---

## 25. Prezans ak absans

### Aksè nan prezans yo

Klike sou **"Prezans"** nan meni "Plis".

### Estati posib

| Estati | Koulè | Ikòn |
|--------|-------|------|
| Prezan | Vèt | ✅ |
| Absan | Wouj | ❌ |
| An reta | Oranj | ⏰ |
| Eskize | Ble | ℹ️ |

### Pou pwofesè yo

Via API `/api/attendance` (metòd POST) : studentId, date, status, notes.

---

## 26. Disiplin

### Kisa li ye ?

Modil Disiplin swiv konpòtman elèv yo : avètisman, felisitasyon, ensidan, sanksyon, rekonpans.

### Aksè nan disiplin

Klike sou **"Disiplin"** nan meni "Plis".

### Tip anrejistreman

| Tip | Ikòn | Deskripsyon |
|-----|------|-------------|
| Avètisman | ⚠️ | Avètisman |
| Felisitasyon | ⭐ | Felisitasyon |
| Ensidan | 🚫 | Ensidan rapòte |
| Sanksyon | ⛔ | Sanksyon aplike |
| Rekonpans | 🏆 | Rekonpans |

### Kreye yon anrejistreman (pwofesè/admin)

Via API `/api/discipline` (metòd POST) : studentId, type, category, title, description, severity, sanction.

---

## 27. Espas paran

### Aksè nan espas paran

Konekte tankou paran. W ap arive otomatikman nan espas ou.

### Chwazi yon pitit

Si w gen plizyè pitit, klike sou kat yo pou chwazi.

### Sa w wè

- **Estatistik** : leson, egzamen, mwayèn, absans
- **Egzamen resan** : 5 dènye egzamen ak skò
- **Nòt resan** : 5 dènye nòt
- **Aksyon** :
  - Bilten (wè ak enprime)
  - Pwofesè IA (poze yon kesyon)
  - Kou (eksplre)
  - Mesaj nan lekòl

### Konekte yon pitit nan kont ou

Kontakte administratè lekòl ou a. Li ka konekte kont paran ou ak pitit ou yo via chan `studentIds`.

---

## 28. Espas pwofesè

### Aksè nan espas pwofesè

Konekte tankou pwofesè.

### Onglet 1 : Rezilta elèv

Tablo dènye egzamen yo ki pase pa elèv ou yo :
- Non elèv la
- Egzamen
- Dat
- Skò
- Estati (Reisi/Echèk)

### Onglet 2 : Valide kesyon IA

Lè IA jenere kesyon, yo nan atant validasyon. W ka :
- **Valide** : kesyon an vin disponib pou egzamen
- **Rejte** : kesyon an arhive

Pou chak kesyon, w ap wè :
- Enonse
- Opsyon (A, B, C, D)
- Bon repons (an vèt)
- Eksplikasyon

### Onglet 3 : Aksyon

- Eksplre pwogram
- Wè egzamen yo
- Diskite ak yon Pwof IA
- Akademi Filozofi

---

## 29. Espas administratè

### Aksè nan espas admin

Konekte tankou admin oswa super admin.

### Onglet 1 : Wè ansanm

Estatistik global :
- Itilizatè pa wòl
- Kesyon pa matyè
- Total leson, egzamen, tanontativ

### Onglet 2 : Jenerasyon IA

Jenere otomatikman kesyon pa IA :
1. Chwazi **nivo** ak **matyè**
2. Antre **chapit** la (egzanp: Fraksyon)
3. Chwazi **difikilte**
4. Nonb kesyon (3, 5, 10, 20, 50)
5. Tip (QCM, Vre/Fo, Repons kout)
6. Klike sou **"Jenere"**

Kesyon yo ki jenere yo se nan estati **PENDING_REVIEW** — yo dwe valide anvan yo pibliye.

### Onglet 3 : Validasyon

Wè ak valide kesyon ki nan atant :
- Filtre pa estati (Nan atant, Valide, Rejte)
- Pou chak kesyon : valide ✓ oswa rejte ✗

### Onglet 4 : Aktivite

Dènye egzamen pase pa tout elèv yo.

---

## 30. Rechèch global

### Itilize rechèch la

1. Klike sou ikòn **loupe** 🔍 nan tèt la
2. Tape rechèch ou (egzanp: "fraksyon", "Tousen", "disètasyon")
3. Peze sou Entree

### Rezilta kategorize

Rechèch la jwenn nan :
- 📖 **Leson** : tit ak kontni
- 📝 **Kesyon** : enonse
- 📚 **Resous** bibliyotèk : tit ak deskripsyon
- 📢 **Anons** : tit ak kontni

Klike sou yon rezilta pou aksè li dirèkteman.

---

## 31. Notifikasyon Push

### Aktive notifikasyon yo

1. Klike sou **"Notifikasyon"** nan meni "Plis"
2. Klike sou **"Aktive notifikasyon"**
3. Navigatè a mande pèmèt — **aksepte**
4. W ap abònne !

### Tip notifikasyon

- Rezilta egzamen
- Nouvo kou pibliye
- Bilten ki disponib
- Mesaj lekòl
- Anons ijant

### Teste notifikasyon yo

Sou paj Notifikasyon, klike sou **"Voye yon notifikasyon tès"**.

### Difizyon (admin)

Administratè ka voye yon notifikasyon bay tout itilizatè yo :
1. Paj Notifikasyon → seksyon "Difizyon"
2. Antre tit ak mesaj
3. Klike sou **"Difize"**

### Konfigirasyon sèvè (admin)

Pou aktive notifikasyon push, admin dwe :
1. Jenere kle VAPID yo :
   ```bash
   npx web-push generate-vapid-keys
   ```
2. Ajoute nan `.env` :
   ```
   NEXT_PUBLIC_VAPID_PUBLIC_KEY="..."
   VAPID_PRIVATE_KEY="..."
   ```

---

## 32. Abònman ak peyman

### Plan yo ki disponib

| Plan | Pri HTG | Pri USD | Pou ki moun ? |
|------|---------|---------|---------------|
| Elèv Gratis | 0 | 0 | Elèv endividyèl |
| Premium Mwens | 500/mwa | 5/mwa | Elèv premium |
| Premium Anyèl | 5000/an | 50/an | Elèv premium (2 mwa gratis) |
| Fanmi | 1500/mwa | 15/mwa | Jiska 4 elèv |
| Lekòl Mwens | 25 000/mwa | 250/mwa | Jiska 100 elèv |
| Lekòl Anyèl | 250 000/an | 2500/an | Lekòl konplè |

### Fonksyon pa plan

**Gratis** :
- Aksè nan kou yo nan lekti
- Quiz bazik
- 5 kesyon IA pa jou
- Wè bilten

**Premium** :
- Tout sa nan Gratis +
- Quiz san limit
- Pwofesè IA san limit
- Egzamen blan
- Similasyon ofisyèl
- Bilten PDF
- Mòd vwa
- Mòd ki pa anliy

### Metòd peyman

| Provider | Tip | Deviz | Pou ki moun ? |
|----------|-----|-------|---------------|
| 📱 NatCash | Mobile Money | HTG, USD | Ayisyen |
| 💰 MonCash | Mobile Money | HTG, USD | Ayisyen |
| 💳 Sogebank | Kat bankè | HTG, USD | Ayisyen |
| 💳 Unibank | Kat bankè | HTG, USD | Ayisyen |
| 🌍 Stripe | Kat entènasyonal | USD, EUR | Diaspora |
| 💵 Espès | Cash | HTG, USD | Lekòl fizik |

### Kijan pou peye

1. Ale sou **"Premium"** (oswa "Tarifs" sou paj akèy)
2. Chwazi yon plan
3. Chwazi deviz la (HTG oswa USD)
4. Chwazi provider
5. Swiv enstriksyon yo

### Pou Stripe (kat entènasyonal)

1. Chwazi "Stripe"
2. W ap redirije nan Stripe Checkout
3. Antre kat ou (tès: 4242 4242 4242 4242)
4. Peye
5. W ap redirije nan platfòm la
6. Abònman ou aktive

### Pou NatCash (mobile money)

1. Chwazi "NatCash"
2. Sistèm lan kreye yon demann peyman
3. Konpoze `*114#` oswa louvri app NatCash
4. Valide transaksyon an
5. Sistèm lan konfime otomatikman (via webhook)

### Mòd demo

Si Stripe ak NatCash pa konfigire (pa gen kle API), sistèm lan fonksyone nan **mòd demo** :
- Peyman yo simulé
- Klike sou "Konfime" pou simile validasyon
- Ideyal pou teste UX la san peye

### Konfigire Stripe (admin)

1. Kreye yon kont sou https://stripe.com
2. Jwenn kle ou yo nan Developers → API keys
3. Ajoute nan `.env` :
   ```
   STRIPE_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```
4. Konfigire webhook la : URL `/api/payment/stripe/webhook`

### Konfigire NatCash (admin)

1. Kontakte NatCash Business : natcash@bnc.ht
2. Jwann idantifyan machand ou yo
3. Ajoute nan `.env` :
   ```
   NATCASH_MERCHANT_ID="..."
   NATCASH_API_KEY="..."
   NATCASH_API_SECRET="..."
   ```
4. Konfigire webhook la : URL `/api/payment/natcash/webhook`

---

## 33. RAG — Dokiman MENFP

### Kisa RAG ye ?

RAG (Retrieval Augmented Generation) pèmèt pwofesè IA a **konsilte dokiman ofisyèl** anvan li reponn. Sa anpeche ilusyon yo.

### Kijan li fonksyone

1. Yon dokiman (egzanp: pwogram MENFP Matematik 9e AF) se **endèks**
2. Dokiman an dekoupe nan **chunk** (moso ~500 karaktè)
3. Lè elèv la poze yon kesyon, sistèm lan **chache chunk yo ki enpòtan**
4. Chunk yo sa yo pase nan pwofesè IA nan pwompt sistèm li
5. Pwofesè a reponn nan **site sous yo**

### Dokiman ki endèks deja

- Pwogram ofisyèl MENFP — Matematik 9e AF
- Pwogram ofisyèl MENFP — Istwa 9e AF
- Pwogram ofisyèl MENFP — Filozofi NS4

### Aksè nan RAG Admin

1. Konekte tankou admin oswa pwofesè
2. Klike sou **"RAG"** nan meni an

### Onglet "Tèks" : Enpòte tèks

1. Antre **tit** la (egzanp: "Pwogram MENFP — SVT 9e AF")
2. Antre **sous** la (egzanp: "MENFP")
3. Chwazi **nivo** ak **matyè**
4. Aktive "Dokiman ofisyèl" si sa aplikab
5. Kole **kontni** nan zòn tèks la
6. Klike sou **"Enpòte ak endèks"**

### Onglet "Rechèch" : Teste rechèch la

1. Tape yon kesyon (egzanp: "Ki moun ki te Tousen Louvèti ?")
2. Klike sou **Rechèch**
3. W ap wè chunk yo ki enpòtan ak skò yo

### Onglet "Dokiman" : Lis

Wè tout dokiman yo ki endèks ak estati, nivo, matyè.

---

## 34. Upload PDF ak OCR

### Kisa li ye ?

W ka telechaje yon **PDF oswa imaj**, epi sistèm lan ekstrè tèks la otomatikman via **OCR** (Rekonèsans Optik Karaktè).

### Kijan pou itilize

1. Ale nan **RAG** → onglet **"PDF/OCR"**
2. Klike sou **"Choose File"** epi chwazi yon PDF oswa imaj
3. Antre **tit** ak **sous**
4. Chwazi **nivo** ak **matyè**
5. Aktive "Dokiman ofisyèl" si sa aplikab
6. Klike sou **"Telechaje ak endèks"**

### Metòd ekstraksyon

| Tip fichye | Metòd | Vitès |
|-----------|-------|-------|
| PDF ak kouch tèks | pdf-parse | Rapid |
| PDF skane / imaj | Tesseract.js (OCR) | Lan |
| Imaj (PNG, JPG) | Tesseract.js (OCR) | Mwayèn |

Sistèm lan detekte otomatikman pi bon metòd la.

### Lang ki sipòte pa OCR

- 🇫🇷 Franse
- 🇬🇧 Angle

---

## 35. Jenerasyon kesyon pa IA

### Kisa li ye ?

Administratè a ka mande IA a **jenere otomatikman kesyon** selon kritè presi.

### Kijan pou jenere

1. Konekte tankou admin
2. Ale nan **"Administrasyon"** → onglet **"Jenerasyon IA"**
3. Konfigire :
   - **Nivo** : 1e AF, 9e AF, NS4, elatriye
   - **Matyè** : Matematik, Franse, Istwa, elatriye
   - **Chapit** : egzanp: "Fraksyon", "Revolisyon ayisyèn"
   - **Difikilte** : Trè fasil a Nivo egzamen
   - **Nonb** : 3, 5, 10, 20, oswa 50
   - **Tip** : QCM, Vre/Fo, Repons kout
4. Klike sou **"Jenere"**

### Kisa k ap pase pita ?

1. IA a jenere kesyon yo
2. Yo sove ak estati **PENDING_REVIEW** (nan atant validasyon)
3. Yon pwofesè dwe **valide** oswa **rejte** yo
4. Yon fwa valide, yo disponib pou egzamen yo

### Valide kesyon yo

1. Ale nan onglet **"Validasyon"**
2. Pou chak kesyon :
   - Li enonse
   - Verifye bon repons (an vèt)
   - Li esplikasyon
   - Klike sou **"Valide"** ✓ oswa **"Rejte"** ✗

---

## 36. Pwofil ak paramèt

### Aksè nan pwofil

Klike sou non ou anwo a dwat.

### Enfòmasyon ki afiche

- Non konplè
- Imèl
- Wòl

### Chanje lang

Itilize selektè lang lan anwo a dwat :
- 🇫🇷 FR (Franse)
- 🇭🇹 KRE (Kreyòl Ayisyen)
- 🇬🇧 EN (Angle)

### Dekonekte

Klike sou ikòn **dekonekte** (⏏) anwo a dwat.

---

## 37. Èd ak FAQ

### Aksè nan èd

Klike sou **"Èd & FAQ"** nan meni "Plis" (oswa anba paj akèy la).

### Kategori FAQ

1. **Kont ak koneksyon**
   - Kijan pou kreye yon kont ?
   - Modpas ou bliye
   - Kijan pou chanje lang ?

2. **Kou ak aprantisaj**
   - Kijan pou aksè nan kou mwen yo ?
   - Telechaje kou yo ki pa anliy
   - Kijan Pwofesè IA a fonksyone ?

3. **Egzamen**
   - Kisa Mòd Siveye a ye ?
   - Eske similasyon yo se vrè kesyon yo ?

4. **Peyman ak abònman**
   - Kijan pou peye ?
   - Metòd peyman ki aksepte
   - Eske plan gratis a vrèman gratis ?

5. **Notifikasyon**
   - Kijan pou aktive notifikasyon push ?
   - Kijan pou enstale app sou telefòn ?

6. **Bilten ak nòt**
   - Kijan pou wè bilten mwen ?
   - Kilè bilten yo pibliye ?

### Sipò

Pou tout kesyon ki pa kouvri :
- Imèl : support@ecole-haitienne-ia.ht
- Kontakte lekòl ou

---

## 38. Depannaj

### Sèvè a pa demare

```bash
# Verifye Node.js
node --version  # dwe ≥ 20

# Verifye Bun
bun --version  # dwe ≥ 1

# Reyenstale depandans yo
rm -rf node_modules
bun install
```

### Baz done pa jwenn

```bash
# Rekreye baz la
bun run db:push

# Rechaje done yo
bun run scripts/seed.ts
bun run scripts/seed-extension.ts
bun run scripts/seed-extension-2.ts
bun run scripts/seed-school.ts
bun run scripts/seed-rag.ts
```

### Erè "Prisma Client validation"

```bash
# Reyenere kliyan Prisma
bun run db:generate

# Redemare sèvè a
bun run dev
```

### Service worker pa mete ajou

- **Chrome** : Zouti dev (F12) → Application → Service Workers → Unregister
- **Safari** : Safari → Devlope → Vid kach la
- **Firefox** : Zouti dev → Storage → Service Workers → Remove

### IA pa reponn

1. Verifye koneksyon Entènèt ou
2. Sèvis IA a ka tanporèman pa disponib
3. Eseye ankò nan kèk minit

### Webcam pa fonksyone (Mòd Siveye)

1. Verifye ke navigatè ou gen pèmèt pou aksè webcam
2. Chrome → Paramèt → Konfidansyalite → Paramèt sit → Kamera → Pèmèt
3. Eseye yon lòt navigatè (Chrome rekòmande)
4. Verifye pa gen okenn lòt aplikasyon ki itilize webcam la

### Notifikasyon push pa fonksyone

1. Verifye ke w aktive notifikasyon yo nan navigatè ou
2. Admin dwe konfigire kle VAPID yo
3. iOS : mande iOS 16.4+ ak enstalasyon PWA
4. Android : Chrome rekòmande

### Peyman an echwe

**Stripe** :
- Verifye kat ou (tès: 4242 4242 4242 4242)
- Verifye ke STRIPE_SECRET_KEY konfigire
- Kontakte bank ou si refize

**NatCash** :
- Verifye solde NatCash ou
- Konpoze *114# pou verifye kont ou
- Kontakte NatCash : natcash@bnc.ht

### Aplikasyon an lan

1. Fèmen lòt onglet yo nan navigatè a
2. Vide kach la : Ctrl+Shift+R (oswa Cmd+Shift+R)
3. Itilize Chrome oswa Edge (pi rapid pase Firefox)
4. Verifye koneksyon Entènèt ou

---

## 39. Sekirite

### Bon pratik

1. **Modpas** : omwen 8 karaktè, ki melanj lèt, chif, simbòl
2. **Pa pataje** idantifyan ou janm
3. **Dekonekte** sou òdinatè ki pataje yo
4. **HTTPS** : nan pwodiksyon, itilize toujou HTTPS
5. **Mete ajou** : kenbe sistèm nan ajou

### Done sansib

- **Modpas** yo chifre (bcrypt)
- **Sesyon** yo itilize JWT seki
- **Peyman** yo pa janm stoke nimewo kat
- **Log** yo jounalize (AuditLog, PaymentLog)

### Konfidansyalite minè

- Done elèv yo se **pwoteje**
- Paran yo kontwole aksè a done pitit yo
- Pwofesè yo pa wè sèlman elèv nan klas yo
- Administratè yo gen aksè global ak trasabilite

### Konfòmite

- Sistèm la respekte prensip **Kòd Timoun Ayisyen** an
- Done yo stoke lokalman (PC ki pa anliy) oswa nan cloud ki chwazi
- Pa gen okenn done vann a twazyèm pati

### Sovègad

**Pou SQLite lokal** :
- Kopye regilyèman fichye `db/custom.db`
- Stoke sou yon disk ekstèn oswa cloud

**Pou PostgreSQL cloud** :
- Konfigire sovègad otomatik (Supabase, Neon)
- Teste restorasyon an regilyèman

---

## 40. Glosè

| Mo | Definisyon |
|-----|-----------|
| **AF** | Anée Fondamantal (1e pou 9e) |
| **AI / IA** | Entelijans Atifisyèl |
| **API** | Application Programming Interface (entèfas pwogramasyon) |
| **Bakalorya** | Egzamen fen NS4 / Filozofi |
| **BNC** | Bank Nasyonal Kredi (operatè NatCash) |
| **Chunk** | Moso tèks (~500 karaktè) pou RAG |
| **Dashboard** | Tablo bò |
| **DB** | Database (Baz done) |
| **Disètasyon** | Redaksyon filozofik estriktire |
| **JWT** | JSON Web Token (jeto otantifikasyon) |
| **MENFP** | Ministè Edikasyon Nasyonal ak Fòmasyon Pwofesyonèl |
| **Mobile Money** | Lajan mobil (NatCash, MonCash) |
| **NS** | Nouvo Segondè (NS1 pou NS4) |
| **OCR** | Optical Character Recognition (Rekonèsans Optik Karaktè) |
| **PWA** | Progressive Web App (aplikasyon web pwogresif) |
| **RAG** | Retrieval Augmented Generation |
| **Service Worker** | Skript an fon pou kach ak notifikasyon |
| **SQLite** | Baz done lejè (sèl fichye) |
| **STT** | Speech-to-Text (rekonèsans vwa) |
| **TTS** | Text-to-Speech (sentes vwa) |
| **VAPID** | Voluntary Application Server Identification (kle pou push) |
| **Webhook** | Callback HTTP otomatik |
| **Web Push** | Notifikasyon push pou navigatè |

---

## KONTAK — Contact

**Ekòl Ayisyèn IA**
- Imèl : support@ecole-haitienne-ia.ht
- Sit wèb : [URL lekòl ou]
- Sekirite : security@ecole-haitienne-ia.ht

---

## RANDEZ-VOUS — Mémoire

© 2026 Ekòl Ayisyèn IA

**"Aprann. Konprann. Reisi."**
**"Apprendre. Comprendre. Réussir."**

Liv sa a se yon dokiman ofisyèl Ekòl Ayisyèn IA. Tout dwèt rezève.

---

*Fin du livre — Fen liv la*

---

## 41. Codes d'accès démo (7 jours)

### Comment ça marche

L'École Haïtienne IA propose un système de **codes d'accès temporaires** pour permettre aux utilisateurs de tester la plateforme gratuitement pendant 7 jours.

### Étape 1 : Appeler

Appelez le **509 3994-7674** pour obtenir votre code d'accès.

L'administrateur vous demandera :
- Votre numéro de téléphone
- Votre nom (optionnel)

### Étape 2 : Recevoir le code

L'administrateur génère un code unique à 8 caractères (ex: `ABCD1234`) lié à votre numéro de téléphone. Il vous communique ce code par téléphone.

### Étape 3 : Créer un compte

1. Allez sur la plateforme
2. Cliquez sur **"Essayer la démo"**
3. Cliquez sur **"Créer un compte"** (si vous n'en avez pas)
4. Remplissez le formulaire (prénom, nom, email, mot de passe, rôle = Élève)

### Étape 4 : Entrer le code

1. Revenez sur la page **"Essayer la démo"**
2. Entrez votre code à 8 caractères dans le champ
3. Cliquez sur **"Vérifier"** — le système confirme que le code est valide
4. Cliquez sur **"Activer l'accès"**
5. Vous êtes redirigé vers votre tableau de bord

### Pendant les 7 jours

Vous avez accès à :
- ✅ Tous les cours (1re AF à NS4/Philosophie)
- ✅ Professeurs IA (5 questions par jour)
- ✅ Examens blancs (2 par jour)
- ✅ Bibliothèque de ressources
- ✅ Mode hors ligne (PWA)
- ✅ IA vocale (lecture des réponses)

### Après les 7 jours

Votre accès se termine automatiquement. Pour continuer :
1. Allez sur **"Premium"** (ou "Tarifs")
2. Choisissez un plan :
   - Élève Premium : 500 HTG/mois
   - Premium Annuel : 5000 HTG/an (2 mois offerts)
3. Payez via NatCash, Stripe, ou autre

### Règles anti-abus

- **Un code = une seule utilisation** : un code déjà utilisé ne peut plus servir
- **Un numéro = un code tous les 30 jours** : vous devez attendre 30 jours avant de demander un nouveau code démo
- **Pas de double code** : si vous avez déjà un code actif, vous ne pouvez pas en générer un autre
- **Le code expire automatiquement** après 7 jours

### Pour les administrateurs

#### Générer un code

1. Connectez-vous en tant qu'admin
2. Menu **"Plus"** → **"Gestion codes démo"**
3. Cliquez sur **"Générer un code"**
4. Entrez le numéro de téléphone de l'appelant
5. Cliquez sur **"Générer le code"**
6. Le code apparaît — communiquez-le à l'appelant

#### Suivre les codes

- **Statistiques** : total, actifs, utilisés, expirés, révoqués, convertis en payant
- **Tableau** : tous les codes avec statut, date, utilisateur
- **Filtres** : par statut
- **Révocation** : vous pouvez révoquer un code à tout moment

### FAQ codes démo

**Q : Puis-je prolonger mon accès démo ?**
R : Non, mais vous pouvez souscrire à un plan payant pour continuer.

**Q : Mon code ne fonctionne pas, que faire ?**
R : Vérifiez que vous avez bien saisi les 8 caractères. Si le problème persiste, appelez à nouveau le 509 3994-7674.

**Q : Puis-je partager mon code avec un ami ?**
R : Non, le code est lié à votre numéro de téléphone et ne peut être utilisé qu'une seule fois.

**Q : Que se passe-t-il si je n'utilise pas mon code ?**
R : Le code expire automatiquement après 7 jours, même si vous ne l'avez pas utilisé.

---

## 42. Déploiement cloud (Vercel + Supabase)

### Pour déployer en ligne

L'application peut être déployée sur le cloud pour un accès 24/7 depuis n'importe quel appareil.

### Étapes principales

1. **Mettre le code sur GitHub**
2. **Créer une base Supabase** (PostgreSQL gratuit, 500 Mo)
3. **Modifier le schéma Prisma** : `provider = "postgresql"`
4. **Déployer sur Vercel** (gratuit, 100 GB trafic/mois)
5. **Configurer les variables** d'environnement (DATABASE_URL, JWT_SECRET, etc.)
6. **Tester** l'application en ligne

### Capacité

- ~5 000 utilisateurs sur le plan gratuit
- ~50 000 utilisateurs sur les plans Pro (~$45/mois)

### Voir le guide complet

Un guide détaillé est disponible dans le fichier **`DEPLOIEMENT.md`** (ou `DEPLOIEMENT_CLOUD.md` dans le dossier download).

---

