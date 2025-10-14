/**
 * Script to seed blog posts in the database
 * Run with: npx tsx scripts/seed-blog.ts
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting to seed blog posts...");

  const posts = [
    {
      slug: "comment-choisir-un-vin-pour-les-fetes",
      title: "Comment choisir un vin pour les fêtes",
      excerpt:
        "Découvrez nos conseils pour sélectionner les meilleurs vins qui sublimeront vos repas festifs et raviront vos invités.",
      content: `Les fêtes de fin d'année approchent et avec elles, les repas conviviaux en famille ou entre amis. Le choix du vin est crucial pour sublimer vos plats et créer une atmosphère festive. Voici nos conseils d'expert pour faire les bons choix.

## Les vins pour l'apéritif

Pour bien commencer votre repas festif, optez pour un champagne brut ou extra-brut. Les bulles fines ouvrent l'appétit et mettent tout de suite l'ambiance. Si vous préférez quelque chose de différent, un crémant de Bourgogne ou d'Alsace fera également parfaitement l'affaire.

## Les entrées

Pour accompagner vos fruits de mer ou foie gras, privilégiez un blanc sec et minéral comme un Chablis ou un Sancerre. Ces vins ont la finesse nécessaire pour ne pas masquer les saveurs délicates de vos entrées.

## Le plat principal

Pour la viande rouge traditionnelle, un bon Bordeaux ou un Côtes du Rhône millésimé sera idéal. Si vous servez de la volaille, optez plutôt pour un Bourgogne rouge léger ou un blanc charpenté.

## Les desserts

Le champagne demi-sec accompagnera merveilleusement vos desserts, tout comme un Sauternes pour les desserts au chocolat.

N'hésitez pas à venir nous voir à la Cave Marli pour des conseils personnalisés. Notre sélection de fêtes vous attend !`,
      category: "Conseils",
      tags: JSON.stringify(["vins", "conseils", "fêtes"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-wine.jpg",
      publishedAt: new Date("2025-10-05"),
    },
    {
      slug: "accords-whisky-et-chocolat",
      title: "Accords whisky et chocolat",
      excerpt:
        "Une alliance surprenante qui révèle des saveurs insoupçonnées. Nos recommandations pour des mariages parfaits.",
      content: `L'accord whisky et chocolat est une expérience gustative extraordinaire qui mérite d'être explorée. Ces deux produits nobles partagent une complexité aromatique qui, lorsqu'elle est bien maîtrisée, crée une harmonie parfaite.

## Les principes de base

L'accord entre whisky et chocolat repose sur l'équilibre entre l'intensité du cacao et la puissance du whisky. Plus le chocolat est noir et amer, plus il pourra supporter un whisky tourbé et puissant.

## Chocolat noir et whisky tourbé

Un chocolat à 70% ou plus s'accordera magnifiquement avec un Islay tourbé. Les notes fumées du whisky se marient parfaitement avec l'amertume du cacao.

## Chocolat au lait et whisky doux

Pour les chocolats plus doux, privilégiez les whiskies de type Speyside, plus fruités et moins tourbés. L'onctuosité du chocolat au lait trouvera son équilibre dans la douceur du whisky.

## Nos recommandations

Venez découvrir notre sélection de whiskies premium et nos tablettes de chocolat artisanal à la Cave Marli. Nous organisons régulièrement des dégustations pour explorer ces accords fascinants.`,
      category: "Accords mets-vins",
      tags: JSON.stringify(["whisky", "chocolat", "accords"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-whisky.jpg",
      publishedAt: new Date("2025-10-01"),
    },
    {
      slug: "les-nouveaux-millesimes-2024",
      title: "Les nouveaux millésimes 2024",
      excerpt:
        "Découvrez les millésimes exceptionnels de 2024 qui rejoignent notre cave. Qualité et caractère au rendez-vous.",
      content: `L'année 2024 a été exceptionnelle pour la viticulture française. Les conditions météorologiques idéales ont permis d'obtenir des raisins d'une qualité remarquable, promettant des vins de garde exceptionnels.

## Bordeaux 2024

Le millésime 2024 à Bordeaux s'annonce comme l'un des meilleurs de la décennie. L'équilibre parfait entre soleil et pluies modérées a permis une maturation optimale des raisins.

## Bourgogne 2024

En Bourgogne, les Pinot Noir ont atteint une concentration aromatique rarement vue. Les blancs sont d'une fraîcheur et d'une minéralité exceptionnelles.

## Vallée du Rhône 2024

Les Côtes du Rhône affichent une puissance maîtrisée avec des tanins soyeux. Un millésime à suivre de près pour les amateurs de vins structurés.

Nous avons déjà sélectionné nos premières cuvées 2024. Venez les découvrir à la Cave Marli !`,
      category: "Actualités",
      tags: JSON.stringify(["actualités", "millésimes", "vins"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-cellar.jpg",
      publishedAt: new Date("2025-09-28"),
    },
    {
      slug: "guide-des-champagnes-pour-amateurs",
      title: "Guide des champagnes pour amateurs",
      excerpt:
        "Du brut au millésimé, apprenez à reconnaître et apprécier les différents styles de champagne selon vos goûts.",
      content: `Le champagne est un univers fascinant qui mérite d'être exploré avec attention. Ce guide vous aidera à comprendre les différents styles et à choisir le champagne qui correspond à vos goûts.

## Les différents dosages

- **Brut Nature** : Moins de 3g de sucre par litre, pour les puristes
- **Extra Brut** : Moins de 6g, très sec
- **Brut** : Moins de 12g, le plus courant
- **Extra Sec** : 12 à 17g
- **Sec** : 17 à 32g
- **Demi-sec** : 32 à 50g, idéal pour les desserts

## Blanc de Blancs vs Blanc de Noirs

Le Blanc de Blancs, élaboré uniquement avec du Chardonnay, offre finesse et élégance. Le Blanc de Noirs, fait de Pinot Noir et/ou Pinot Meunier, apporte plus de structure et de puissance.

## Les champagnes millésimés

Un champagne millésimé provient d'une seule année de récolte, généralement exceptionnelle. Il a un potentiel de garde important et développe des arômes complexes avec le temps.

Venez découvrir notre sélection de champagnes à la Cave Marli, des grandes maisons aux vignerons indépendants.`,
      category: "Découvertes",
      tags: JSON.stringify(["champagne", "découvertes", "guide"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-champagne.jpg",
      publishedAt: new Date("2025-09-22"),
    },
    {
      slug: "decouverte-des-rhums-agricoles",
      title: "Découverte des rhums agricoles",
      excerpt:
        "Plongez dans l'univers fascinant des rhums agricoles antillais. Histoire, fabrication et dégustation.",
      content: `Le rhum agricole est un spiritueux d'exception qui mérite toute notre attention. Contrairement au rhum traditionnel, il est élaboré à partir de pur jus de canne à sucre fraîchement pressé.

## Origine et histoire

Le rhum agricole est une spécialité des Antilles françaises, particulièrement de la Martinique qui bénéficie d'une AOC depuis 1996. Cette appellation garantit une qualité et un savoir-faire uniques.

## Le processus de fabrication

La canne à sucre est coupée et pressée dans les 24 heures pour préserver tous ses arômes. Le jus obtenu, appelé vesou, fermente puis est distillé dans des colonnes créoles traditionnelles.

## Les différents types

- **Rhum blanc** : Non vieilli, idéal pour les ti-punch
- **Rhum ambré** : Vieilli 18 mois minimum
- **Rhum vieux** : Vieilli au moins 3 ans en fûts de chêne

## Dégustation

Le rhum agricole se déguste pur, à température ambiante, pour apprécier toute sa complexité aromatique. Les notes de canne fraîche, d'épices et de fruits exotiques s'expriment pleinement.

Découvrez notre sélection de rhums agricoles d'exception à la Cave Marli !`,
      category: "Découvertes",
      tags: JSON.stringify(["rhum", "spiritueux", "découvertes"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-rum.jpg",
      publishedAt: new Date("2025-09-18"),
    },
    {
      slug: "vins-bio-et-biodynamiques",
      title: "Vins bio et biodynamiques",
      excerpt:
        "Comprendre les différences entre vins conventionnels, biologiques et biodynamiques. Notre sélection coup de coeur.",
      content: `Les vins biologiques et biodynamiques gagnent en popularité, mais quelle est vraiment la différence entre ces appellations ? Décryptons ensemble ces modes de viticulture respectueux de l'environnement.

## Viticulture biologique

Le vin bio est produit sans pesticides ni engrais chimiques de synthèse. Les vignerons utilisent des préparations naturelles pour protéger leurs vignes. La certification AB garantit le respect d'un cahier des charges strict.

## Viticulture biodynamique

La biodynamie va plus loin en considérant la vigne comme un organisme vivant en interaction avec son environnement. Elle suit le calendrier lunaire et utilise des préparations spécifiques (bouse de corne, silice de corne).

## Les certifications

- **AB (Agriculture Biologique)** : Label européen
- **Nature & Progrès** : Cahier des charges plus strict
- **Demeter** : Label de la biodynamie
- **Biodyvin** : Autre label biodynamique

## Le goût

Les vins bio et biodynamiques expriment souvent plus franchement leur terroir. Ils sont généralement plus digestes et présentent une grande pureté aromatique.

Venez découvrir notre sélection de vins bio et biodynamiques à la Cave Marli !`,
      category: "Conseils",
      tags: JSON.stringify(["vins", "bio", "biodynamie", "conseils"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-bio.jpg",
      publishedAt: new Date("2025-09-12"),
    },
    {
      slug: "les-vins-de-bourgogne-a-redecouvrir",
      title: "Les vins de Bourgogne à (re)découvrir",
      excerpt:
        "Terroirs d'exception et domaines confidentiels : notre sélection de pépites bourguignonnes pour tous les budgets.",
      content: `La Bourgogne est sans doute la région viticole la plus prestigieuse de France, mais aussi l'une des plus complexes à appréhender. Laissez-nous vous guider à travers ses trésors.

## La hiérarchie des appellations

La Bourgogne possède un système d'appellations unique :
- **Appellations régionales** : Bourgogne, Bourgogne Aligoté
- **Appellations villages** : Gevrey-Chambertin, Meursault
- **Premiers Crus** : Parcelles spécifiques de qualité supérieure
- **Grands Crus** : Les plus prestigieuses, seulement 2% de la production

## Les cépages

Deux cépages dominent : le Pinot Noir pour les rouges et le Chardonnay pour les blancs. Leur expression varie considérablement selon le terroir.

## Nos recommandations accessibles

Inutile de se ruiner pour apprécier un bon Bourgogne ! Nous avons sélectionné des domaines confidentiels proposant d'excellents rapports qualité-prix :
- Villages abordables : Rully, Givry, Mercurey
- Appellations régionales de vignerons talentueux
- Premiers crus de petites appellations

Venez découvrir notre sélection bourguignonne à la Cave Marli, nous vous conseillerons avec plaisir !`,
      category: "Découvertes",
      tags: JSON.stringify(["bourgogne", "vins", "découvertes"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-burgundy.jpg",
      publishedAt: new Date("2025-09-05"),
    },
    {
      slug: "accords-fromages-et-vins-regionaux",
      title: "Accords fromages et vins régionaux",
      excerpt:
        "Les mariages terroir qui fonctionnent toujours. Nos suggestions pour sublimer votre plateau de fromages.",
      content: `L'accord fromages et vins est un art délicat qui suit une règle simple mais efficace : ce qui pousse ensemble va ensemble. Découvrons les mariages régionaux qui fonctionnent à tous les coups.

## Fromages de chèvre et vins de Loire

Un Sancerre ou un Pouilly-Fumé avec un Crottin de Chavignol crée un accord parfait. La minéralité du Sauvignon Blanc équilibre le côté caprin du fromage.

## Comté et vins du Jura

Le Comté, fromage emblématique du Jura, s'accorde merveilleusement avec un Vin Jaune. Les notes de noix se répondent harmonieusement.

## Camembert et cidre normand

Même si ce n'est pas du vin, l'accord cidre-camembert est incontournable. Pour rester sur du vin, un Saumur-Champigny léger fera l'affaire.

## Roquefort et Sauternes

L'accord classique par excellence ! Le moelleux du Sauternes apaise le piquant du Roquefort dans un équilibre parfait entre douceur et force.

## Munster et Gewurztraminer

Ce fromage alsacien fort trouve son équilibre dans un Gewurztraminer vendanges tardives. L'aromatique du vin tient tête au caractère affirmé du fromage.

Venez composer votre plateau de fromages idéal à la Cave Marli, nous vous conseillerons les vins parfaits pour l'accompagner !`,
      category: "Accords mets-vins",
      tags: JSON.stringify(["fromages", "vins", "accords"]),
      status: "PUBLISHED" as const,
      coverImage: "/placeholder-cheese.jpg",
      publishedAt: new Date("2025-08-30"),
    },
  ];

  for (const postData of posts) {
    try {
      // Check if post already exists
      const existing = await prisma.post.findUnique({
        where: { slug: postData.slug },
      });

      if (existing) {
        console.log(`⏭️  Post "${postData.title}" already exists, skipping...`);
        continue;
      }

      const post = await prisma.post.create({
        data: postData,
      });

      console.log(`✅ Created post: ${post.title}`);
    } catch (error) {
      console.error(`❌ Error creating post "${postData.title}":`, error);
    }
  }

  console.log("\n🎉 Seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
