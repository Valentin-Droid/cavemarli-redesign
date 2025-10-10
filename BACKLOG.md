# Backlog - Cave Marli Redesign

## Méthodologie

Approche **MVP itératif** avec livraisons incrémentales :

- **Sprint 0** (FAIT) : Bootstrap, scraping, audit, architecture
- **Sprint 1** : Fondations (Prisma, design system, pages critiques)
- **Sprint 2** : Catalogue et contenus
- **Sprint 3** : Features avancées et optimisations
- **Sprint 4+** : Améliorations continues

**Estimation** : 1 sprint = 1-2 semaines

---

## Sprint 0 - Fondations et Audit ✅ COMPLÉTÉ

### US-001 : Bootstrap du projet ✅

**Priorité** : Critique
**Story** : En tant que développeur, je veux un projet Next.js configuré pour démarrer le développement

**Critères d'acceptation** :

- [x] Projet Next.js 15 + TypeScript + Tailwind initialisé
- [x] ESLint, Prettier, Husky, lint-staged configurés
- [x] GitHub Actions CI/CD (lint, type-check, build)
- [x] Structure de répertoires créée

**Tâches** :

- [x] `pnpm create next-app` avec options TypeScript, Tailwind, App Router
- [x] Configuration qualité code (linters, hooks)
- [x] CI/CD GitHub Actions
- [x] Documentation initiale

---

### US-002 : Scraping du site actuel ✅

**Priorité** : Critique
**Story** : En tant que chef de projet, je veux un audit complet du site actuel pour identifier les améliorations

**Critères d'acceptation** :

- [x] Scraper Playwright + Cheerio implémenté
- [x] Respect robots.txt et rate limiting
- [x] 9 pages scrapées avec succès
- [x] Dataset JSON sauvegardé
- [x] Rapport d'audit détaillé généré

**Tâches** :

- [x] Analyse robots.txt
- [x] Implémentation scraper (scripts/scraper.ts)
- [x] Extraction metadata, headings, liens, images
- [x] Génération rapport DOCS/AUDIT.md

---

### US-003 : Architecture technique ✅

**Priorité** : Critique
**Story** : En tant que développeur, je veux une architecture claire pour guider le développement

**Critères d'acceptation** :

- [x] Document ARCHITECTURE.md complet
- [x] Schéma Prisma proposé
- [x] Structure de routing définie
- [x] Design system spécifié

**Tâches** :

- [x] Rédaction DOCS/ARCHITECTURE.md
- [x] Définition des models Prisma
- [x] Plan des routes et layouts
- [x] Spécification design tokens

---

## Sprint 1 - Pages critiques et SEO 🔵 PRIORITAIRE

**Objectif** : Corriger les problèmes critiques identifiés dans l'audit et créer les pages essentielles

### US-004 : Configuration Prisma + Base de données

**Priorité** : Critique
**Effort** : 3 points
**Story** : En tant que développeur, je veux une base de données fonctionnelle pour stocker les contenus

**Critères d'acceptation** :

- [ ] Prisma installé et configuré
- [ ] Schéma Prisma implémenté (Product, Category, Event, Post, etc.)
- [ ] Migrations créées
- [ ] Seed data de développement
- [ ] Client Prisma singleton (`src/lib/db.ts`)

**Tâches** :

- [ ] `pnpm add prisma @prisma/client`
- [ ] Créer `prisma/schema.prisma`
- [ ] `npx prisma migrate dev --name init`
- [ ] Créer `prisma/seed.ts` avec données de test
- [ ] Helper `src/lib/db.ts`

---

### US-005 : Design system shadcn/ui

**Priorité** : Haute
**Effort** : 5 points
**Story** : En tant que développeur, je veux des composants réutilisables pour accélérer le développement

**Critères d'acceptation** :

