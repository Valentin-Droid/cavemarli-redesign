# Architecture Technique - Cave Marli Redesign

## Vue d'ensemble

**Stack technique** :

- **Framework** : Next.js 15.5 (App Router)
- **Langage** : TypeScript 5 (strict mode)
- **Styling** : Tailwind CSS 4 + shadcn/ui
- **Base de données** : PostgreSQL (via Prisma ORM)
- **Déploiement** : Vercel (recommandé)
- **CI/CD** : GitHub Actions

## Principes architecturaux

### 1. App Router (Next.js 14+)

Utilisation exclusive de l'App Router pour bénéficier de :

- **React Server Components (RSC)** par défaut
- **Streaming SSR** pour améliorer le TTFB
- **Layouts imbriqués** pour réutiliser la structure
- **Loading states** et **error boundaries** natifs

### 2. TypeScript strict

Configuration stricte pour garantir la qualité du code :

```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "noImplicitReturns": true,
  "noFallthroughCasesInSwitch": true
}
```

### 3. Composants réutilisables

Séparation claire :

- **UI primitives** : `src/components/ui/` (shadcn/ui)
- **Composants métier** : `src/components/layout/`, `src/components/features/`
- **Pages** : `src/app/`

### 4. Data fetching

- **Server Components** : Fetching direct côté serveur (zéro JS client)
- **Client Components** : Uniquement pour interactivité (formulaires, modals, etc.)
- **Cache** : Utilisation du cache Next.js (revalidation configurée)

---

## Structure du projet

```
cavemarli-redesign/
├── .github/
│   ├── workflows/
│   │   └── ci.yml              # Pipeline CI/CD
│   └── dependabot.yml          # Mises à jour automatiques
│
├── docs/
│   ├── AUDIT.md                # Rapport d'audit du site actuel
│   ├── ARCHITECTURE.md         # Ce fichier
│   ├── ADR/                    # Architecture Decision Records
│   │   ├── 001-next-app-router.md
│   │   ├── 002-prisma-postgresql.md
│   │   └── 003-shadcn-ui.md
│   ├── SEO.md                  # Guide SEO
│   ├── ACCESSIBILITY.md        # Guide accessibilité
│   └── DEPLOYMENT.md           # Guide de déploiement
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (marketing)/        # Route group pour pages publiques
│   │   │   ├── layout.tsx      # Layout marketing (header/footer)
│   │   │   ├── page.tsx        # Page d'accueil
│   │   │   ├── a-propos/       # À propos
│   │   │   ├── vins/           # Catalogue vins
│   │   │   ├── spiritueux/     # Catalogue spiritueux
│   │   │   ├── degustations/   # Dégustations
│   │   │   ├── services/       # Services
│   │   │   ├── blog/           # Blog
│   │   │   └── contact/        # Contact
│   │   ├── (legal)/            # Route group pour pages légales
│   │   │   ├── mentions-legales/
│   │   │   ├── confidentialite/
│   │   │   └── cgu/
│   │   ├── api/                # API routes
│   │   │   ├── contact/        # Envoi formulaire contact
│   │   │   └── newsletter/     # Inscription newsletter
│   │   ├── layout.tsx          # Root layout (metadata, fonts)
│   │   ├── globals.css         # Styles globaux Tailwind
│   │   ├── not-found.tsx       # Page 404 personnalisée
│   │   └── error.tsx           # Error boundary
│   │
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── form.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── navigation-menu.tsx
│   │   │   └── ...
│   │   ├── layout/             # Composants de layout
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── nav.tsx
│   │   │   └── breadcrumb.tsx
│   │   └── features/           # Composants métier
│   │       ├── product-card.tsx
│   │       ├── event-card.tsx
│   │       ├── contact-form.tsx
│   │       ├── newsletter-form.tsx
│   │       └── wine-filter.tsx
│   │
│   ├── lib/
│   │   ├── utils.ts            # Utilitaires (cn, formatters)
│   │   ├── db.ts               # Client Prisma singleton
│   │   ├── validations.ts      # Schemas Zod
│   │   ├── seo.ts              # Helpers SEO (metadata)
│   │   └── constants.ts        # Constantes app
│   │
│   ├── hooks/
│   │   ├── use-media-query.ts
│   │   └── use-form-status.ts
│   │
│   └── types/
│       ├── index.ts            # Types globaux
│       └── api.ts              # Types API
│
├── prisma/
│   ├── schema.prisma           # Schéma Prisma
│   ├── migrations/             # Migrations DB
│   └── seed.ts                 # Seed data
│
├── public/
│   ├── images/                 # Images statiques
│   ├── fonts/                  # Fonts locales (si besoin)
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml             # Généré dynamiquement
│
├── scripts/
│   ├── scraper.ts              # Scraper Playwright
│   └── generate-sitemap.ts     # Génération sitemap
│
├── data/
│   └── scraped/                # Données scrapées (gitignored)
│
├── tests/
│   ├── unit/                   # Tests unitaires (Vitest)
│   └── e2e/                    # Tests e2e (Playwright)
│
├── .env.example
├── .env.local                  # Variables d'env (gitignored)
├── .eslintrc.json
├── .prettierrc.json
├── commitlint.config.js
├── components.json             # Config shadcn/ui
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## Modèles de données (Prisma)

### Schema proposé

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Produits (vins, spiritueux)
model Product {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  description String?  @db.Text
  category    Category @relation(fields: [categoryId], references: [id])
  categoryId  String
  type        String   // wine, spirit
  region      String?
  appellation String?
  vintage     Int?
  price       Float?
  stock       Int      @default(0)
  images      String[] // URLs images
  featured    Boolean  @default(false)
  published   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([categoryId])
  @@index([slug])
}

model Category {
  id          String    @id @default(cuid())
  slug        String    @unique
  name        String
  description String?
  parent      Category? @relation("CategoryTree", fields: [parentId], references: [id])
  parentId    String?
  children    Category[] @relation("CategoryTree")
  products    Product[]
  order       Int       @default(0)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([parentId])
}

// Événements (dégustations)
model Event {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  description String   @db.Text
  eventType   String   // whisky, rhum, wine
  date        DateTime
  duration    Int      // en minutes
  capacity    Int
  booked      Int      @default(0)
  price       Float?
  location    String?
  image       String?
  published   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  bookings    Booking[]

  @@index([date])
  @@index([slug])
}

model Booking {
  id        String   @id @default(cuid())
  event     Event    @relation(fields: [eventId], references: [id])
  eventId   String
  name      String
  email     String
  phone     String?
  guests    Int      @default(1)
  voucherCode String?
  status    String   @default("pending") // pending, confirmed, cancelled
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([eventId])
  @@index([email])
}

// Articles de blog
model Post {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  excerpt     String?
  content     String   @db.Text
  coverImage  String?
  author      String   @default("Cave Marli")
  published   Boolean  @default(false)
  publishedAt DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([slug])
  @@index([publishedAt])
}

// Newsletter
model Subscriber {
  id        String   @id @default(cuid())
  email     String   @unique
  active    Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([email])
}

// Contacts
model ContactMessage {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String?
  subject   String?
  message   String   @db.Text
  read      Boolean  @default(false)
  createdAt DateTime @default(now())

  @@index([createdAt])
}
```

