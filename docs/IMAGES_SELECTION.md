# Rapport de Sélection des Images

**Date d'analyse :** 13 octobre 2025
**Dossier analysé :** `public/images/cave/`
**Images analysées :** 24 fichiers

---

## Résumé Exécutif

L'analyse des images issues du scraping de l'ancien site https://www.cavemarli.eu/ révèle **une disponibilité très limitée d'images exploitables**. Sur 24 fichiers récupérés, seulement **5 images sont utilisables** pour le nouveau site, dont 1 seule en qualité HD.

### Statistiques

- **Images sélectionnées :** 5 / 24 (21%)
- **Images rejetées :** 19 / 24 (79%)
- **Qualité moyenne :** Faible à Moyenne
- **Recommandation principale :** Shooting photo professionnel requis

---

## Images Sélectionnées

### 1. cache_34916259.jpg ⭐ Priorité 1

**Dimensions :** 1228 × 816 px
**Poids :** 131 KB
**Qualité :** HD
**Usage principal :** `hero_home`

**Justification :**

- Meilleure résolution disponible dans tout le lot
- Ratio 3:2 idéal pour bannières hero responsive
- Dimensions adaptées aux écrans modernes (jusqu'à tablette HD)
- Bonne compression (131KB pour cette taille)

**Usages alternatifs possibles :**

- Bannière page "À propos" (`about_hero`)
- Bannière page "Services" (`services_banner`)

**Actions à prévoir :**

- Générer variantes : 1920w, 1280w, 768w, 480w
- Formats : WebP (80%), AVIF (75%)
- Ajouter lazy-loading

---

### 2. cache_44246994.jpg ⭐ Priorité 2

**Dimensions :** 880 × 297 px
**Poids :** 141 KB
**Qualité :** Moyenne-Haute
**Usage principal :** `events_banner`

**Justification :**

- Format panoramique unique (ratio ~3:1)
- Parfait pour bannières de section horizontales
- Bonne qualité malgré dimensions moyennes
- Poids acceptable pour une bannière

**Usages alternatifs possibles :**

- Header page catalogue (`catalogue_header`)
- Header blog (`blog_header`)

**Actions à prévoir :**

- Générer variantes : 1280w, 768w, 480w
- Formats : WebP, AVIF
- Optimisation compression

---

### 3. cache_44167092.jpg ⭐ Priorité 3

**Dimensions :** 350 × 233 px
**Poids :** 22 KB
**Qualité :** Moyenne
**Usage principal :** `product_placeholder`

**Justification :**

- Dimensions standard pour cartes produits
- Ratio 3:2 classique
- Poids très léger (22KB) = excellent pour performances
- Utilisable en fallback pour produits sans photo

**Usages alternatifs possibles :**

- Thumbnail articles blog (`blog_post_thumbnail`)
- Cartes événements (`event_card`)

**Actions à prévoir :**

- Générer variantes : 600w, 400w, 300w
- Formats : WebP, AVIF

---

### 4. cache_37187303.jpg ⭐ Priorité 4

**Dimensions :** 287 × 176 px
**Poids :** 12 KB
**Qualité :** Faible-Moyenne
**Usage principal :** `category_thumbnail`

**Justification :**

- Petite taille mais poids ultra-optimisé (12KB)
- Adapté aux miniatures de navigation/catégories
- Ratio proche du 16:9
- Bonne compression native

**Usages alternatifs possibles :**

- Miniature produits connexes (`related_product_thumb`)

**Actions à prévoir :**

- Générer variantes : 200w, 150w
- Formats : WebP principalement

---

### 5. logo.png ⭐ Priorité 1

**Format :** PNG avec transparence
**Poids :** 21 KB
**Qualité :** Haute
**Usage principal :** `site_logo`

**Justification :**

- PNG transparent = flexible sur tous fonds
- Qualité optimale pour branding
- Poids acceptable pour un logo
- Utilisable header, footer, favicon

**Usages alternatifs possibles :**

- Source favicon multi-tailles (`favicon_source`)
- Logo OpenGraph (`og_image_logo`)
- Logo emails transactionnels

**Actions à prévoir :**

- Générer favicons : 16×16, 32×32, 48×48, 180×180, 192×192, 512×512
- Format WebP pour usages web non-critiques
- Conserver PNG original pour print/haute-résolution

---

## Images Rejetées

### Raisons de rejet

| Catégorie     | Nombre | Raison                  | Détails                                                        |
| ------------- | ------ | ----------------------- | -------------------------------------------------------------- |
| Thumbnails    | 17     | Dimensions trop petites | 18×25 à 33×25 px – qualité insuffisante pour affichage moderne |
| Logo GIF      | 1      | Format obsolète         | 323B – remplacé par logo.png                                   |
| Icône printer | 1      | Non pertinent           | Icône d'impression (336B) – non utilisé dans design moderne    |

**Voir détails complets dans :** `logs/images_selection_skipped.json`

---

## Contenus Manquants – Besoins Identifiés

### 🔴 Priorité HAUTE

#### 1. Photos Produits Individuels

**Besoin :** 100-180 photos de produits (bouteilles)

- **Vins :** 50-100 bouteilles
- **Champagnes :** 20-30 bouteilles
- **Spiritueux :** 30-50 bouteilles

**Recommandation :**

- Shooting photo professionnel avec fond neutre blanc/gris
- Éclairage studio pour reflets bouteilles uniformes
- Cadrage : bouteille entière + étiquette lisible
- Format : 2000×3000 px minimum (portrait)
- Livraison : JPG haute qualité + PNG avec transparence

**Budget estimé :** 2-5€/photo (shooting lot) = 200-900€ total

---

#### 2. Photo Équipe / Gérant

**Besoin :** 1-3 photos professionnelles

- Portrait du gérant en cave
- Photo d'équipe (si applicable)
- Contexte : dans la boutique, avec bouteilles en arrière-plan

**Recommandation :**

- Photographe portrait professionnel
- Shooting 1-2h sur place
- 10-20 clichés livrés retouchés

**Budget estimé :** 150-400€

---

### 🟠 Priorité MOYENNE

#### 3. Photos Intérieur Cave

**Besoin :** 5-10 photos ambiance boutique

- Rayons avec bouteilles
- Cave/arrière-boutique (si visite client)
- Comptoir/espace dégustation
- Vitrine extérieure

**Recommandation :**

- Photographe architecture/commerce
- Shooting 2-3h
- Éclairage naturel + retouches légères

**Budget estimé :** 300-600€

**Alternative temporaire :**

- Photos Unsplash/Pexels libres de droits
- Recherche : "wine cellar interior", "wine shop", "wine store shelves"
- Créditer photographe si requis

---

#### 4. Photos Événements Dégustations

**Besoin :** 8-15 photos d'événements passés ou futurs

- Verres de dégustation
- Participants en train de goûter
- Présentation produits
- Ambiance conviviale

**Recommandation :**

- Utiliser archives si existantes (vérifier droits/consentements)
- Sinon : prévoir shooting lors prochain événement
- Respecter RGPD : flouter visages ou obtenir consentements écrits

**Alternative temporaire :**

- Photos Unsplash libres de droits : "wine tasting event", "sommelier tasting"

---

### 🟢 Priorité BASSE

#### 5. Images Hero Supplémentaires

**Besoin :** 3-5 images hero rotation homepage

- Vignobles français (Bordeaux, Bourgogne, Champagne)
- Verres de vin (rouge, blanc, rosé)
- Ambiance cave traditionnelle

**Recommandation :**

- Banque d'images libres de droits professionnelles
- Sources recommandées :
  - [Unsplash Wine Cellar](https://unsplash.com/s/photos/wine-cellar)
  - [Unsplash Wine Tasting](https://unsplash.com/s/photos/wine-tasting)
  - [Unsplash French Wine](https://unsplash.com/s/photos/french-wine)
  - [Pexels Wine Collection](https://www.pexels.com/search/wine/)

**Coût :** Gratuit (licence Unsplash/Pexels)

---

## Plan d'Optimisation des Images Sélectionnées

### Formats cibles

| Format   | Usage      | Qualité | Support navigateurs                 |
| -------- | ---------- | ------- | ----------------------------------- |
| **WebP** | Principal  | 80%     | Chrome, Firefox, Safari 14+, Edge   |
| **AVIF** | Progressif | 75%     | Chrome 85+, Firefox 93+, Safari 16+ |
| **JPEG** | Fallback   | 85%     | Universel                           |

### Variantes par type d'image

#### Images Hero (cache_34916259.jpg)

```
hero_home.jpg (original 1228×816)
├── hero_home-1920w.webp  (optimisé pour desktop FHD)
├── hero_home-1920w.avif
├── hero_home-1280w.webp  (optimisé pour laptop)
├── hero_home-1280w.avif
├── hero_home-768w.webp   (optimisé pour tablette)
├── hero_home-768w.avif
├── hero_home-480w.webp   (optimisé pour mobile)
└── hero_home-480w.avif
```

#### Bannières (cache_44246994.jpg)

```
events_banner.jpg (original 880×297)
├── events_banner-1280w.webp
├── events_banner-768w.webp
└── events_banner-480w.webp
```

#### Cartes Produits (cache_44167092.jpg, cache_37187303.jpg)

```
product_placeholder.jpg (original 350×233)
├── product_placeholder-600w.webp
├── product_placeholder-400w.webp
└── product_placeholder-300w.webp
```

### Outil recommandé : sharp (Node.js)

```bash
npm install sharp
```

**Script d'optimisation :**

```bash
node scripts/optimize-images.js
```

---

## Mapping Final des Images

**Fichier généré :** `data/images/mapping.json`

### Correspondance usage → fichier

| Section site              | Image assignée               | Alternative           |
| ------------------------- | ---------------------------- | --------------------- |
| **Homepage Hero**         | cache_34916259.jpg           | Unsplash (temporaire) |
| **Événements Bannière**   | cache_44246994.jpg           | -                     |
| **Produits Placeholder**  | cache_44167092.jpg           | Shooting requis       |
| **Catégories Thumbnails** | cache_37187303.jpg           | -                     |
| **Logo Site**             | logo.png                     | -                     |
| **Favicon**               | logo.png (générer variantes) | -                     |

---

## Actions Immédiates Recommandées

### Phase 1 : Optimisation Existant (cette semaine)

- [ ] Générer variantes WebP/AVIF des 5 images sélectionnées
- [ ] Créer favicons depuis logo.png (16, 32, 180, 192, 512px)
- [ ] Intégrer images dans composants Next.js avec `<Image>` optimisé
- [ ] Configurer lazy-loading et responsive srcset

### Phase 2 : Contenu Temporaire (cette semaine)

- [ ] Sélectionner 3-5 images Unsplash pour sections génériques
- [ ] Télécharger en HD (min 1920px large)
- [ ] Créditer photographes dans footer (si requis par licence)

### Phase 3 : Shooting Professionnel (2-4 semaines)

- [ ] Contacter photographe produits local (La Rochelle)
- [ ] Planifier shooting produits (100-180 bouteilles)
- [ ] Planifier shooting portrait gérant/équipe
- [ ] Planifier shooting intérieur boutique
- [ ] Budget : 650-1900€ total

### Phase 4 : Événements (au fil de l'eau)

- [ ] Photographier lors prochain événement dégustation
- [ ] Obtenir consentements RGPD participants
- [ ] Retoucher et publier sur site + réseaux sociaux

---

## Conclusion et Recommandations

### Points clés

✅ **5 images utilisables** récupérées, dont 1 HD de bonne qualité
⚠️ **79% des images scrapées sont inutilisables** (thumbnails 18-33px)
🔴 **Manque critique de photos produits** (100-180 bouteilles nécessaires)
💡 **Solution court terme :** banque d'images libres pour sections génériques
📸 **Solution long terme :** shooting professionnel requis (budget 650-1900€)

### Priorités par impact business

1. **Images hero temporaires (Unsplash)** → Améliore immédiatement l'attractivité du site
2. **Shooting produits** → Essentiel pour catalogue et conversions
3. **Photo gérant/équipe** → Renforce confiance et proximité
4. **Photos intérieur cave** → Améliore expérience "À propos" et crédibilité
5. **Photos événements** → Complète section dégustations, preuve sociale

---

## Annexes

- **Mapping complet :** `data/images/mapping.json`
- **Log images rejetées :** `logs/images_selection_skipped.json`
- **Script optimisation :** `scripts/optimize-images.js` (à créer)

---

**Rapport généré le 13 octobre 2025**
**Projet :** Cave Marli Redesign
**Version :** 1.0