- [ ] Composants shadcn/ui installés (button, card, form, input, etc.)
- [ ] Thème personnalisé (couleurs Cave Marli, fonts)
- [ ] Variantes créées (primary, secondary, etc.)
- [ ] Storybook ou page de démo des composants

**Tâches** :

- [ ] `npx shadcn@latest add button card form input dialog navigation-menu breadcrumb accordion tabs toast`
- [ ] Personnaliser `tailwind.config.ts` (couleurs, fonts)
- [ ] Créer variantes dans `src/components/ui/`
- [ ] Page `/design-system` pour visualiser les composants

---

### US-006 : Layout marketing (Header + Footer)

**Priorité** : Critique
**Effort** : 5 points
**Story** : En tant qu'utilisateur, je veux une navigation claire pour accéder aux différentes sections

**Critères d'acceptation** :

- [ ] Header responsive avec logo, navigation, CTA
- [ ] Footer avec liens, coordonnées, horaires, réseaux sociaux
- [ ] Navigation mobile (burger menu)
- [ ] Breadcrumb sur toutes les pages
- [ ] Accessibilité clavier complète

**Tâches** :

- [ ] Composant `Header` (`src/components/layout/header.tsx`)
- [ ] Composant `Footer` (`src/components/layout/footer.tsx`)
- [ ] Composant `Nav` avec `NavigationMenu` shadcn
- [ ] Composant `Breadcrumb`
- [ ] Layout `(marketing)/layout.tsx`

---

### US-007 : Page d'accueil MVP

**Priorité** : Critique
**Effort** : 8 points
**Story** : En tant que visiteur, je veux découvrir Cave Marli et ses offres principales

**Sections** :

- [ ] Hero (titre accrocheur, CTA principal, image)
- [ ] Présentation courte (qui sommes-nous)
- [ ] Sélection de produits phares
- [ ] Prochaines dégustations
- [ ] Services (livraison, cadeaux, etc.)
- [ ] Newsletter
- [ ] Réassurance (avis, badges)

**Critères d'acceptation** :

- [ ] SEO optimisé (H1 unique, meta description, JSON-LD LocalBusiness)
- [ ] Responsive mobile-first
- [ ] Accessibilité WCAG AA
- [ ] Performance (LCP < 2.5s)

---

### US-008 : Page Contact

**Priorité** : Critique
**Effort** : 5 points
**Story** : En tant que visiteur, je veux contacter facilement la cave

**Critères d'acceptation** :

- [ ] Coordonnées (adresse, tél, email, horaires)
- [ ] Google Maps embed
- [ ] Formulaire de contact fonctionnel
- [ ] Validation Zod côté client et serveur
- [ ] API route `/api/contact` (envoi email via Resend)
- [ ] Toast de confirmation

**Tâches** :

- [ ] Page `(marketing)/contact/page.tsx`
- [ ] Composant `ContactForm` (react-hook-form + Zod)
- [ ] API route `app/api/contact/route.ts`
- [ ] Intégration Resend pour envoi email
- [ ] Tests formulaire

---

### US-009 : Pages légales

**Priorité** : Critique (RGPD)
**Effort** : 3 points
**Story** : En tant que visiteur, je veux consulter les mentions légales et la politique de confidentialité

**Critères d'acceptation** :

- [ ] Page Mentions légales
- [ ] Page Politique de confidentialité (RGPD)
- [ ] Page CGU
- [ ] Layout simplifié `(legal)/layout.tsx`
- [ ] Liens dans footer

**Tâches** :

- [ ] `(legal)/mentions-legales/page.tsx`
- [ ] `(legal)/confidentialite/page.tsx`
- [ ] `(legal)/cgu/page.tsx`
- [ ] Rédiger contenus légaux

---

### US-010 : Page 404 personnalisée

**Priorité** : Moyenne
**Effort** : 2 points
**Story** : En tant que visiteur, je veux une page 404 utile si je me perds

**Critères d'acceptation** :