---

## Routing et pages

### Route groups

Utilisation des route groups Next.js pour organiser les layouts :

**`(marketing)/`** : Pages publiques avec header/footer

- Layout commun avec navigation, breadcrumb, footer
- SEO optimisé (metadata, JSON-LD)

**`(legal)/`** : Pages légales avec layout simplifié

- Pas de CTA marketing
- Structure sobre

### Pages principales

| Route                    | Composant  | Description            | Type                   |
| ------------------------ | ---------- | ---------------------- | ---------------------- |
| `/`                      | `page.tsx` | Accueil                | RSC                    |
| `/a-propos`              | `page.tsx` | À propos               | RSC                    |
| `/vins`                  | `page.tsx` | Catalogue vins         | RSC + Client (filtres) |
| `/vins/[slug]`           | `page.tsx` | Fiche vin              | RSC (SSG)              |
| `/spiritueux`            | `page.tsx` | Catalogue spiritueux   | RSC + Client           |
| `/spiritueux/[slug]`     | `page.tsx` | Fiche spiritueux       | RSC (SSG)              |
| `/degustations`          | `page.tsx` | Liste dégustations     | RSC                    |
| `/degustations/[slug]`   | `page.tsx` | Fiche dégustation      | RSC                    |
| `/degustations/reserver` | `page.tsx` | Formulaire réservation | Client                 |
| `/services`              | `page.tsx` | Services               | RSC                    |
| `/blog`                  | `page.tsx` | Liste articles         | RSC (ISR)              |
| `/blog/[slug]`           | `page.tsx` | Article                | RSC (ISR)              |
| `/contact`               | `page.tsx` | Contact + formulaire   | RSC + Client           |

---

## Design system

### Tokens Tailwind

Personnalisation du thème dans `tailwind.config.ts` :

```ts
// Palette Cave Marli (à affiner selon la charte)
const colors = {
  primary: {
    50: "#fdf4f3",
    100: "#fce8e6",
    // ... bordeaux/marron
    900: "#4a1410",
  },
  secondary: {
    // Or/beige pour accents
  },
  neutral: {
    // Gris pour textes/backgrounds
  },
};

const fontFamily = {
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
  serif: ["var(--font-playfair)", "Georgia", "serif"], // Titres élégants
};
```

### Composants shadcn/ui

Composants installés :

- `button` : CTA, liens
- `card` : Produits, événements, articles
- `form` + `input` : Formulaires
- `dialog` : Modales
- `navigation-menu` : Menu principal
- `breadcrumb` : Fil d'Ariane
- `accordion` : FAQ
- `tabs` : Filtres produits
- `toast` : Notifications

### Variantes personnalisées

Exemple pour `Button` :

