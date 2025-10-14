# Configuration Stripe & Resend

Ce document explique comment configurer Stripe et Resend pour le système de réservation de dégustations.

## 📋 Prérequis

1. Compte Stripe : https://dashboard.stripe.com/register
2. Compte Resend : https://resend.com/signup

## 🔐 Configuration des variables d'environnement

Ajoutez les variables suivantes dans votre fichier `.env` :

```bash
# Stripe
STRIPE_SECRET_KEY="sk_test_..."  # Clé secrète de test Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."  # Clé publique de test Stripe
STRIPE_WEBHOOK_SECRET="whsec_..."  # Secret du webhook Stripe

# Resend
RESEND_API_KEY="re_..."  # Clé API Resend
```

## 🎯 Étape 1 : Configuration Stripe

### 1.1 Créer un compte et récupérer les clés

1. Allez sur https://dashboard.stripe.com/
2. Cliquez sur **Développeurs** > **Clés API**
3. Copiez la **Clé publique** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
4. Cliquez sur **Révéler la clé de test** et copiez la **Clé secrète** → `STRIPE_SECRET_KEY`

### 1.2 Configurer le webhook

1. Allez sur **Développeurs** > **Webhooks**
2. Cliquez sur **Ajouter un point de terminaison**
3. URL du webhook :
   - **Dev** : `http://localhost:3000/api/webhooks/stripe`
   - **Production** : `https://votre-domaine.com/api/webhooks/stripe`
4. Sélectionnez les événements à écouter :
   - `checkout.session.completed`
   - `checkout.session.expired`
   - `payment_intent.payment_failed`
5. Copiez le **Secret de signature** → `STRIPE_WEBHOOK_SECRET`

### 1.3 Tester les webhooks en local

Pour tester les webhooks en développement, utilisez Stripe CLI :

```bash
# Installer Stripe CLI
brew install stripe/stripe-cli/stripe

# Se connecter
stripe login

# Écouter les webhooks locaux
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

La commande affichera le secret du webhook à utiliser.

## 📧 Étape 2 : Configuration Resend

### 2.1 Créer un compte et récupérer la clé API

1. Allez sur https://resend.com/
2. Créez un compte et vérifiez votre email
3. Allez dans **API Keys**
4. Créez une nouvelle clé API
5. Copiez la clé → `RESEND_API_KEY`

### 2.2 Configurer le domaine d'envoi

1. Allez dans **Domains**
2. Ajoutez votre domaine (ex: `cavemarli.com`)
3. Configurez les enregistrements DNS :
   - SPF
   - DKIM
   - DMARC

**Note** : En développement, vous pouvez utiliser l'adresse par défaut de Resend, mais les emails seront limités.

### 2.3 Vérifier l'adresse d'envoi

L'email de confirmation utilise cette adresse :

```typescript
from: "Cave Marli <noreply@cavemarli.com>";
```

Assurez-vous que le domaine `cavemarli.com` est vérifié dans Resend, sinon utilisez :

```typescript
from: "Cave Marli <onboarding@resend.dev>"; // Pour les tests
```

## 🧪 Test du système complet

### 1. Créer un événement test

Utilisez Prisma Studio ou l'admin pour créer un événement :

```bash
pnpm exec prisma studio
```

Créez un événement avec :

- **Status** : `PUBLISHED`
- **Type** : `TASTING`
- **Price** : `49.50`
- **MaxAttendees** : `10`

### 2. Tester la réservation

1. Allez sur http://localhost:3000/degustations
2. Sélectionnez une date dans le calendrier
3. Cliquez sur "Réserver cette dégustation"
4. Remplissez le formulaire
5. Utilisez la carte de test Stripe :
   - **Numéro** : `4242 4242 4242 4242`
   - **Date** : N'importe quelle date future
   - **CVC** : N'importe quels 3 chiffres

### 3. Vérifier le paiement

1. Vérifiez que la réservation apparaît dans Prisma Studio
2. Vérifiez que le statut est `CONFIRMED`
3. Vérifiez que l'email de confirmation a été envoyé
4. Vérifiez le paiement dans le dashboard Stripe

## 🐛 Dépannage

### Les webhooks ne fonctionnent pas en local

1. Vérifiez que Stripe CLI est en cours d'exécution :

   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

2. Utilisez le secret temporaire fourni par Stripe CLI dans `.env`

### Les emails ne sont pas envoyés

1. Vérifiez que `RESEND_API_KEY` est correctement configurée
2. Vérifiez les logs de l'API :

   ```bash
   # Dans le terminal où tourne pnpm dev
   # Les logs s'afficheront si une erreur se produit
   ```

3. Vérifiez le domaine d'envoi dans le code

### Erreur "Invalid webhook signature"

1. Vérifiez que `STRIPE_WEBHOOK_SECRET` correspond au secret du webhook
2. Si vous utilisez Stripe CLI, utilisez le secret temporaire fourni
3. En production, utilisez le secret du dashboard Stripe

## 📚 Ressources

- [Documentation Stripe](https://stripe.com/docs)
- [Documentation Stripe Checkout](https://stripe.com/docs/payments/checkout)
- [Documentation Resend](https://resend.com/docs)
- [Stripe CLI](https://stripe.com/docs/stripe-cli)

## 🚀 Passage en production

### Stripe

1. Activez votre compte Stripe en production
2. Remplacez les clés de test par les clés de production
3. Créez un nouveau webhook pour l'URL de production
4. Mettez à jour `STRIPE_WEBHOOK_SECRET` avec le nouveau secret

### Resend

1. Configurez et vérifiez votre domaine
2. Utilisez une vraie adresse d'envoi (ex: `noreply@cavemarli.com`)
3. Vérifiez les limites d'envoi de votre plan

---

**Note importante** : Ne commitez JAMAIS vos clés secrètes dans Git. Elles doivent rester dans le fichier `.env` qui est dans `.gitignore`.