- [ ] Design cohérent avec le site
- [ ] Liens vers pages principales
- [ ] Recherche ou suggestions

**Tâches** :

- [ ] `app/not-found.tsx`
- [ ] Design + contenu

---

### US-011 : SEO technique fondations

**Priorité** : Critique
**Effort** : 5 points
**Story** : En tant que propriétaire du site, je veux être bien référencé sur Google

**Critères d'acceptation** :

- [ ] Metadata dynamique sur toutes les pages
- [ ] OpenGraph et Twitter Cards
- [ ] JSON-LD LocalBusiness (homepage)
- [ ] Sitemap XML dynamique
- [ ] robots.txt optimisé
- [ ] Favicons complets

**Tâches** :

- [ ] Helper `src/lib/seo.ts` (metadata, JSON-LD)
- [ ] `app/sitemap.ts`
- [ ] `public/robots.txt`
- [ ] Générer favicons (realfavicongenerator.net)

---

## Sprint 2 - Catalogue et contenus 🟢 HAUTE PRIORITÉ

### US-012 : Page À propos

**Priorité** : Haute
**Effort** : 5 points
**Story** : En tant que visiteur, je veux en savoir plus sur Cave Marli et Fabrice

**Sections** :

- [ ] Histoire de la cave (depuis 2003)
- [ ] Présentation Fabrice Raboteau
- [ ] Philosophie (vignerons récoltants, prix raisonnables)
- [ ] Galerie photos
- [ ] Témoignages clients

---

### US-013 : Catalogue Vins (listing)

**Priorité** : Haute
**Effort** : 8 points
**Story** : En tant que visiteur, je veux découvrir la sélection de vins

**Critères d'acceptation** :

- [ ] Listing responsive avec filtres (région, appellation, prix, type)
- [ ] Tri (pertinence, prix, nom)
- [ ] Pagination ou infinite scroll
- [ ] Cartes produits (image, nom, prix, région, CTA)
- [ ] Fetching côté serveur (RSC)

**Tâches** :

- [ ] Page `(marketing)/vins/page.tsx`
- [ ] Composant `ProductCard`
- [ ] Composant `ProductFilters` (Client Component)
- [ ] Query Prisma avec filtres
- [ ] Seed DB avec vins de test

---

### US-014 : Fiche produit Vin

**Priorité** : Haute
**Effort** : 5 points
**Story** : En tant que visiteur, je veux voir les détails d'un vin

**Critères d'acceptation** :

- [ ] Fiche détaillée (nom, description, région, millésime, prix, stock)
- [ ] Galerie d'images
- [ ] Suggestions de vins similaires
- [ ] CTA (ajouter au panier si e-commerce, ou "Disponible en cave")
- [ ] Breadcrumb
- [ ] SEO optimisé (JSON-LD Product)

**Tâches** :

- [ ] Page `(marketing)/vins/[slug]/page.tsx`
- [ ] `generateStaticParams` pour SSG
- [ ] `generateMetadata` pour SEO dynamique
- [ ] JSON-LD Product schema

---

### US-015 : Catalogue Spiritueux

**Priorité** : Haute
**Effort** : 5 points
**Story** : En tant que visiteur, je veux découvrir la sélection de spiritueux (whisky, rhum, etc.)

**Critères d'acceptation** :

- [ ] Listing avec filtres (type, origine, prix)
- [ ] Cartes produits
- [ ] Logique similaire à `/vins`

---

### US-016 : Dégustations - Liste et calendrier

**Priorité** : Haute
**Effort** : 8 points
**Story** : En tant que visiteur, je veux voir les prochaines dégustations et réserver

**Critères d'acceptation** :

- [ ] Liste des prochaines dégustations (whisky, rhum)
- [ ] Calendrier visuel
- [ ] Cartes événements (date, type, places restantes, prix, CTA "Réserver")
- [ ] Fetching depuis DB (model Event)

