# Configuration de l'interface admin avec Clerk

Ce guide décrit comment finaliser la configuration de l'interface d'administration de Cave Marli avec Clerk pour l'authentification.

## 📋 Prérequis

- Node.js 18+ installé
- Compte Clerk (gratuit jusqu'à 10,000 utilisateurs actifs/mois)
- Accès au projet Next.js

---

## 🚀 Installation

### Étape 1 : Installer les dépendances

```bash
npm install
```

Cela installera `@clerk/nextjs` déjà ajouté dans package.json.

---

## 🔑 Configuration Clerk

### Étape 2 : Créer une application Clerk

1. Allez sur [https://clerk.com](https://clerk.com) et créez un compte
2. Cliquez sur **"Create application"**
3. Donnez un nom : `Cave Marli Admin`
4. Choisissez les méthodes d'authentification :
   - ✅ Email + Password (recommandé)
   - ✅ Google (optionnel)
   - ✅ GitHub (optionnel)
5. Cliquez sur **"Create application"**

### Étape 3 : Récupérer les clés API

1. Dans le dashboard Clerk, allez dans **"API Keys"**
2. Copiez les clés suivantes :
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (commence par `pk_test_`)
   - `CLERK_SECRET_KEY` (commence par `sk_test_`)

### Étape 4 : Configurer les variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```bash
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_XXXXXXXXXXXXXXXXXX
CLERK_SECRET_KEY=sk_test_XXXXXXXXXXXXXXXXXX

# Database (existant)
DATABASE_URL="file:./dev.db"
```

⚠️ **Important** : Ne committez JAMAIS le fichier `.env.local` !

---

## 👤 Configuration des utilisateurs

### Étape 5 : Créer le premier utilisateur admin

1. Dans le dashboard Clerk, allez dans **"Users"**
2. Cliquez sur **"Create user"**
3. Remplissez :
   - Email : `fabrice@cavemarli.eu` (ou votre email)
   - Password : Choisissez un mot de passe sécurisé
   - First name : `Fabrice`
   - Last name : `RABOTEAU`
4. Cliquez sur **"Create"**

### Étape 6 : Ajouter le rôle admin (optionnel mais recommandé)

Pour implémenter les rôles (admin vs manager) :

1. Dans le dashboard Clerk, allez dans **"Customize session token"**
2. Ajoutez ce template JSON :

```json
{
  "metadata": "{{user.public_metadata}}"
}
```

3. Cliquez sur **"Save"**

4. Revenez dans **"Users"**, sélectionnez votre utilisateur
5. Cliquez sur **"Metadata"** → **"Public metadata"**
6. Ajoutez :

```json
{
  "role": "admin"
}
```

7. Cliquez sur **"Save"**

---

## 🎨 Configuration des URLs (important)

### Étape 7 : Configurer les redirections

Dans le dashboard Clerk, allez dans **"Paths"** :

1. **Sign-in path** : `/admin/login`
2. **Sign-up path** : `/admin/login` (on désactive l'inscription publique)
3. **After sign-in** : `/admin/dashboard`
4. **After sign-out** : `/`

### Étape 8 : Désactiver l'inscription publique (sécurité)

Dans **"Settings"** → **"Restrictions"** :

1. Cochez **"Restrict sign-ups"**
2. Mode : **"Invite only"**

Cela garantit que seuls les utilisateurs invités peuvent créer un compte.

---

## 🧪 Test de l'authentification

### Étape 9 : Tester la connexion

```bash
npm run dev
```

1. Ouvrez [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Connectez-vous avec les identifiants créés à l'étape 5
3. Vous devriez être redirigé vers `/admin/dashboard`
4. Vérifiez que votre nom s'affiche dans la sidebar
5. Cliquez sur l'avatar pour voir le menu utilisateur

### Étape 10 : Tester la protection des routes

1. Déconnectez-vous en cliquant sur l'avatar → **"Sign out"**
2. Essayez d'accéder à [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard)
3. Vous devriez être automatiquement redirigé vers `/admin/login`

✅ Si tout fonctionne, l'authentification est correctement configurée !

---

## 📊 Base de données

### Étape 11 : Générer le schéma Prisma

```bash
npm run db:generate
npm run db:push
```

### Étape 12 : Alimenter la base (optionnel)

```bash
npm run db:seed
```

Cela créera des données de démonstration pour les produits et événements.

---

## 🔐 Gestion des rôles (avancé)

### Vérifier le rôle dans le code

Pour restreindre certaines actions aux admins uniquement :

```typescript
import { auth } from '@clerk/nextjs/server';

export default async function AdminOnlyPage() {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role as string;

  if (role !== 'admin') {
    return <div>Accès refusé. Réservé aux administrateurs.</div>;
  }

  return <div>Contenu admin</div>;
}
```

### Créer un utilisateur "manager" avec accès limité

1. Créez un nouveau utilisateur dans Clerk
2. Ajoutez `"role": "manager"` dans son public metadata
3. Le manager pourra se connecter mais n'aura pas accès aux paramètres sensibles

---

## 🌐 Déploiement en production

### Étape 13 : Configurer les clés de production

1. Dans le dashboard Clerk, activez **"Production"** en haut à droite
2. Récupérez les nouvelles clés (commencent par `pk_live_` et `sk_live_`)
3. Ajoutez-les dans les variables d'environnement de votre plateforme de déploiement (Vercel, Netlify, etc.)

### Étape 14 : Configurer le domaine de production

Dans Clerk **"Domains"** :

1. Ajoutez votre domaine : `www.cavemarli.eu`
2. Mettez à jour les URLs :
   - Sign-in : `https://www.cavemarli.eu/admin/login`
   - After sign-in : `https://www.cavemarli.eu/admin/dashboard`

---

## 📚 Ressources supplémentaires

- **Documentation Clerk** : [https://clerk.com/docs](https://clerk.com/docs)
- **Support Clerk** : [https://clerk.com/support](https://clerk.com/support)
- **Guide utilisateur** : Voir `DOCS/ADMIN_GUIDE.md`

---

## ❓ Dépannage

### Erreur "Missing publishable key"

- Vérifiez que `.env.local` existe et contient les clés
- Redémarrez le serveur : `npm run dev`

### Erreur "Invalid session"

- Supprimez les cookies du navigateur pour `localhost:3000`
- Reconnectez-vous

### L'avatar n'apparaît pas

- Vérifiez que `@clerk/nextjs` est bien installé : `npm list @clerk/nextjs`
- Vérifiez que le ClerkProvider est dans `src/app/layout.tsx`

---

## ✅ Checklist finale

- [ ] Compte Clerk créé
- [ ] Application Clerk configurée
- [ ] Clés API ajoutées dans `.env.local`
- [ ] Premier utilisateur admin créé
- [ ] Rôle admin ajouté dans metadata
- [ ] Inscription publique désactivée
- [ ] Test de connexion réussi
- [ ] Test de protection des routes réussi
- [ ] Base de données initialisée

🎉 **Félicitations !** L'interface admin est prête à être utilisée.

---

Pour toute question technique, référez-vous au guide utilisateur dans `DOCS/ADMIN_GUIDE.md`.
