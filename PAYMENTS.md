# 💳 Intégrations Paiement — Stripe + NatCash + MonCash

Guide complet pour activer les vrais paiements sur l'École Haïtienne IA.

---

## 🌍 Stripe (International, Diaspora)

Stripe est idéal pour la diaspora haïtienne qui veut payer en USD/EUR avec carte bancaire internationale.

### 1. Créer un compte Stripe

1. Allez sur https://dashboard.stripe.com/register
2. Complétez la vérification (identité, entreprise)
3. Récupérez vos clés dans **Developers → API keys** :
   - `pk_test_...` (publishable, côté client)
   - `sk_test_...` (secret, côté serveur)
   - `pk_live_...` / `sk_live_...` pour la production

### 2. Configurer les variables d'environnement

Dans `.env` :

```bash
STRIPE_SECRET_KEY="sk_test_votre_cle_secrete"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_votre_cle_publique"
STRIPE_WEBHOOK_SECRET="whsec_votre_secret_webhook"
NEXT_PUBLIC_APP_URL="https://votre-domaine.com"
```

### 3. Configurer le webhook Stripe

1. Allez dans **Developers → Webhooks → Add endpoint**
2. URL : `https://votre-domaine.com/api/payment/stripe/webhook`
3. Événements à écouter :
   - `checkout.session.completed`
   - `payment_intent.payment_failed`
4. Copiez le **Signing secret** (`whsec_...`) dans `STRIPE_WEBHOOK_SECRET`

### 4. Tester en local

Stripe CLI pour rediriger les webhooks en local :

```bash
# Installer Stripe CLI
# https://stripe.com/docs/stripe-cli

# Login
stripe login

# Forward webhooks vers votre serveur local
stripe listen --forward-to localhost:3000/api/payment/stripe/webhook

# Faire un paiement test
stripe trigger checkout.session.completed
```

### 5. Modes test vs production

- **Test** : `sk_test_...` + carte `4242 4242 4242 4242`
- **Live** : `sk_live_...` + vraie carte

### 6. Flow de paiement

```
Utilisateur → /pricing → Choisir plan → Stripe Checkout → Carte → 
→ Webhook /api/payment/stripe/webhook → confirmPayment() → Abonnement activé
```

---

## 🇭🇹 NatCash (BNC, Haïti)

NatCash est le mobile money de la Banque Nationale de Crédit (BNC). Parfait pour les paiements en gourdes (HTG).

### 1. Demander un compte marchand NatCash

Contactez NatCash Business :
- **Email** : natcash@bnc.ht
- **Téléphone** : +509 2812-0000
- **Site** : https://www.natcash.net

Documents requis généralement :
- Identité légale de l'école
- Numéro d'identification fiscale (NIF)
- Compte bancaire BNC
- Formulaire marchand

### 2. Récupérer les identifiants API

Après validation, NatCash vous fournira :
- **Merchant ID** : identifiant unique marchand
- **API Key** : clé publique
- **API Secret** : clé secrète
- **Webhook URL de confirmation** : à configurer chez NatCash

### 3. Configurer les variables d'environnement

```bash
NATCASH_MERCHANT_ID="votre_merchant_id"
NATCASH_API_KEY="votre_api_key"
NATCASH_API_SECRET="votre_api_secret"
NATCASH_WEBHOOK_SECRET="votre_webhook_secret"
NATCASH_API_BASE_URL="https://api.natcash.net"
```

### 4. Configurer le webhook NatCash

Indiquez à NatCash l'URL suivante :
```
https://votre-domaine.com/api/payment/natcash/webhook
```

NatCash enverra des notifications JSON avec le format :
```json
{
  "transactionId": "NC-12345678",
  "status": "SUCCESS",  // SUCCESS | FAILED | CANCELLED
  "reference": "payment_id_de_la_base",
  "amount": 500,
  "currency": "HTG",
  "paidAt": "2026-01-15T10:30:00Z"
}
```

### 5. ⚠️ Note importante sur l'API NatCash

L'API NatCash Business n'est **pas publiquement documentée**. Les endpoints exacts et le format doivent être confirmés avec NatCash Business.

