# Cave Marli - Refonte du site web

Refonte complète du site de Cave Marli, caviste à La Rochelle, avec Next.js 15, TypeScript et Tailwind CSS.

## 📋 À propos du projet

**Cave Marli** est un caviste établi à La Rochelle depuis 2003, géré par Fabrice RABOTEAU. Le site propose plus de 700 références de vins et spiritueux, avec une offre de dégustations (whisky, rhum) et des services personnalisés.

Ce projet est une refonte complète visant à :

- ✅ Améliorer le SEO et la performance
- ✅ Moderniser l'UX/UI
- ✅ Corriger les problèmes d'accessibilité
- ✅ Préparer l'avenir (e-commerce, contenus, fidélisation)

## 🚀 Stack technique

- **Framework** : [Next.js 15.5](https://nextjs.org/) (App Router)
- **Langage** : [TypeScript 5](https://www.typescriptlang.org/) (strict mode)
- **Styling** : [Tailwind CSS 4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Base de données** : [PostgreSQL](https://www.postgresql.org/) via [Neon](https://neon.tech/) + [Prisma ORM](https://www.prisma.io/)
- **Authentification** : [Clerk](https://clerk.com/) (admin dashboard)
- **Paiements** : [Stripe](https://stripe.com/) (réservations payantes)
- **Emails** : [Resend](https://resend.com/) (confirmations, notifications)
- **Formulaires** : [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Tests** : [Playwright](https://playwright.dev/)
- **CI/CD** : [GitHub Actions](https://github.com/features/actions)
- **Déploiement** : [Vercel](https://vercel.com/)
- **Hosting** : Production live sur Vercel

## 📁 Structure du projet

```
cavemarli-redesign/
├── docs/               # Documentation
│   ├── AUDIT.md        # Audit du site actuel
│   ├── ARCHITECTURE.md # Architecture technique
│   └── ADR/            # Architecture Decision Records
├── src/
│   ├── app/            # Next.js App Router
│   ├── components/     # Composants React
│   ├── lib/            # Utilitaires et helpers
│   ├── hooks/          # Custom hooks
│   └── types/          # Types TypeScript
├── prisma/             # Schéma et migrations DB
├── scripts/            # Scripts utilitaires
├── data/               # Données (scraping, seed)
└── tests/              # Tests unitaires et e2e
```

## 🛠️ Installation

### Prérequis

- Node.js 20+ (LTS recommandé)
- pnpm 10+ (recommandé) ou npm/yarn
- PostgreSQL 14+ (local ou distant)

### Installation des dépendances

```bash
# Cloner le repo
git clone https://github.com/Valentin-Droid/cavemarli-redesign.git
cd cavemarli-redesign

# Installer les dépendances
pnpm install

# Copier le fichier d'environnement
cp .env.example .env.local
```

### Configuration de l'environnement

Éditez `.env.local` avec vos valeurs :

```env
# Base de données (PostgreSQL)
# Développement local : SQLite
DATABASE_URL="file:./prisma/dev.db"
# Production : Neon PostgreSQL
# DATABASE_URL="postgresql://user:password@host.neon.tech/dbname?sslmode=require"

# Clerk Authentication (admin dashboard)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/admin/login"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/admin/login"

# Stripe (paiements en ligne)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..." # Pour les webhooks en prod

# Resend (envoi d'emails)
RESEND_API_KEY="re_..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Configuration de la base de données

```bash
# Générer le client Prisma
pnpm prisma generate

# Créer et appliquer les migrations
pnpm prisma migrate dev

# (Optionnel) Peupler la DB avec des données de test
pnpm prisma db seed
```

## 🧑‍💻 Développement

### Lancer le serveur de développement

```bash
pnpm dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Scripts disponibles

```bash
# Développement
pnpm dev                  # Démarrer le serveur de dev
pnpm build                # Build production
pnpm start                # Démarrer le build production
pnpm lint                 # Linter (ESLint)
pnpm lint:fix             # Linter avec auto-fix
pnpm format               # Formatter (Prettier)
pnpm type-check           # Vérifier les types TypeScript

# Base de données
pnpm prisma studio        # Interface graphique pour la DB
pnpm prisma migrate dev   # Créer une migration
pnpm prisma db seed       # Peupler la DB

# Scraping
pnpm scrape               # Scraper le site actuel (robots.txt respecté)

# Tests
pnpm test                 # Tests unitaires (Vitest)
pnpm test:watch           # Tests en mode watch
pnpm test:coverage        # Coverage des tests
pnpm test:e2e             # Tests end-to-end (Playwright)
pnpm test:e2e:ui          # Tests e2e en mode interactif
```

## 📚 Documentation

- **[docs/AUDIT.md](docs/AUDIT.md)** : Rapport d'audit complet du site actuel (SEO, UX, accessibilité, performance)
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** : Architecture technique détaillée
- **[BACKLOG.md](BACKLOG.md)** : Backlog priorisé des fonctionnalités

## 🎨 Design system

Le design system est basé sur **shadcn/ui** (composants Radix UI + Tailwind CSS).

Composants disponibles :

- `Button`, `Card`, `Input`, `Form`, `Dialog`
- `NavigationMenu`, `Breadcrumb`, `Accordion`, `Tabs`
- `Toast` (notifications)

Voir [components.json](components.json) pour la configuration.

## 🧪 Tests

### Tests unitaires (Vitest)

```bash
pnpm test
```

### Tests end-to-end (Playwright)

```bash
# Installer les navigateurs Playwright (une fois)
pnpm exec playwright install

# Lancer les tests e2e
pnpm test:e2e

# Mode interactif (avec UI)
pnpm test:e2e:ui
```

## 🚢 Déploiement

Le site est actuellement **déployé sur Vercel** et accessible en production.

### Vercel (production)

**Déploiement automatique** :

- ✅ CI/CD configuré sur GitHub Actions
- ✅ Build et déploiement automatique sur chaque push vers `main`
- ✅ Previews automatiques sur les pull requests

**Variables d'environnement requises dans Vercel** :

```env
DATABASE_URL                         # Neon PostgreSQL (avec pooler)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY    # Clerk (admin auth)
CLERK_SECRET_KEY
NEXT_PUBLIC_CLERK_SIGN_IN_URL
NEXT_PUBLIC_CLERK_SIGN_UP_URL
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY   # Stripe (paiements)
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET                 # Webhooks Stripe
RESEND_API_KEY                        # Resend (emails)
NEXT_PUBLIC_APP_URL                   # URL production
```

### Build local

```bash
# Build production
pnpm build

# Démarrer le serveur
pnpm start
```

### Migrations de base de données

Les migrations Prisma sont **déjà appliquées** en production sur Neon.

Pour appliquer de nouvelles migrations :

```bash
# Créer une migration
pnpm prisma migrate dev --name descriptive_name

# Appliquer en production (manuellement)
DATABASE_URL="postgresql://..." pnpm prisma migrate deploy
```

### Import de données locales vers production

Un script d'import/export est disponible :

```bash
# 1. Exporter les données locales (SQLite)
sqlite3 prisma/dev.db ".mode json" # puis exporter chaque table

# 2. Importer vers production (PostgreSQL via Neon)
DATABASE_URL="postgresql://..." pnpm exec tsx scripts/import-to-production.ts
```

## 🔒 Sécurité

- Variables sensibles dans `.env.local` (gitignored)
- Validation des inputs avec Zod (client + serveur)
- Rate limiting sur les API routes
- Headers de sécurité configurés (CSP, HSTS, etc.)
- Respect RGPD (consentement, politique de confidentialité)

## ♿ Accessibilité

Conformité **WCAG 2.2 AA** :

- Alt texts sur toutes les images
- Contrastes de couleurs validés (min 4.5:1)
- Navigation clavier complète
- ARIA labels appropriés
- Tests automatisés avec axe-core

## 🌐 SEO

- Metadata dynamique (OpenGraph, Twitter Cards)
- JSON-LD schema.org (LocalBusiness, Product, Event, Article)
- Sitemap XML généré automatiquement
- robots.txt optimisé
- Performance (Core Web Vitals)

## 📊 Monitoring

- **Vercel Analytics** : Statistiques de trafic
- **Vercel Speed Insights** : Performance (Web Vitals)
- **Sentry** (optionnel) : Tracking des erreurs

## 🤝 Contribution

### Workflow Git

1. Créer une branche depuis `main` : `git checkout -b feature/ma-fonctionnalite`
2. Développer et commiter (conventional commits) : `git commit -m "feat: ajouter fonctionnalité X"`
3. Pousser et ouvrir une PR : `git push origin feature/ma-fonctionnalite`
4. Review + merge dans `main`

### Conventional Commits

Format : `<type>(<scope>): <description>`

Types :

- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation
- `style`: Formatage (pas de changement de code)
- `refactor`: Refactoring
- `test`: Tests
- `chore`: Tâches diverses (build, config, etc.)

Exemples :

```bash
feat(catalog): add wine filtering by region
fix(contact): resolve form validation issue
docs(readme): update installation instructions
```

### Qualité du code

Le projet utilise plusieurs outils pour garantir la qualité :

- **ESLint** : Linter JavaScript/TypeScript
- **Prettier** : Formatter de code
- **Husky** : Git hooks (pre-commit, commit-msg)
- **lint-staged** : Lint uniquement les fichiers modifiés
- **commitlint** : Validation des messages de commit

Ces outils s'exécutent automatiquement avant chaque commit.

## 📝 Licence

MIT © 2025 Cave Marli

## 📧 Contact

**Cave Marli**

- 📍 108 Avenue Jean GUITON, 17000 La Rochelle
- ☎️ 05.46.45.38.68
- ✉️ 20@cavemarli.com
- 🌐 [www.cavemarli.eu](https://www.cavemarli.eu)

**Horaires** :

- Mar - Ven : 09:30 - 12:30 & 15:30 - 20:00
- Sam : 09:30 - 13:00 & 15:30 - 20:00
- Dim - Lun : Fermé

---

## ✨ Fonctionnalités implémentées

### 🏠 Site public

- ✅ Page d'accueil avec présentation de la cave
- ✅ Catalogue de produits (vins, champagnes, spiritueux)
- ✅ Filtrage par catégorie, région, type
- ✅ Pages produit individuelles avec détails
- ✅ Système de dégustations avec calendrier interactif
- ✅ Réservation en ligne (événements gratuits et payants)
- ✅ Blog avec articles et actualités
- ✅ Formulaire de contact
- ✅ Newsletter

### 💳 Paiements et réservations

- ✅ Intégration Stripe pour paiements sécurisés
- ✅ Gestion des réservations gratuites et payantes
- ✅ Emails de confirmation automatiques
- ✅ Statuts de réservation (en attente, confirmé, annulé)

### 👨‍💼 Dashboard admin

- ✅ Authentification sécurisée via Clerk
- ✅ Gestion des produits (CRUD)
- ✅ Gestion des événements/dégustations (CRUD)
- ✅ Suivi des réservations
- ✅ Gestion du blog
- ✅ Consultation des messages de contact
- ✅ Gestion des abonnés newsletter

### 🚀 Performance & SEO

- ✅ Server-Side Rendering (SSR)
- ✅ Images optimisées (Next.js Image)
- ✅ Métadonnées dynamiques (OpenGraph, Twitter Cards)
- ✅ Sitemap XML automatique
- ✅ Core Web Vitals optimisés

---

**Projet** : Refonte site web Cave Marli
**Statut** : ✅ **Déployé en production**
**URL Production** : https://cavemarli-redesign.vercel.app
**Dernière mise à jour** : 14 octobre 2025