**Tâches** :

- [ ] Page `(marketing)/degustations/page.tsx`
- [ ] Composant `EventCard`
- [ ] Query Prisma événements à venir

---

### US-017 : Réservation dégustation

**Priorité** : Haute
**Effort** : 8 points
**Story** : En tant que visiteur, je veux réserver facilement une dégustation

**Critères d'acceptation** :

- [ ] Formulaire de réservation (nom, email, téléphone, nb personnes, code bon)
- [ ] Validation Zod
- [ ] API route `/api/bookings`
- [ ] Confirmation par email (Resend)
- [ ] Gestion des places disponibles (optimistic locking)

**Tâches** :

- [ ] Page `(marketing)/degustations/reserver/page.tsx`
- [ ] Composant `BookingForm`
- [ ] API route `app/api/bookings/route.ts`
- [ ] Email de confirmation

---

### US-018 : Page Services

**Priorité** : Moyenne
**Effort** : 3 points
**Story** : En tant que visiteur, je veux connaître les services proposés

**Sections** :

- [ ] Livraison (gratuite >70€, rapide sur La Rochelle)
- [ ] Emballage cadeau
- [ ] Vins au frais
- [ ] Relais colis UPS
- [ ] Carte Privilège

---

### US-019 : Programme Carte Privilège

**Priorité** : Moyenne
**Effort** : 5 points
**Story** : En tant que client, je veux adhérer au programme fidélité

**Critères d'acceptation** :

- [ ] Présentation des avantages
- [ ] Formulaire d'inscription (intégration à la newsletter)
- [ ] Confirmation par email

---

## Sprint 3 - Blog et optimisations 🟡 MOYENNE PRIORITÉ

### US-020 : Blog - Listing

**Priorité** : Moyenne
**Effort** : 5 points
**Story** : En tant que visiteur, je veux lire des articles sur le vin et les spiritueux

**Critères d'acceptation** :

- [ ] Listing articles (titre, excerpt, image, date, auteur)
- [ ] Pagination
- [ ] Catégories/tags
- [ ] ISR (revalidation 1h)

---

### US-021 : Blog - Article

**Priorité** : Moyenne
**Effort** : 5 points
**Story** : En tant que visiteur, je veux lire un article complet

**Critères d'acceptation** :

- [ ] Contenu Markdown/MDX
- [ ] SEO optimisé (JSON-LD Article)
- [ ] Partage social
- [ ] Articles similaires

---

### US-022 : FAQ

**Priorité** : Moyenne
**Effort** : 3 points
**Story** : En tant que visiteur, je veux trouver rapidement des réponses à mes questions

**Critères d'acceptation** :

- [ ] Liste de questions fréquentes (accordion shadcn)
- [ ] Catégories (livraison, dégustations, produits, etc.)
- [ ] Recherche dans la FAQ

---

### US-023 : Newsletter

**Priorité** : Moyenne
**Effort** : 3 points
**Story** : En tant que visiteur, je veux m'inscrire à la newsletter

**Critères d'acceptation** :

- [ ] Formulaire newsletter (email uniquement)
- [ ] API route `/api/newsletter`
- [ ] Intégration Resend ou Brevo
- [ ] Confirmation double opt-in (RGPD)

---

### US-024 : Optimisations images

**Priorité** : Haute
**Effort** : 3 points
**Story** : En tant que visiteur, je veux un site rapide

**Critères d'acceptation** :

- [ ] Toutes les images via `next/image`
- [ ] Conversion WebP/AVIF
- [ ] Lazy-loading
- [ ] Alt texts descriptifs (accessibilité)

---

### US-025 : PWA

**Priorité** : Basse
**Effort** : 3 points
**Story** : En tant que visiteur mobile, je veux installer l'app

**Critères d'acceptation** :

- [ ] Manifest.json
- [ ] Service worker (next-pwa)
- [ ] Offline fallback
- [ ] Icons iOS/Android

