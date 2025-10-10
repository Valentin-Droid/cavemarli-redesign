# Audit du site Cave Marli

**Date d'audit** : 10 octobre 2025
**URL auditée** : https://www.cavemarli.eu/
**Pages analysées** : 9 pages publiques

## Résumé exécutif

Cave Marli est un caviste établi à La Rochelle depuis 2003, géré par Fabrice RABOTEAU. Le site actuel présente plusieurs lacunes en termes de SEO, d'accessibilité, de performance et d'expérience utilisateur qui nécessitent une refonte complète.

### Points forts identifiés

- **Positionnement clair** : Cave spécialisée avec 700+ références de vins
- **Offre différenciante** : Dégustations whisky/rhum, carte privilège, services de livraison
- **Proximité** : Localisation stratégique (50m du marché central)
- **Expertise** : Focus sur les vignerons récoltants, politique de prix raisonnable

### Problèmes critiques

- **SEO technique** : Métadonnées manquantes ou dupliquées, structure HTML déficiente
- **Accessibilité** : Images sans texte alt, manque de structure sémantique
- **UX/Navigation** : Plusieurs pages 404, arborescence confuse
- **Performance** : Images non optimisées, pas de lazy-loading
- **Mobile** : Expérience mobile probablement limitée
- **Conversion** : CTA peu visibles, parcours utilisateur non optimisé

---

## 1. Inventaire des contenus

### Pages scrapées avec succès

| URL                                       | Title                          | Status | Observations                   |
| ----------------------------------------- | ------------------------------ | ------ | ------------------------------ |
| `/`                                       | CAVE MARLI-Caviste La Rochelle | ✅ OK  | Page d'accueil                 |
| `/contact`                                | Contact                        | ✅ OK  | Coordonnées + formulaire       |
| `/plan-dacces`                            | Plan d'accès                   | ❌ 404 | **Page n'existe plus**         |
| `/services`                               | Services+                      | ✅ OK  | Livraison, cadeaux, vins frais |
| `/carte-privilege-marli`                  | Carte Privilège                | ✅ OK  | Programme fidélité             |
| `/animation-degustation`                  | Animation dégustation          | ❌ 404 | **Page n'existe plus**         |
| `/degustation-tour-du-monde-des-whiskies` | Tour Whiskies                  | ❌ 404 | **Page n'existe plus**         |
| `/degustation-tour-du-monde-des-rhums`    | Tour Rhums                     | ❌ 404 | **Page n'existe plus**         |
| `/calendrier-dates-degust`                | Calendrier dégustations        | ✅ OK  | Réservations Whisky/Rhum       |

### Contenus identifiés

**Pages fonctionnelles** :

- Accueil : présentation, dégustations, formulaire newsletter
- Contact : coordonnées, formulaire, horaires
- Services : livraison, cadeaux, vins au frais, relais UPS
- Carte Privilège : programme fidélité avec avantages
- Calendrier : réservation dégustations whisky/rhum

**Sections manquantes** (à créer) :

- À propos / Histoire
- Catalogue produits (vins, spiritueux)
- Blog / Actualités
- FAQ
- Mentions légales (lien trouvé mais page non scrapée)
- CGU/CGV
- Politique de confidentialité RGPD

---

## 2. Analyse SEO

### 2.1. Meta Titles et Descriptions

#### Problèmes identifiés

| Page            | Title                                                                                  | Meta Description                                                | Problème                                 |
| --------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------- |
| Accueil         | CAVE MARLI-Caviste La Rochelle - vente de vin et spiritueux -                          | Complète (163 car.)                                             | ✅ OK mais pourrait être plus engageante |
| Contact         | CAVE MARLI-Caviste sur La Rochelle- vente de vin et spiritueux - Contact               | Faible valeur ajoutée                                           | ⚠️ Dupliquée, peu attractive             |
| Services        | CAVE MARLI-Caviste sur La Rochelle- vente de vin et spiritueux - Services+             | Mots-clés listés sans contexte                                  | ⚠️ Non optimisée                         |
| Carte Privilège | CAVE MARLI-Caviste sur La Rochelle- vente de vin et spiritueux - CARTE PRIVILEGE MARLI | Description générique dupliquée                                 | ❌ Très mauvaise                         |
| Calendrier      | CAVE MARLI                                                                             | "CAVE MARLI est l'un des plus importants cavistes de France..." | ❌ **Description fausse et trompeuse**   |
| Pages 404       | Idem accueil                                                                           | Idem accueil                                                    | ❌ Métadonnées dupliquées                |