```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-medium transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-primary-600 text-white hover:bg-primary-700",
        secondary: "bg-secondary-100 text-secondary-900 hover:bg-secondary-200",
        outline: "border-2 border-primary-600 text-primary-600 hover:bg-primary-50",
        ghost: "hover:bg-neutral-100 text-neutral-900",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);
```

---

## SEO technique

### Metadata dynamique

Chaque page définit ses métadonnées :

```tsx
// src/app/vins/[slug]/page.tsx
import { Metadata } from "next";

export async function generateMetadata({ params }): Promise<Metadata> {
  const wine = await getWine(params.slug);

  return {
    title: `${wine.name} - ${wine.appellation} | Cave Marli`,
    description: wine.description,
    openGraph: {
      title: wine.name,
      description: wine.description,
      images: [wine.images[0]],
      type: "product",
    },
    twitter: {
      card: "summary_large_image",
      title: wine.name,
      description: wine.description,
      images: [wine.images[0]],
    },
  };
}
```

### Schema.org JSON-LD

Helper pour générer les schemas :

```tsx
// src/lib/seo.ts
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Cave Marli",
    description: "Caviste à La Rochelle...",
    address: {
      "@type": "PostalAddress",
      streetAddress: "108 Avenue Jean GUITON",
      addressLocality: "La Rochelle",
      postalCode: "17000",
      addressCountry: "FR",
    },
    telephone: "+33546453868",
    email: "20@cavemarli.com",
    openingHours: ["Tu-Sa 09:30-12:30,15:30-20:00"],
    priceRange: "€€",
  };
}
```

### Sitemap dynamique

```tsx
// src/app/sitemap.ts
export default async function sitemap() {
  const wines = await db.product.findMany({ where: { type: "wine" } });
  const events = await db.event.findMany();
  const posts = await db.post.findMany({ where: { published: true } });

  return [
    { url: "https://cavemarli.eu", lastModified: new Date() },
    { url: "https://cavemarli.eu/a-propos", lastModified: new Date() },
    // ... pages statiques
    ...wines.map((w) => ({
      url: `https://cavemarli.eu/vins/${w.slug}`,
      lastModified: w.updatedAt,
    })),
    // ... events, posts
  ];
}
```

---

## Performance

### Optimisations Next.js

1. **Images** : Utiliser `next/image` partout
   - Lazy-loading automatique
   - Responsive images
   - Conversion WebP/AVIF

2. **Fonts** : `next/font` pour optimiser le chargement

3. **Code splitting** : Automatique avec App Router

4. **Caching** :

   ```tsx
   // Revalidation ISR
   export const revalidate = 3600; // 1h
   ```

5. **Streaming** : Utiliser `<Suspense>` pour les sections lentes

### Bundle analysis

```bash
pnpm add -D @next/bundle-analyzer
```

---

## Accessibilité

### Checklist WCAG 2.2 AA

- ✅ Alt texts sur toutes les images
- ✅ Contrastes min 4.5:1
- ✅ Navigation clavier complète
- ✅ ARIA labels sur composants interactifs
- ✅ Focus visible
- ✅ Skip links
- ✅ Headings hiérarchiques
- ✅ Forms avec labels explicites

### Tests automatisés

```bash
pnpm add -D @axe-core/playwright
```

Test e2e avec axe :

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("homepage should not have accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
```

---

## Sécurité

### Variables d'environnement

```env
# .env.local (gitignored)
DATABASE_URL="postgresql://..."
RESEND_API_KEY="re_..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Validation inputs

Utilisation de Zod pour valider tous les inputs :

```ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  message: z.string().min(10, "Message trop court"),
});
```

### Rate limiting

Pour les API routes (formulaires) :

```bash
pnpm add @upstash/ratelimit @upstash/redis
```

---

## Testing

### Stack de tests

- **Unit tests** : Vitest + React Testing Library
- **E2E tests** : Playwright
- **Coverage** : Vitest coverage (objectif 80%)

### Scripts

```json
{
  "test": "vitest",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest --coverage",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui"
}
```

---

## Déploiement

### Vercel (recommandé)

1. **Connexion GitHub** : Auto-deploy sur push
2. **Preview deployments** : URL unique par PR
3. **Environment variables** : Configurées dans Vercel dashboard
4. **PostgreSQL** : Vercel Postgres ou Supabase

### Pipeline CI/CD

GitHub Actions (déjà configuré) :

- Lint
- Type-check
- Tests
- Build

---

## Monitoring

### Web Vitals

Intégration native Next.js :

```tsx
// src/app/layout.tsx
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
```

### Error tracking

Optionnel : Sentry

```bash
pnpm add @sentry/nextjs
```

---

## Prochaines étapes

1. ✅ Documentation (ce fichier)
2. ⏳ Implémenter les models Prisma
3. ⏳ Créer le design system shadcn
4. ⏳ Développer les pages MVP
5. ⏳ Tests et QA
6. ⏳ Déploiement staging
7. ⏳ Déploiement production

---

**Dernière mise à jour** : 10 octobre 2025
