# Installation finale de l'interface admin

## Étapes restantes pour activer l'admin

### 1. Installer les dépendances manquantes

```bash
npm install next-auth@beta bcryptjs @types/bcryptjs sharp @types/sharp
```

**Note :** Si `sharp` échoue, ce n'est pas bloquant. Il est uniquement nécessaire pour l'optimisation automatique des images.

### 2. Configurer les variables d'environnement

Créer/compléter `.env.local` à la racine :

```env
# Base de données
DATABASE_URL="file:./dev.db"

# NextAuth (générer un secret avec: openssl rand -base64 32)
NEXTAUTH_SECRET="votre-secret-aleatoire-tres-long-et-securise"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Appliquer la migration Prisma

```bash
npm run db:generate
npm run db:push
```

Cela créera la table `users` dans la base de données.

### 4. Créer le premier utilisateur admin

Créer `scripts/create-admin.ts` :

```typescript
import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@cavemarli.eu";
  const password = "VotreMotDePasseSecurise123!";

  const hashedPassword = await hash(password, 12);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      firstName: "Admin",
      lastName: "Cave Marli",
      role: "ADMIN",
      isActive: true,
    },
  });

  console.log("✅ Utilisateur admin créé:");
  console.log("   Email:", user.email);
  console.log("   Mot de passe:", password);
  console.log("");
  console.log("⚠️  Changez ce mot de passe après la première connexion!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

Exécuter :

```bash
tsx scripts/create-admin.ts
```

### 5. Activer NextAuth dans l'application

Créer `src/app/api/auth/[...nextauth]/route.ts` :

```typescript
import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth/config";

const handler = NextAuth(authConfig);

export { handler as GET, handler as POST };
```

### 6. Décommenter le code d'authentification

Dans les fichiers suivants, décommenter les sections marquées `// TODO: Décommenter` :

- `src/lib/auth/config.ts`
- `src/lib/auth/utils.ts`
- `src/app/admin/login/page.tsx`
- `src/middleware.ts`

### 7. Tester l'interface admin

```bash
npm run dev
```

Accéder à : http://localhost:3000/admin/login

Identifiants :

- **Email :** admin@cavemarli.eu
- **Mot de passe :** Celui défini dans le script create-admin.ts

---

## Structure de l'admin créée

```
src/app/admin/
├── layout.tsx                    # Layout avec sidebar navigation
├── login/
│   └── page.tsx                  # Page de connexion
├── dashboard/
│   └── page.tsx                  # Dashboard avec stats
├── products/
│   ├── page.tsx                  # Liste des produits
│   └── new/
│       └── page.tsx              # Formulaire nouveau produit
│
└── (à créer) :
    ├── events/                   # Gestion événements
    ├── blog/                     # Gestion blog
    ├── gallery/                  # Galerie photos
    ├── messages/                 # Messages de contact
    ├── subscribers/              # Newsletter
    └── settings/                 # Paramètres
```

---

## Fonctionnalités implémentées

✅ **Authentification**

- Login sécurisé avec NextAuth.js
- Hash bcrypt des mots de passe
- Protection des routes admin par middleware

✅ **Dashboard**

- Vue d'ensemble avec statistiques
- Événements à venir
- Derniers messages
- Actions rapides

✅ **Gestion produits**

- Liste avec recherche et filtres
- Formulaire d'ajout/modification
- Gestion stock (en stock/rupture)
- Mise en avant (featured)

✅ **Documentation**

- Guide utilisateur complet pour gérant non-informaticien (DOCS/ADMIN_GUIDE.md)
- Instructions techniques (ce fichier)

---

## Fonctionnalités à implémenter (phase 2)

🔲 **Gestion événements**

- Formulaire création/modification
- Liste des inscriptions
- Confirmation/annulation

🔲 **Gestion blog**

- Éditeur d'articles
- Catégories et tags
- Brouillon/Publication

🔲 **Galerie photos**

- Upload multiple
- Glisser-déposer
- Suppression

🔲 **Messages de contact**

- Liste avec filtres
- Marquer comme lu
- Archivage

🔲 **Newsletter**

- Liste des abonnés
- Export CSV

🔲 **Paramètres**

- Informations cave (adresse, horaires)
- Modification mot de passe
- Gestion utilisateurs (si plusieurs employés)

🔲 **API Routes**

- POST/PUT/DELETE pour produits
- POST/PUT/DELETE pour événements
- Upload images
- Authentification API

---

## Optimisation images (optionnel)

Le script `scripts/optimize-images.ts` est prêt mais nécessite sharp.

Pour l'activer :

1. Installer sharp (déjà tenté plus haut)
2. Décommenter le code dans le script
3. Lancer : `npm run optimize-images`

Cela générera des variantes WebP et AVIF pour toutes les images.

---

## Sécurité - Points d'attention

⚠️ **Avant la mise en production** :

1. **Changer NEXTAUTH_SECRET** : Utiliser une vraie clé aléatoire
2. **Changer le mot de passe admin** : Via l'interface ou la base de données
3. **Limiter les tentatives de connexion** : Ajouter rate limiting (express-rate-limit ou similaire)
4. **HTTPS obligatoire** : En production, toujours utiliser HTTPS
5. **Sauvegardes DB** : Planifier des backups automatiques de la base SQLite

---

## Support

**Fichiers de référence :**

- `DOCS/ADMIN_GUIDE.md` : Guide utilisateur pour le gérant
- `DOCS/IMAGES_SELECTION.md` : Rapport d'analyse des images
- `data/images/mapping.json` : Mapping des images sélectionnées
- `prisma/schema.prisma` : Schéma de base de données complet

**Commandes utiles :**

```bash
# Lancer le dev server
npm run dev

# Ouvrir Prisma Studio (interface DB)
npm run db:studio

# Régénérer le client Prisma après modif schema
npm run db:generate

# Appliquer les migrations
npm run db:push
```

---

**Date de création :** 13 octobre 2025
**Version :** 1.0
