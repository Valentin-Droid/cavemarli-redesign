# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [1.0.0] - 2025-10-14

### 🎉 Premier déploiement en production

#### Ajouté

- **Site public complet**
  - Page d'accueil avec présentation Cave Marli
  - Catalogue de produits (vins, champagnes, spiritueux)
  - Système de filtrage par catégorie, région, type
  - Pages produit individuelles
  - Calendrier interactif des dégustations
  - Système de réservation en ligne
  - Blog avec articles
  - Formulaire de contact
  - Inscription newsletter

- **Dashboard administrateur**
  - Authentification sécurisée via Clerk
  - Gestion complète des produits (CRUD)
  - Gestion des événements et dégustations (CRUD)
  - Suivi des réservations en temps réel
  - Gestion du blog (création, édition, publication)
  - Consultation des messages de contact
  - Gestion des abonnés newsletter

- **Système de paiement**
  - Intégration Stripe pour paiements sécurisés
  - Support réservations gratuites et payantes
  - Webhooks Stripe pour confirmation automatique
  - Emails de confirmation via Resend

- **Infrastructure**
  - Base de données PostgreSQL via Neon
  - CI/CD avec GitHub Actions
  - Déploiement automatique sur Vercel
  - Migration des données de développement vers production

#### Technique

- Next.js 15.5 avec App Router
- TypeScript en mode strict
- Tailwind CSS 4 + shadcn/ui
- Prisma ORM avec PostgreSQL
- Force dynamic rendering pour toutes les pages DB

#### Sécurité

- Authentification admin via Clerk
- Validation inputs avec Zod (client + serveur)
- Variables d'environnement sécurisées
- Protection middleware pour routes admin

#### Performance

- Server-Side Rendering (SSR)
- Images optimisées avec Next.js Image
- Core Web Vitals optimisés
- Caching approprié

#### SEO

- Métadonnées dynamiques (OpenGraph, Twitter Cards)
- Sitemap XML automatique
- robots.txt configuré
- Structure sémantique HTML5

---

## [0.2.0] - 2025-10-12

### Ajouté

- Système de réservation pour dégustations
- Intégration Stripe pour paiements
- Emails transactionnels avec Resend
- Calendrier interactif avec date-fns

### Modifié

- Migration de SQLite vers PostgreSQL
- Amélioration de la structure du dashboard admin

---

## [0.1.0] - 2025-10-08

### Ajouté

- Configuration initiale du projet
- Architecture Next.js 15 App Router
- Design system avec Tailwind CSS 4
- Composants shadcn/ui
- Schema Prisma initial
- Configuration ESLint + Prettier
- GitHub Actions CI/CD
- Scripts de scraping du site existant
- Documentation technique complète

---

## Types de changements

- `Ajouté` : Nouvelles fonctionnalités
- `Modifié` : Changements dans les fonctionnalités existantes
- `Déprécié` : Fonctionnalités qui seront supprimées
- `Supprimé` : Fonctionnalités retirées
- `Corrigé` : Corrections de bugs
- `Sécurité` : Correctifs de vulnérabilités