---

### US-026 : Analytics et monitoring

**Priorité** : Moyenne
**Effort** : 2 points
**Story** : En tant que propriétaire, je veux suivre le trafic

**Critères d'acceptation** :

- [ ] Vercel Analytics intégré
- [ ] Vercel Speed Insights
- [ ] Plausible ou GA4 (optionnel)
- [ ] Suivi conversions (formulaires, réservations)

---

## Sprint 4+ - Améliorations continues 🟣 BASSE PRIORITÉ

### US-027 : E-commerce (Phase 2)

**Priorité** : Future
**Effort** : 21+ points
**Story** : En tant que client, je veux acheter en ligne

**Critères d'acceptation** :

- [ ] Panier
- [ ] Tunnel de commande
- [ ] Paiement (Stripe)
- [ ] Gestion commandes
- [ ] Email de confirmation
- [ ] Gestion stock
- [ ] Réglementation vente alcool en ligne

---

### US-028 : Espace client

**Priorité** : Future
**Effort** : 13 points
**Story** : En tant que client, je veux un compte pour gérer mes commandes et réservations

**Critères d'acceptation** :

- [ ] Auth (NextAuth.js)
- [ ] Profil
- [ ] Historique commandes
- [ ] Historique réservations
- [ ] Programme fidélité (points)

---

### US-029 : Système de notation/avis

**Priorité** : Basse
**Effort** : 8 points
**Story** : En tant que client, je veux laisser un avis sur un produit

---

### US-030 : Recherche globale

**Priorité** : Moyenne
**Effort** : 8 points
**Story** : En tant que visiteur, je veux rechercher rapidement un produit ou un contenu

**Critères d'acceptation** :

- [ ] Barre de recherche globale
- [ ] Autocomplete
- [ ] Algolia ou Meilisearch
- [ ] Résultats groupés (produits, articles, événements)

---

### US-031 : Multi-langue (EN)

**Priorité** : Basse
**Effort** : 13 points
**Story** : En tant que visiteur anglophone, je veux naviguer le site en anglais

**Critères d'acceptation** :

- [ ] next-intl configuré
- [ ] Traductions FR/EN
- [ ] Sélecteur de langue
- [ ] URLs localisées

---

## Bugs et issues connues

### BUG-001 : Pages 404 du site actuel

**Priorité** : Critique
**Description** : 4 pages retournent 404 (plan-dacces, animation-degustation, dégustations whiskies/rhums)
**Solution** : Créer les pages correspondantes ou mettre en place des redirections 301

---

### BUG-002 : Alt texts manquants

**Priorité** : Haute (accessibilité)
**Description** : 95% des images n'ont pas d'alt text
**Solution** : Ajouter des alt descriptifs sur toutes les images

---

### BUG-003 : H1 multiples

**Priorité** : Haute (SEO)
**Description** : Plusieurs H1 sur la page d'accueil
**Solution** : 1 seul H1 par page

---

### BUG-004 : Meta descriptions dupliquées

**Priorité** : Haute (SEO)
**Description** : Plusieurs pages ont la même meta description
**Solution** : Générer des descriptions uniques et engageantes

---

## Métriques de succès

### Performance

- **LCP** : < 2.5s
- **FID** : < 100ms
- **CLS** : < 0.1
- **Lighthouse score** : > 90/100

### SEO

- **Pages indexées** : 100% des pages publiques
- **Erreurs SEO** : 0
- **Mobile-friendly** : Oui

### Accessibilité

- **WCAG 2.2 AA** : 100% conforme
- **axe violations** : 0

### Conversion

- **Réservations dégustations** : +50% vs site actuel (objectif)
- **Inscriptions newsletter** : +100% (objectif)
- **Taux de rebond** : < 50%

---

**Dernière mise à jour** : 10 octobre 2025
**Prochaine revue** : À la fin du Sprint 1