L'implémentation dans `/src/lib/natcash-server.ts` suit le standard des APIs de mobile money :
- POST `/v1/payments/request` — Créer une demande
- GET `/v1/payments/{id}/status` — Vérifier le statut
- POST votre webhook — Recevoir les notifications

**En mode démo (sans credentials)** : les paiements sont simulés et confirment automatiquement. Idéal pour tester l'UX sans frais.

---

## 📱 MonCash (Digicel, Haïti)

MonCash est le mobile money de Digicel Haïti. Alternative à NatCash.

### 1. Demander l'accès

Contactez MonCash Business :
- **Email** : moncash@digicelgroup.com
- **Site** : https://moncashbutton.digicelgroup.com

### 2. Configurer

```bash
MONCASH_CLIENT_ID="votre_client_id"
MONCASH_CLIENT_SECRET="votre_client_secret"
MONCASH_API_BASE_URL="https://moncashbutton.digicelgroup.com"
```

### 3. Implémentation

L'architecture est similaire à NatCash. Pour activer MonCash :
1. Créez `/src/lib/moncash-server.ts` (similaire à `natcash-server.ts`)
2. Créez les routes `/api/payment/moncash/{initiate,webhook,status}`
3. Ajoutez le provider dans `/src/lib/payment.ts` `PAYMENT_PROVIDERS`

---

## 🧪 Mode Démo (sans credentials)

Si aucune clé API n'est configurée, le système fonctionne en **mode démo** :

- Stripe : message "Stripe non configuré", fallback vers mock checkout
- NatCash : message "Mode démo", paiement confirmé immédiatement
- MonCash : idem

Cela permet de tester toute l'UX sans payer.

---

## 🔒 Sécurité

### Vérifications clées

1. **Webhooks** : toujours vérifier la signature (Stripe) ou le secret (NatCash)
2. **Idempotence** : éviter de confirmer deux fois le même paiement
3. **HTTPS obligatoire** : jamais de credentials en HTTP
4. **Logs** : toutes les actions sont journalisées dans `PaymentLog`

### Données sensibles

- ❌ Ne jamais stocker les numéros de carte
- ❌ Ne jamais logger les clés API
- ✅ Logger les IDs de transaction (sûrs)
- ✅ Toujours utiliser HTTPS en production

---

## 📊 Monitoring

Vérifiez l'état des paiements :

```bash
# Lister les paiements
curl http://localhost:3000/api/payment/subscription

# Vérifier un paiement spécifique
curl http://localhost:3000/api/payment/stripe/session?sessionId=cs_test_...

# Statut NatCash
curl http://localhost:3000/api/payment/natcash/status?txId=NC-12345
```

---

## 🆘 Dépannage

### Stripe webhook ne reçoit rien
1. Vérifiez l'URL : doit être HTTPS en production
2. Vérifiez le secret : `STRIPE_WEBHOOK_SECRET`
3. Stripe CLI : `stripe listen --forward-to localhost:3000/api/payment/stripe/webhook`

### NatCash ne confirme pas
1. Vérifiez les credentials dans `.env`
2. Vérifiez l'URL du webhook chez NatCash
3. Testez avec le mode démo (sans credentials)

### Paiement en double
- Le système est idempotent : `providerTxId` est `@unique`
- Le webhook peut être reçu plusieurs fois, le 2ème est ignoré

---

## 📚 Références

- Stripe Docs : https://stripe.com/docs
- Stripe Checkout : https://stripe.com/docs/payments/checkout
- NatCash : https://www.natcash.net
- MonCash : https://moncashbutton.digicelgroup.com
- Web Push : https://developer.mozilla.org/en-US/docs/Web/API/Push_API

---

## 💰 Coûts des providers

| Provider | Frais par transaction | Setup |
|----------|----------------------|-------|
| Stripe | 2.9% + 0.30 USD | Gratuit |
| NatCash | ~1-2% (à confirmer avec BNC) | Compte marchand requis |
| MonCash | ~1-2% (à confirmer avec Digicel) | Compte marchand requis |
| Espèces | 0% (gestion manuelle) | École physique |

---

© 2026 École Haïtienne IA — *Apprendre. Comprendre. Réussir.*
