# 🚀 GUIDE DE DÉPLOIEMENT CLOUD — Vercel + Supabase

## Déployer l'École Haïtienne IA en ligne pour un accès 24/7

Ce guide explique comment déployer l'application sur le cloud (gratuit) pour qu'elle soit accessible depuis n'importe quel appareil, n'importe quand, partout en Haïti.

---

## 📋 Vue d'ensemble

| Composant | Plateforme | Coût | Rôle |
|-----------|-----------|------|------|
| **Frontend + API** | Vercel | Gratuit (100 GB/mois) | Héberge l'app Next.js |
| **Base de données** | Supabase | Gratuit (500 Mo) | PostgreSQL managé |
| **Stockage fichiers** | Supabase Storage | Gratuit (1 Go) | Pour uploads PDF/images |
| **Nom de domaine** | Vercel (sous-domaine) | Gratuit | URL d'accès |

**Capacité** : ~5 000 utilisateurs simultanés sur le plan gratuit.

---

## ÉTAPE 1 : Préparer le code source

### 1.1 Mettre le code sur GitHub

Si ce n'est pas déjà fait :

```bash
# Initialiser Git
cd /chemin/vers/ecole-haitienne-ia
git init
git add .
git commit -m "Initial commit - École Haïtienne IA"

# Créer un repo sur GitHub (https://github.com/new)
# Nom : ecole-haitienne-ia
# Privé ou public : votre choix

# Connecter et pousser
git remote add origin https://github.com/VOTRE-USERNAME/ecole-haitienne-ia.git
git branch -M main
git push -u origin main
```

### 1.2 Vérifier le fichier .gitignore

Assurez-vous que ces lignes sont dans `.gitignore` :

```
node_modules/
.next/
.env
db/
*.db
public/uploads/
```

---

## ÉTAPE 2 : Créer la base de données Supabase

### 2.1 Créer un compte

1. Allez sur https://supabase.com
2. Cliquez sur **"Start your project"**
3. Connectez-vous avec GitHub (plus simple)

### 2.2 Créer un nouveau projet

