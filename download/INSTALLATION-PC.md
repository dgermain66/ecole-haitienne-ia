# École Haïtienne IA — Installation Locale sur PC

Ce guide vous permet d'installer une copie complète de la plateforme sur un ordinateur personnel, sans dépendre d'Internet (après installation).

## Prérequis

- **Windows 10/11**, **macOS 11+**, ou **Linux** (Ubuntu 20.04+, Debian 11+)
- **8 Go de RAM** minimum (16 Go recommandé pour la génération IA)
- **5 Go d'espace disque**
- **Connexion Internet** pour le téléchargement initial et l'IA (les professeurs IA)

---

## Étape 1 — Installer Node.js

### Windows
1. Téléchargez Node.js LTS : https://nodejs.org/dist/v22.11.0/node-v22.11.0-x64.msi
2. Exécutez l'installeur et suivez les étapes.

### macOS
```bash
# Avec Homebrew (recommandé)
brew install node@22
```

### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Vérifiez l'installation :
```bash
node --version  # doit afficher v22.x
npm --version   # doit afficher 10.x
```

---

## Étape 2 — Installer Bun (gestionnaire de paquets rapide)

```bash
# Windows (PowerShell)
irm bun.sh/install.ps1 | iex

# macOS / Linux
curl -fsSL https://bun.sh/install | bash
```

---

## Étape 3 — Télécharger le projet

Téléchargez l'archive ZIP du projet depuis le dépôt, ou clonez-le :
```bash
git clone https://github.com/ecole-haitienne-ia/app.git
cd app
```

---

## Étape 4 — Installer les dépendances

```bash
bun install
```

---

## Étape 5 — Configurer la base de données locale

La base de données SQLite est utilisée par défaut (aucune installation séparée nécessaire).

```bash
# Créer le fichier .env
echo "DATABASE_URL=file:./db/custom.db" > .env
echo "JWT_SECRET=changez-ce-secret-en-production-$(openssl rand -hex 16)" >> .env
echo "NODE_ENV=development" >> .env

# Initialiser la base
bun run db:push

# Charger les données (curriculum, questions, examens, utilisateurs)
bun run scripts/seed.ts
bun run scripts/seed-extended.ts
```

---

## Étape 6 — Démarrer l'application

```bash
bun run dev
```

Ouvrez votre navigateur sur : **http://localhost:3000**

L'application fonctionne maintenant sur votre PC. Pour un usage sans Internet, les professeurs IA ne seront pas disponibles (ils nécessitent une connexion API), mais tous les cours, examens et questions sont accessibles hors-ligne.

---

## Étape 7 — Installer comme application desktop (PWA)

Une fois l'application ouverte dans Chrome/Edge :

1. Cliquez sur l'icône **"Installer"** dans la barre d'adresse (ou menu ⋮ → "Installer l'application")
2. L'application apparaîtra dans votre menu Démarrer/Applications
3. Elle s'ouvrira dans sa propre fenêtre, comme un logiciel installé

---

## Comptes de démonstration

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Élève | eleve@demo.ht | demo123 |
| Parent | parent@demo.ht | demo123 |
| Enseignant | prof@demo.ht | demo123 |
| Admin | admin@demo.ht | demo123 |
| Super Admin | super@demo.ht | demo123 |

---

## Sauvegarde de la base de données

La base de données SQLite est dans `db/custom.db`. Pour la sauvegarder :

```bash
# Copier le fichier
cp db/custom.db "backup-$(date +%Y%m%d).db"

# Ou créer un dump SQL
bunx prisma db pull
```

---

## Mise à jour

```bash
git pull origin main
bun install
bun run db:push
# Relancer l'app
bun run dev
```

---

## Dépannage

### L'application ne démarre pas
- Vérifiez que le port 3000 n'est pas utilisé : `lsof -i :3000` (macOS/Linux)
- Vérifiez que Node.js est bien installé : `node --version`

### Erreur "Prisma Client not found"
```bash
bunx prisma generate
```

### Réinitialiser la base de données
```bash
rm db/custom.db
bun run db:push
bun run scripts/seed.ts
bun run scripts/seed-extended.ts
```

---

## Mode hors-ligne

L'application fonctionne hors-ligne pour :
- ✅ Lecture des cours
- ✅ Passation d'examens
- ✅ Quiz et exercices

L'application nécessite Internet pour :
- ❌ Professeurs IA (LLM)
- ❌ Génération de nouvelles questions
- ❌ Évaluation de dissertation

---

## Support

Pour toute question : contact@ecole-haitienne-ia.ht
