# 📚 École Haïtienne IA — Guide d'installation

> Plateforme pédagogique haïtienne assistée par IA.
> Du 1re AF à la NS4/Philosophie.

Ce guide explique comment installer la plateforme :

1. **Version PC offline** — fonctionne sans connexion, base de données locale
2. **Version Cloud en ligne** — accessible partout, gratuite (Vercel + Supabase)
3. **Application mobile** — installable sur Android et iPhone (PWA)

---

## 🖥️ Option 1 — Version PC offline (recommandé pour les écoles)

### Prérequis
- **Système** : Windows 10+, macOS 11+, ou Linux Ubuntu 20.04+
- **RAM** : 4 Go minimum (8 Go recommandé)
- **Disque** : 2 Go libres
- **Logiciels** :
  - [Node.js 20+](https://nodejs.org)
  - [Bun](https://bun.sh) (gestionnaire de paquets rapide)

### Étapes

```bash
# 1. Cloner le projet
git clone <url-du-projet>
cd ecole-haitienne-ia

# 2. Installer les dépendances
bun install

# 3. Configurer la base de données SQLite (fichier local)
echo 'DATABASE_URL="file:./db/custom.db"' > .env
echo 'JWT_SECRET="votre-secret-jwt-tres-long-et-aleatoire"' >> .env

# 4. Créer la base
bun run db:push

# 5. Charger le contenu initial
bun run scripts/seed.ts
bun run scripts/seed-extension.ts

# 6. Lancer le serveur
bun run dev
```

→ Ouvrez **http://localhost:3000** dans votre navigateur.

### Sauvegarde
- Base de données : fichier unique `db/custom.db`
- Pour sauvegarder : copiez ce fichier sur un disque externe
- Pour restaurer : remplacez le fichier

### Comptes par défaut
- `eleve@demo.ht` / `demo123` — Élève
- `parent@demo.ht` / `demo123` — Parent
- `prof@demo.ht` / `demo123` — Enseignant
- `admin@demo.ht` / `demo123` — Administrateur
- `super@demo.ht` / `demo123` — Super Admin

> ⚠️ **Changez le JWT_SECRET en production !**

---

## ☁️ Option 2 — Version Cloud (gratuite, recommandée pour usage partagé)

### Plateformes recommandées

| Composant | Plateforme | Plan gratuit | Limite |
|-----------|-----------|--------------|--------|
| Frontend | [Vercel](https://vercel.com) | Hobby | 100 GB trafic/mois |
| Base de données | [Supabase](https://supabase.com) | Free | 500 Mo, 50 000 lignes |
| Alternative DB | [Neon](https://neon.tech) | Free | 0,5 Go, 100h compute/mois |
| Alternative DB | [Railway](https://railway.app) | Trial | 500h/mois |

### Étapes

#### A. Préparer la base PostgreSQL

1. Créez un compte **Supabase** ou **Neon**
2. Créez un nouveau projet PostgreSQL
3. Copiez l'URL de connexion (`postgresql://...`)

#### B. Modifier le schéma Prisma pour PostgreSQL

Éditez `prisma/schema.prisma` :

```prisma
datasource db {
  provider = "postgresql"  // ← changer sqlite en postgresql
  url      = env("DATABASE_URL")
}
```

#### C. Pousser le schéma et les données

```bash
# Variables d'environnement
export DATABASE_URL="postgresql://user:password@host:5432/dbname"
export JWT_SECRET="votre-secret-jwt-tres-long"

# Schéma
bun run db:push

# Données
bun run scripts/seed.ts
bun run scripts/seed-extension.ts
```

#### D. Déployer sur Vercel

1. Connectez votre repo GitHub à [Vercel](https://vercel.com)
2. Ajoutez les variables d'environnement :
   - `DATABASE_URL` = votre URL Supabase
   - `JWT_SECRET` = votre secret JWT
3. Déployez — Vercel détecte Next.js automatiquement
4. Votre app est en ligne sur `https://votre-projet.vercel.app`

### Mise à jour des données
- Modifier le contenu via l'interface admin
- Ou re-exécuter les scripts de seed

---

## 📱 Option 3 — Application mobile (PWA installable)

L'application web est une **PWA** (Progressive Web App) — installable comme une app native sur Android et iPhone.

### Sur Android (Chrome)
1. Ouvrez Chrome sur Android
2. Allez sur l'URL de la plateforme
3. Menu ⋮ → **Ajouter à l'écran d'accueil**
4. Confirmez. L'app apparaît comme une icône native

### Sur iPhone (Safari)
1. Ouvrez Safari
2. Allez sur l'URL
3. Bouton Partager ⬆️
4. **Sur l'écran d'accueil**
5. Donnez un nom, validez

### Fonctionnement hors ligne
- Les cours déjà consultés sont mis en cache
- Les examens nécessitent une connexion (pour la correction IA)
- Le professeur IA nécessite une connexion

---

## 🔄 Mode hybride (écoles avec connexion instable)

Pour les régions où la connexion est intermittente :

1. **École** : Installez la version PC offline sur un ordinateur local
2. **Synchronisation périodique** :
   - Quand internet est disponible, l'app synchronise
   - Le service worker met en cache les nouveaux cours
3. **Élèves à la maison** : Utilisent la PWA sur leurs téléphones

### Architecture recommandée

```
[Élève smartphone] ──→ [PWA installée]
                          ↓
                    [École PC offline]
                          ↓ (sync périodique)
                    [Cloud central Vercel+Supabase]
```

---

## 🚀 Performance et scalabilité

### Optimisations incluses
- **Service Worker** : cache automatique des ressources
- **Code splitting** : chargement à la demande des modules
- **Pagination** : sur toutes les listes (questions, examens)
- **Index DB** : sur tous les champs fréquemment recherchés
- **State management** : Zustand (léger)

### Limites par plateforme

| Plateforme | Élèves recommandés | Notes |
|-----------|---------------------|-------|
| PC offline (SQLite) | 1–500 | Par école |
| Vercel + Supabase | 5 000 | Plan gratuit |
| Railway + PostgreSQL | 1 000 | Plan gratuit |
| Vercel Pro + Neon Pro | 100 000+ | Plans payants |

---

## 🛠️ Développement

```bash
# Démarrer en mode dev
bun run dev

# Lint
bun run lint

# Modifier le schéma de base
bun run db:push  # applique
bun run db:migrate  # crée une migration

# Réinitialiser la base
bun run db:reset
```

### Structure du projet

```
ecole-haitienne-ia/
├── prisma/
│   └── schema.prisma          # Schéma DB (30+ tables)
├── scripts/
│   ├── seed.ts                # Données initiales
│   └── seed-extension.ts      # Programmes haïtiens
├── src/
│   ├── app/
│   │   ├── api/               # Routes API (Next.js)
│   │   ├── layout.tsx
│   │   └── page.tsx           # Page principale (SPA)
│   ├── components/
│   │   ├── ui/                # Composants shadcn/ui
│   │   ├── views.tsx          # Home, Login, Register
│   │   ├── student-views.tsx  # Dashboard élève, cours, examens
│   │   └── role-views.tsx     # Parent, Enseignant, Admin, Bulletin
│   └── lib/
│       ├── auth.ts            # JWT + bcrypt
│       ├── ai-teacher.ts      # LLM professeurs IA
│       ├── store.ts           # Zustand store
│       └── db.ts              # Prisma client
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── offline.html          # Page offline
└── package.json
```

---

## 🆘 Dépannage

### Le serveur ne démarre pas
```bash
# Vérifier la version de Node
node --version  # doit être ≥ 20

# Vérifier Bun
bun --version  # doit être ≥ 1

# Réinstaller les dépendances
rm -rf node_modules
bun install
```

### Base de données introuvable
```bash
# Recréer la DB
bun run db:push
bun run scripts/seed.ts
```

### Erreur "Prisma Client validation"
```bash
# Régénérer le client
bun run db:generate

# Redémarrer le serveur
bun run dev
```

### Service worker ne se met pas à jour
- Chrome : Outils dev → Application → Service Workers → Unregister
- Safari : Safari → Développer → Vider le cache

---

## 📞 Support

Pour toute question :
- Email : support@ecole-haitienne-ia.ht
- Documentation : voir le code source
- Communauté : venir discuter sur le forum

---

## 📄 Licence

Ce projet est mis à disposition pour un usage éducatif en Haïti.
Le contenu pédagogique est libre d'utilisation pour les écoles haïtiennes.

**Note importante** : Le contenu officiel du MENFP doit être vérifié auprès des sources officielles.
Les examens blancs sont des simulations alignées sur les compétences connues, et non des prédictions de l'examen officiel.

---

© 2026 École Haïtienne IA — *Apprendre. Comprendre. Réussir.*