1. Cliquez sur **"New Project"**
2. Remplissez :
   - **Name** : `ecole-haitienne-ia`
   - **Database Password** : choisissez un mot de passe fort (NOTEZ-LE !)
   - **Region** : `US East (Northern Virginia)` ou `South America (São Paulo)` (le plus proche d'Haïti)
   - **Pricing Plan** : Free
3. Cliquez sur **"Create new project"**
4. Attendez 2-3 minutes (provisioning)

### 2.3 Récupérer l'URL de connexion

1. Allez dans **Project Settings** (⚙️ en bas à gauche)
2. **Database**
3. Dans la section **Connection string**, copiez l'URL :
   ```
   postgresql://postgres:[VOTRE-MOT-DE-PASSE]@db.[VOTRE-PROJET].supabase.co:5432/postgres
   ```

### 2.4 Modifier le schéma Prisma pour PostgreSQL

Dans le fichier `prisma/schema.prisma`, changez :

```prisma
datasource db {
  provider = "postgresql"  // <-- changé de "sqlite"
  url      = env("DATABASE_URL")
}
```

### 2.5 Pousser le schéma vers Supabase

Sur votre machine locale :

```bash
# Définir l'URL temporairement
export DATABASE_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@db.VOTRE_PROJET.supabase.co:5432/postgres"

# Pousser le schéma
bun run db:push

# Charger les données initiales
bun run scripts/seed.ts
bun run scripts/seed-extension.ts
bun run scripts/seed-extension-2.ts
bun run scripts/seed-school.ts
bun run scripts/seed-rag.ts
```

Vérifiez sur Supabase → Table Editor : vous devriez voir les tables remplies.

---

## ÉTAPE 3 : Déployer sur Vercel

### 3.1 Créer un compte Vercel

1. Allez sur https://vercel.com
2. Cliquez sur **"Sign Up"**
3. Connectez-vous avec GitHub (même compte que Supabase)

### 3.2 Importer le projet

1. Cliquez sur **"Add New..."** → **"Project"**
2. Importez votre repo `ecole-haitienne-ia`
3. Vercel détecte automatiquement Next.js

### 3.3 Configurer les variables d'environnement

Dans la section **"Environment Variables"**, ajoutez :

| Key | Value | Description |
|-----|-------|-------------|
| `DATABASE_URL` | `postgresql://postgres:...@db.xxx.supabase.co:5432/postgres` | URL Supabase |
| `JWT_SECRET` | `votre-secret-jwt-tres-long-et-aleatoire` | Clé JWT (32+ caractères) |
| `NEXT_PUBLIC_APP_URL` | `https://ecole-haitienne-ia.vercel.app` | URL de l'app |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | *(voir section notifications)* | Pour push (optionnel) |
| `VAPID_PRIVATE_KEY` | *(voir section notifications)* | Pour push (optionnel) |
| `STRIPE_SECRET_KEY` | `sk_test_...` | Pour paiements Stripe (optionnel) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_test_...` | Pour Stripe client (optionnel) |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` | Pour webhook Stripe (optionnel) |
| `NATCASH_MERCHANT_ID` | `...` | Pour NatCash (optionnel) |
| `NATCASH_API_KEY` | `...` | Pour NatCash (optionnel) |
| `NATCASH_API_SECRET` | `...` | Pour NatCash (optionnel) |

### 3.4 Déployer

1. Cliquez sur **"Deploy"**
2. Attendez 2-3 minutes (build + deploy)
3. Votre app est en ligne sur : `https://ecole-haitienne-ia.vercel.app` (ou similaire)

### 3.5 Vérifier le déploiement

1. Ouvrez l'URL Vercel
2. Connectez-vous avec `admin@demo.ht` / `demo123`
3. Vérifiez que tout fonctionne

---

## ÉTAPE 4 : Configurer un nom de domaine personnalisé (optionnel)

### 4.1 Acheter un domaine

- **Recommandé** : `.ht` (ex: `ecole-haitienne.ht`) via https://nic.ht
- **Alternative** : `.com` via Namecheap, GoDaddy

### 4.2 Configurer sur Vercel

1. Vercel Dashboard → votre projet → **Settings** → **Domains**
2. Cliquez sur **"Add"**
3. Entrez votre domaine : `ecole-haitienne.ht`
4. Vercel vous donne les enregistrements DNS à configurer :
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
5. Configurez ces enregistrements chez votre registrar
6. Attendez la propagation DNS (jusqu'à 24-48h)
7. Vercel émet automatiquement un certificat SSL (HTTPS)

### 4.3 Mettre à jour NEXT_PUBLIC_APP_URL

Une fois le domaine actif, mettez à jour la variable :
```
NEXT_PUBLIC_APP_URL=https://ecole-haitienne.ht
```

Et redéployez.

---

## ÉTAPE 5 : Configurer les paiements (optionnel)

### 5.1 Stripe

1. Créez un compte sur https://stripe.com
2. Récupérez les clés dans **Developers → API keys**
3. Ajoutez dans Vercel :
   - `STRIPE_SECRET_KEY` = `sk_live_...`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = `pk_live_...`
4. Configurez le webhook :
   - URL : `https://votre-domaine.com/api/payment/stripe/webhook`
   - Events : `checkout.session.completed`, `payment_intent.payment_failed`
   - Copiez le secret dans `STRIPE_WEBHOOK_SECRET`

### 5.2 NatCash

1. Contactez `natcash@bnc.ht` pour un compte marchand
2. Obtenez vos identifiants
3. Ajoutez dans Vercel :
   - `NATCASH_MERCHANT_ID`
   - `NATCASH_API_KEY`
   - `NATCASH_API_SECRET`
4. Configurez le webhook chez NatCash :
   - URL : `https://votre-domaine.com/api/payment/natcash/webhook`

---

## ÉTAPE 6 : Configurer les notifications push (optionnel)

### 6.1 Générer les clés VAPID

Sur votre machine locale :

```bash
npx web-push generate-vapid-keys
```

Vous obtenez :
```
Public Key:  BNbx...
Private Key: 7Hx...
```

### 6.2 Ajouter dans Vercel

- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` = clé publique
- `VAPID_PRIVATE_KEY` = clé privée
- `VAPID_SUBJECT` = `mailto:contact@votre-domaine.com`

Redéployez.

---

## ÉTAPE 7 : Gérer les codes démo

### 7.1 Le système de codes démo

L'École Haïtienne IA utilise un système de codes d'accès temporaires :

1. **Un utilisateur appelle** le `509 3994-7674`
2. **Vous (admin)** générez un code lié à son numéro de téléphone
3. **L'utilisateur** entre le code sur la page Démo
4. **Le code est valide 7 jours**
5. **Après 7 jours**, l'utilisateur doit payer

### 7.2 Générer un code

1. Connectez-vous en tant qu'admin
2. Menu **"Plus"** → **"Gestion codes démo"**
3. Cliquez sur **"Générer un code"**
4. Entrez :
   - **Numéro de téléphone** de l'appelant (ex: +509 3700 1234)
   - **Nom de l'appelant** (optionnel)
   - **Notes** (optionnel)
5. Cliquez sur **"Générer le code"**
6. Le code apparaît (8 caractères, ex: `ABCD1234`)
7. **Communiquez ce code à l'appelant** (par téléphone)

### 7.3 Suivre les codes

Dans la page **"Gestion codes démo"**, vous voyez :

- **Statistiques** : total, actifs, utilisés, expirés, révoqués, convertis en payant
- **Tableau** : tous les codes avec statut, date, utilisateur
- **Filtres** : par statut (actifs, utilisés, expirés, révoqués)
- **Révocation** : vous pouvez révoquer un code à tout moment

### 7.4 Règles anti-abus

- Un code = **une seule utilisation**
- Un numéro de téléphone = **un code tous les 30 jours** maximum
- Un code expire automatiquement après **7 jours**
- Un utilisateur ne peut pas avoir **2 codes actifs** simultanément

---

## ÉTAPE 8 : Maintenance et mises à jour

### 8.1 Mettre à jour l'application

```bash
# Sur votre machine locale
git add .
git commit -m "Mise à jour : nouvelles fonctionnalités"
git push origin main
```

Vercel redéploie automatiquement (2-3 min).

### 8.2 Sauvegarder la base de données

**Sur Supabase** :
1. Project Settings → Database → Backups
2. Activez les backups automatiques (daily)
3. Pour télécharger un backup : Table Editor → Export

### 8.3 Monitorer l'application

**Vercel Analytics** :
- Dashboard → Analytics
- Voir le trafic, les pages les plus visitées

**Supabase Dashboard** :
- Voir l'utilisation de la DB (taille, requêtes)
- Alertes si la limite gratuite approche

### 8.4 Gérer les utilisateurs

Sur Supabase → Table Editor → `User` :
- Voir tous les utilisateurs
- Modifier les rôles (changer `STUDENT` en `TEACHER` par exemple)
- Désactiver un compte (`status` = `SUSPENDED`)

---

## ÉTAPE 9 : Migration de SQLite vers PostgreSQL

Si vous avez déjà des données en SQLite local et voulez les migrer vers Supabase :

### 9.1 Exporter depuis SQLite

```bash
# Installer prisma-dump (ou utiliser un script Node)
bun run scripts/export-sqlite.ts
```

### 9.2 Importer dans PostgreSQL

```bash
# Le schéma est déjà poussé par db:push
# Pour les données, utilisez un script de migration
bun run scripts/migrate-to-postgres.ts
```

---

## ÉTAPE 10 : Plan de scale-up

### 10.1 Quand passer au plan payant ?

| Signal | Action |
|--------|--------|
| > 5 000 utilisateurs | Supabase Pro ($25/mois) |
| > 100 GB trafic/mois | Vercel Pro ($20/mois) |
| > 500 Mo DB | Supabase Pro |
| Besoin de backups quotidiens | Supabase Pro |
| Domaine personnalisé | Vercel Pro (inclus) |

### 10.2 Capacités par plan

| Plan | Utilisateurs | DB | Trafic | Coût/mois |
|------|-------------|-----|--------|-----------|
| Gratuit | ~5 000 | 500 Mo | 100 GB | 0 |
| Pro | ~50 000 | 8 Go | 1 TB | ~$45 |
| Enterprise | 100 000+ | Illimité | Illimité | Sur devis |

---

## 🆘 Dépannage

### Le déploiement Vercel échoue

```
Error: Can't resolve 'sqlite3'
```

**Solution** : Vérifiez que `prisma/schema.prisma` utilise `postgresql` et non `sqlite`.

```bash
# Régénérez le client
bun run db:generate
git add .
git commit -m "Fix: switch to postgresql"
git push
```

### La base Supabase est vide

**Solution** : Exécutez les seeds contre la DB Supabase :

```bash
export DATABASE_URL="postgresql://postgres:...@db.xxx.supabase.co:5432/postgres"
bun run db:push
bun run scripts/seed.ts
bun run scripts/seed-extension.ts
bun run scripts/seed-extension-2.ts
bun run scripts/seed-school.ts
bun run scripts/seed-rag.ts
```

### L'API renvoie 500

Vérifiez les logs Vercel :
1. Vercel Dashboard → votre projet → **Logs**
2. Cherchez l'erreur
3. Vérifiez que `DATABASE_URL` est correctement configurée

### Les paiements Stripe ne fonctionnent pas

1. Vérifiez que vous êtes en mode **Live** (pas Test)
2. Vérifiez le webhook : Stripe Dashboard → Developers → Webhooks
3. Vérifiez `STRIPE_WEBHOOK_SECRET`

### Les notifications push ne marchent pas

1. Vérifiez les clés VAPID
2. Testez sur Chrome desktop d'abord
3. iOS nécessite 16.4+ et installation PWA

---

## 📞 Support

- **Vercel** : https://vercel.com/help
- **Supabase** : https://supabase.com/docs
- **Stripe** : https://support.stripe.com
- **NatCash** : natcash@bnc.ht

---

## ✅ Checklist de déploiement

- [ ] Code sur GitHub
- [ ] Compte Supabase créé
- [ ] Projet Supabase créé
- [ ] `DATABASE_URL` copié
- [ ] Schéma Prisma modifié pour `postgresql`
- [ ] `bun run db:push` exécuté avec succès
- [ ] Seeds chargés dans Supabase
- [ ] Compte Vercel créé
- [ ] Projet importé sur Vercel
- [ ] Variables d'environnement configurées
- [ ] Premier déploiement réussi
- [ ] Test de connexion avec compte démo
- [ ] (Optionnel) Domaine personnalisé configuré
- [ ] (Optionnel) Stripe configuré
- [ ] (Optionnel) NatCash configuré
- [ ] (Optionnel) Notifications push activées
- [ ] Codes démo générés pour les premiers utilisateurs
- [ ] Backup automatique Supabase activé

---

© 2026 École Haïtienne IA — *Apprendre. Comprendre. Réussir.*