**Recommandations** :

- Réécrire toutes les meta descriptions (150-160 car., uniques, engageantes)
- Optimiser les titles pour inclure mots-clés + proposition de valeur
- Implémenter des titles dynamiques par page

### 2.2. Structure HTML et headings

#### Problèmes critiques

- **H1 multiples** : La page d'accueil contient **4 H1** au lieu d'un seul

  ```
  H1: "Idée Cadeau !!! à offrir"
  H1: "DEGUSTATION WHISKY"
  H1: "DEGUSTATION RHUM"
  H1: "CAVE MARLI - Fabrice, Caviste - La Rochelle"
  ```

- **Absence de H3** : Aucun H3 détecté sur aucune page (hiérarchie incomplète)

- **H2 peu structurants** : Headings génériques ("Infos consommateurs", "Contact") sans valeur SEO

**Recommandations** :

- 1 seul H1 par page, descriptif et contenant le mot-clé principal
- Hiérarchie H1 > H2 > H3 > H4 cohérente et sémantique
- Utiliser les headings pour structurer le contenu, pas juste la présentation

### 2.3. Images

#### Problèmes d'accessibilité et SEO

- **61 images** sur la page d'accueil
- **Alt manquants** : 95% des images ont `alt=""` (vide)
- **Nommage opaque** : cache_43793546.jpg, thumb_43793547.jpg
- **Poids non optimisés** : Pas de formats modernes (WebP, AVIF)

**Recommandations** :

- Ajouter des alt descriptifs à toutes les images
- Renommer les fichiers avec des noms sémantiques
- Optimiser et convertir en WebP/AVIF
- Implémenter lazy-loading + responsive images

### 2.4. Schema.org et données structurées

**Status** : Aucune donnée structurée JSON-LD détectée

**À implémenter** :

- `LocalBusiness` : nom, adresse, téléphone, horaires
- `Product` : pour les bouteilles/produits phares
- `Event` : pour les dégustations
- `Organization` : informations sur l'entreprise
- `BreadcrumbList` : fil d'Ariane

### 2.5. Liens internes

**Statistiques** :

- Liens internes : 20-30 par page
- Liens cassés : Plusieurs pages 404 (plan-dacces, animation-degustation, dégustations whiskies/rhums)

**Problèmes** :

- URLs avec caractères accentués encodés (%C3%A9)
- Pas de structure cohérente (mélange de slugs FR/EN)
- Liens de navigation dupliqués dans header/footer

**Recommandations** :

- Nettoyer les URLs (slugs sans accents)
- Implémenter un système de redirections 301 pour les anciennes URLs
- Créer un sitemap HTML + XML propre

---

## 3. Analyse UX/UI

### 3.1. Navigation et IA

**Problèmes identifiés** :

1. **Menu principal confus** :
   - "Services+" : Nom peu clair
   - "PAIEMENT EN LIGNE €€€€" : Trop technique, pas user-friendly
   - "CALENDRIER DATES DEGUST" : Nom tronqué

2. **Arborescence plate** :
   - Pas de catégories produits visibles
   - Impossible de naviguer dans le catalogue depuis le site public

3. **Liens cassés** :
   - 4 pages 404 sur 9 pages scrapées (44% de taux d'erreur !)

**Recommandations** :

- Repenser le menu principal : Vins, Spiritueux, Dégustations, Services, Contact
- Créer des catégories de produits navigables
- Implémenter un fil d'Ariane
- Ajouter une recherche globale

### 3.2. Parcours utilisateur

**Scénarios critiques** :

1. **Acheter une bouteille** :
   - ❌ Impossible : Pas de catalogue en ligne
   - Seulement paiement en ligne (probablement pour régler une facture existante)

2. **Réserver une dégustation** :
   - Page calendrier fonctionnelle
   - Formulaires de réservation présents
   - ⚠️ UX du formulaire probablement améliorable

3. **Contacter la cave** :
   - ✅ Page contact claire avec formulaire
   - Coordonnées visibles : téléphone, email, adresse, horaires

4. **En savoir plus sur la cave** :
   - ⚠️ Informations dispersées
   - Pas de page "À propos" dédiée

**Recommandations** :

- Créer un catalogue en ligne (même en "vitrine" sans e-commerce)
- Simplifier la réservation de dégustations
- Ajouter des CTA clairs sur chaque page
- Créer une page À propos engageante

### 3.3. Conversion

**CTA identifiés** :

- Formulaire newsletter (accueil)
- Formulaires de réservation dégustation
- Formulaire contact
- Lien "PAIEMENT EN LIGNE"

**Problèmes** :

- CTA peu visibles et peu engageants
- Pas de hiérarchie claire des actions principales
- Manque de réassurance (témoignages, avis, badges)

**Recommandations** :

- Définir les actions principales par page
- Ajouter des CTA visuellement distincts
- Intégrer des éléments de réassurance
- Créer des landing pages dédiées pour dégustations

---

## 4. Analyse de contenu

### 4.1. Qualité rédactionnelle

**Observations** :

✅ **Points positifs** :

- Ton authentique et personnel
- Informations clés présentes (localisation, expertise, offre)
- Mise en avant de Fabrice RABOTEAU (personnification)

⚠️ **Points d'amélioration** :

- Fautes de frappe ("Choisisez" au lieu de "Choisissez")
- Contenus parfois trop denses et peu structurés
- Manque de storytelling autour de la cave et de Fabrice

### 4.2. Contenus manquants

**Pages essentielles à créer** :

- À propos / Notre histoire
- FAQ (questions fréquentes sur vins, livraison, dégustations)
- Blog / Actualités (conseils œnologie, nouveautés, événements)
- Catalogue de produits (vins de Bordeaux, Bourgogne, spiritueux, etc.)
- Fiches produits détaillées

**Contenus à enrichir** :

- Présentation des dégustations (déroulé, ambiance, témoignages)
- Explication du programme fidélité
- Détails des services (livraison, emballage cadeau)

---

## 5. Analyse technique

### 5.1. Performance

**Estimations basées sur l'analyse** :

❌ **Problèmes probables** :

- Nombreuses images non optimisées
- Pas de lazy-loading
- Fichiers cache volumineux
- Absence de CDN

**Recommandations** :

- Optimiser toutes les images (WebP, compression)
- Implémenter lazy-loading
- Minifier CSS/JS
- Utiliser un CDN
- Mesurer Core Web Vitals et viser :
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1

### 5.2. Accessibilité (WCAG 2.2 AA)

**Problèmes identifiés** :

❌ **Critiques** :

- Images sans alt (critère 1.1.1)
- Hiérarchie de headings incorrecte (critère 1.3.1)
- Liens "Connexion", "Déconnexion" peu explicites hors contexte (critère 2.4.4)

⚠️ **Probables** :

- Contrastes de couleurs non vérifiés
- Navigation clavier non testée
- Formulaires sans labels appropriés

**Recommandations** :

- Audit complet axe-core/WAVE
- Corriger toutes les images (alt obligatoires et descriptifs)
- Tester navigation clavier
- Vérifier les contrastes (WCAG AA minimum 4.5:1)
- Ajouter des ARIA labels si nécessaire

### 5.3. Mobile

**Status** : Non testé directement mais probablement limité (site builder IONOS)

**Recommandations** :

- Design mobile-first pour la refonte
- Tester sur vrais devices (iOS, Android)
- Menu burger accessible
- Touch targets minimum 44x44px
- Texte lisible sans zoom

---

## 6. Analyse RGPD et légal

### 6.1. Conformité RGPD

**Observations** :

⚠️ **Formulaires** :

- Mention de consentement pour stockage des données (✅)
- Droit de révocation mentionné (✅)
- Mais : Pas de lien vers politique de confidentialité
- Pas de mécanisme de gestion des préférences cookies

**Recommandations** :

- Créer une page Politique de confidentialité complète
- Implémenter un bandeau cookies conforme
- Documenter les traitements de données (formulaires, newsletter, etc.)
- Ajouter un lien "Gérer mes données" / "Supprimer mes données"

### 6.2. Mentions légales

**Status** :

- Lien "Mentions légales" présent dans footer
- Page non scrapée (probablement protégée ou inexistante)

**Recommandations** :

- Créer/compléter mentions légales (éditeur, hébergeur, etc.)
- Ajouter CGU si applicable
- Ajouter CGV si vente en ligne envisagée

---

## 7. Recommandations prioritaires

### 🔴 Priorité CRITIQUE (Sprint 1)

1. **Corriger les pages 404** : Créer ou rediriger plan-dacces, dégustations
2. **Fixer le SEO basique** :
   - 1 seul H1 par page
   - Meta descriptions uniques et engageantes
   - Alt sur toutes les images
3. **Optimiser les images** : WebP, lazy-loading, alt texts
4. **Créer les pages légales** : Mentions légales, Politique de confidentialité, CGU
5. **Implémenter un sitemap XML** et robots.txt propres

### 🟠 Priorité HAUTE (Sprint 2-3)

6. **Catalogue produits** : Créer une section navigable (Vins, Spiritueux)
7. **Page À propos** : Raconter l'histoire de Fabrice et de Cave Marli
8. **Améliorer UX réservation dégustations** : Simplifier le parcours
9. **Ajouter Schema.org** : LocalBusiness, Product, Event
10. **Mobile-first redesign** : Responsive complet

### 🟡 Priorité MOYENNE (Sprint 4+)

11. **Blog / Actualités** : Contenus SEO + engagement
12. **FAQ** : Questions fréquentes clients
13. **Témoignages / Avis clients** : Social proof
14. **Optimisations avancées** : PWA, offline, analytics
15. **Accessibilité avancée** : Audit WCAG complet, tests utilisateurs

---

## 8. Proposition de sitemap cible

```
cavemarli-redesign/
├── Accueil (/)
│   ├── Hero + présentation
│   ├── Sélection de vins/spiritueux
│   ├── Prochaines dégustations
│   └── Newsletter
│
├── À propos (/a-propos)
│   ├── Notre histoire
│   ├── Fabrice Raboteau
│   ├── Notre philosophie
│   └── La cave en images
│
├── Vins (/vins)
│   ├── Bordeaux
│   ├── Bourgogne
│   ├── Rhône
│   ├── Loire
│   ├── Champagne
│   └── Autres régions
│
├── Spiritueux (/spiritueux)
│   ├── Whiskies
│   ├── Rhums
│   ├── Cognac & Armagnac
│   └── Autres spiritueux
│
├── Dégustations (/degustations)
│   ├── Tour du Monde des Whiskies
│   ├── Tour du Monde des Rhums
│   ├── Calendrier & Réservation
│   └── Soirées en images
│
├── Services (/services)
│   ├── Livraison
│   ├── Cadeaux & coffrets
│   ├── Vins au frais
│   ├── Relais colis UPS
│   └── Carte Privilège
│
├── Blog (/blog)
│   ├── Conseils œnologie
│   ├── Nouveautés
│   └── Événements
│
├── Contact (/contact)
│   ├── Formulaire
│   ├── Coordonnées
│   ├── Horaires
│   └── Plan d'accès (Google Maps)
│
└── Pages légales
    ├── Mentions légales (/mentions-legales)
    ├── CGU (/cgu)
    ├── Politique de confidentialité (/confidentialite)
    └── FAQ (/faq)
```

---

## 9. Opportunités business

### 9.1. E-commerce (option future)

**Actuellement** : Pas de vente en ligne

**Opportunité** : Ajouter une boutique en ligne pour :

- Élargir la clientèle au-delà de La Rochelle
- Vendre des coffrets cadeaux
- Proposer abonnements / livraisons récurrentes

**Prérequis** :

- Licence de vente d'alcool en ligne
- Gestion des stocks
- Logistique de livraison (alcool réglementé)
- Paiement sécurisé (Stripe, PayPlug)

### 9.2. Contenus premium

**Idées** :

- Vidéos de dégustations
- Guides d'achat interactifs ("Quel vin pour quel plat ?")
- Parcours de découverte (quiz)
- Formations œnologie en ligne

### 9.3. Fidélisation

**Programme existant** : Carte Privilège

**Améliorations** :

- Application mobile / PWA
- Programme de parrainage
- Offres exclusives membres
- Historique d'achats en ligne

---

## 10. Conclusion

Le site actuel de Cave Marli souffre de lacunes techniques, SEO et UX qui limitent fortement son potentiel. Une refonte complète est nécessaire pour :

✅ **Améliorer la visibilité** (SEO, performance)
✅ **Faciliter la conversion** (UX, CTA clairs)
✅ **Renforcer la crédibilité** (design moderne, accessibilité)
✅ **Préparer l'avenir** (e-commerce, contenus, fidélisation)

La stratégie recommandée est une approche **MVP itératif** :

1. Sprint 1 : Corrections critiques + pages essentielles
2. Sprint 2-3 : Catalogue + UX améliorée
3. Sprint 4+ : Fonctionnalités avancées + contenus

**Délai estimé (MVP complet)** : 8-10 semaines
**Technos recommandées** : Next.js 14, TypeScript, Tailwind, shadcn/ui, Prisma

---

**Rapport généré le** : 10 octobre 2025
**Données source** : Scraping de 9 pages publiques (robots.txt respecté)
