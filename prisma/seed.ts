import {
  PrismaClient,
  ProductCategory,
  WineType,
  WineRegion,
  EventType,
  EventStatus,
  PostStatus,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Début du seed de la base de données...");

  // Nettoyer la base
  await prisma.contactMessage.deleteMany();
  await prisma.subscriber.deleteMany();
  await prisma.post.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.event.deleteMany();
  await prisma.award.deleteMany();
  await prisma.product.deleteMany();

  console.log("✅ Base de données nettoyée");

  // Seed Products (Vins)
  const bordeauxRouge = await prisma.product.create({
    data: {
      slug: "chateau-de-pez-2016",
      name: "Château de Pez 2016",
      description:
        "Un Saint-Estèphe élégant et puissant, avec des notes de fruits noirs, d'épices et de cèdre. Un grand vin de garde.",
      category: ProductCategory.WINE,
      wineType: WineType.RED,
      region: WineRegion.BORDEAUX,
      vintage: 2016,
      alcoholContent: 13.5,
      volume: 0.75,
      price: 45.0,
      inStock: true,
      imageUrl: "/images/products/chateau-de-pez.jpg",
      imageAlt: "Bouteille de Château de Pez 2016",
      featured: true,
      metaTitle: "Château de Pez 2016 - Saint-Estèphe | Cave Marli",
      metaDescription:
        "Découvrez le Château de Pez 2016, un Saint-Estèphe d'exception avec des notes de fruits noirs et d'épices. Disponible à Cave Marli La Rochelle.",
      awards: {
        create: [
          { name: "Médaille d'Or Concours des Grands Vins de France", year: 2018, medal: "Or" },
        ],
      },
    },
  });

  const bourgogneBlanc = await prisma.product.create({
    data: {
      slug: "meursault-les-tillets-2019",
      name: "Meursault Les Tillets 2019",
      description:
        "Un Meursault racé et minéral, aux arômes de noisette, beurre et fleurs blanches. Parfait avec des fruits de mer.",
      category: ProductCategory.WINE,
      wineType: WineType.WHITE,
      region: WineRegion.BOURGOGNE,
      vintage: 2019,
      alcoholContent: 13.0,
      volume: 0.75,
      price: 68.0,
      inStock: true,
      imageUrl: "/images/products/meursault.jpg",
      imageAlt: "Bouteille de Meursault Les Tillets 2019",
      featured: true,
      metaTitle: "Meursault Les Tillets 2019 - Bourgogne | Cave Marli",
      metaDescription:
        "Meursault Les Tillets 2019, un grand vin blanc de Bourgogne élégant et minéral. Disponible chez votre caviste à La Rochelle.",
    },
  });

  const champagne = await prisma.product.create({
    data: {
      slug: "champagne-bollinger-special-cuvee",
      name: "Champagne Bollinger Spécial Cuvée",
      description:
        "Le champagne iconique de la maison Bollinger. Puissant, complexe, avec une belle longueur en bouche.",
      category: ProductCategory.CHAMPAGNE,
      wineType: WineType.SPARKLING,
      region: WineRegion.CHAMPAGNE,
      alcoholContent: 12.0,
      volume: 0.75,
      price: 52.0,
      inStock: true,
      imageUrl: "/images/products/bollinger.jpg",
      imageAlt: "Bouteille de Champagne Bollinger Spécial Cuvée",
      featured: true,
      metaTitle: "Champagne Bollinger Spécial Cuvée | Cave Marli",
      metaDescription:
        "Champagne Bollinger Spécial Cuvée, une cuvée emblématique pour vos moments d'exception. Cave Marli La Rochelle.",
    },
  });

  const whisky = await prisma.product.create({
    data: {
      slug: "lagavulin-16-ans",
      name: "Lagavulin 16 ans",
      description:
        "Un single malt d'Islay intensément tourbé, aux notes de fumée, iode et fruits secs. Un classique incontournable.",
      category: ProductCategory.WHISKY,
      region: WineRegion.INTERNATIONAL,
      alcoholContent: 43.0,
      volume: 0.7,
      price: 89.0,
      inStock: true,
      imageUrl: "/images/products/lagavulin.jpg",
      imageAlt: "Bouteille de Lagavulin 16 ans",
      featured: true,
      metaTitle: "Whisky Lagavulin 16 ans - Islay | Cave Marli",
      metaDescription:
        "Lagavulin 16 ans, single malt tourbé d'Islay. Dégustation et vente chez Cave Marli, votre spécialiste whisky à La Rochelle.",
    },
  });

  const rhum = await prisma.product.create({
    data: {
      slug: "diplomatico-reserva-exclusiva",
      name: "Diplomático Reserva Exclusiva",
      description:
        "Un rhum vénézuélien d'exception, doux et complexe, avec des notes de vanille, caramel et fruits secs.",
      category: ProductCategory.RUM,
      region: WineRegion.INTERNATIONAL,
      alcoholContent: 40.0,
      volume: 0.7,
      price: 45.0,
      inStock: true,
      imageUrl: "/images/products/diplomatico.jpg",
      imageAlt: "Bouteille de Diplomático Reserva Exclusiva",
      featured: false,
      metaTitle: "Rhum Diplomático Reserva Exclusiva | Cave Marli",
      metaDescription:
        "Diplomático Reserva Exclusiva, rhum vénézuélien premium. Disponible à Cave Marli La Rochelle.",
    },
  });

  console.log(`✅ ${await prisma.product.count()} produits créés`);

  // Seed Events
  const tastingWhisky = await prisma.event.create({
    data: {
      slug: "degustation-whisky-ecossais-printemps",
      title: "Dégustation Whisky Écossais - Voyage à travers les Highlands",
      description:
        "Partez à la découverte des whiskies des Highlands écossais lors de cette soirée dégustation animée par Fabrice. 6 whiskies d'exception à déguster, accompagnés de mets salés.\n\nAu programme :\n- Histoire et terroirs des Highlands\n- Dégustation commentée de 6 single malts\n- Accords mets & whiskies\n- Échanges et convivialité",
      type: EventType.TASTING,
      status: EventStatus.PUBLISHED,
      startDate: new Date("2025-03-15T19:00:00"),
      endDate: new Date("2025-03-15T22:00:00"),
      maxAttendees: 20,
      currentAttendees: 12,
      price: 35.0,
      isFree: false,
      imageUrl: "/images/events/whisky-tasting.jpg",
      imageAlt: "Dégustation de whisky écossais",
      featured: true,
      metaTitle: "Dégustation Whisky Écossais - Highlands | Cave Marli",
      metaDescription:
        "Soirée dégustation whisky écossais le 15 mars. 6 single malts des Highlands à découvrir. Réservez votre place à Cave Marli La Rochelle.",
      publishedAt: new Date("2025-01-15T10:00:00"),
    },
  });

  const tastingRhum = await prisma.event.create({
    data: {
      slug: "degustation-rhums-caraibes-avril",
      title: "Dégustation Rhums des Caraïbes",
      description:
        "Embarquement immédiat pour les îles ! Découvrez la diversité des rhums caribéens lors de cette soirée dégustation.\n\n5 rhums agricoles et traditionnels à déguster :\n- Martinique\n- Guadeloupe\n- Cuba\n- Jamaïque\n- République Dominicaine",
      type: EventType.TASTING,
      status: EventStatus.PUBLISHED,
      startDate: new Date("2025-04-12T19:30:00"),
      endDate: new Date("2025-04-12T22:00:00"),
      maxAttendees: 18,
      currentAttendees: 8,
      price: 30.0,
      isFree: false,
      imageUrl: "/images/events/rhum-tasting.jpg",
      imageAlt: "Dégustation de rhums des Caraïbes",
      featured: true,
      metaTitle: "Dégustation Rhums des Caraïbes | Cave Marli",
      metaDescription:
        "Soirée rhum le 12 avril. Découvrez 5 rhums d'exception des Caraïbes. Réservation Cave Marli La Rochelle.",
      publishedAt: new Date("2025-02-01T10:00:00"),
    },
  });

  await prisma.event.create({
    data: {
      slug: "soiree-privee-entreprise",
      title: "Soirée Privée Entreprise - Sur mesure",
      description:
        "Organisez votre événement d'entreprise à la Cave Marli. Dégustation privée, atelier œnologie, cocktail sur mesure.\n\nFormules disponibles :\n- Dégustation vins & spiritueux\n- Atelier cocktails\n- Afterwork décontracté\n- Team building œnologie\n\nCapacité : jusqu'à 30 personnes",
      type: EventType.PRIVATE_EVENT,
      status: EventStatus.PUBLISHED,
      startDate: new Date("2025-05-01T18:00:00"),
      maxAttendees: 30,
      currentAttendees: 0,
      imageUrl: "/images/events/private-event.jpg",
      imageAlt: "Soirée privée entreprise",
      featured: false,
      metaTitle: "Soirée Privée Entreprise - Dégustation | Cave Marli",
      metaDescription:
        "Organisez votre événement d'entreprise à Cave Marli La Rochelle. Dégustation privée, atelier cocktails, team building œnologie.",
      publishedAt: new Date("2025-01-10T10:00:00"),
    },
  });

  console.log(`✅ ${await prisma.event.count()} événements créés`);

  // Seed Bookings
  await prisma.booking.createMany({
    data: [
      {
        eventId: tastingWhisky.id,
        firstName: "Marie",
        lastName: "Dupont",
        email: "marie.dupont@example.com",
        phone: "0612345678",
        numberOfGuests: 2,
        status: "CONFIRMED",
        confirmedAt: new Date("2025-02-20T14:30:00"),
      },
      {
        eventId: tastingWhisky.id,
        firstName: "Jean",
        lastName: "Martin",
        email: "jean.martin@example.com",
        phone: "0698765432",
        numberOfGuests: 1,
        status: "PENDING",
      },
      {
        eventId: tastingRhum.id,
        firstName: "Sophie",
        lastName: "Bernard",
        email: "sophie.bernard@example.com",
        numberOfGuests: 2,
        status: "CONFIRMED",
        confirmedAt: new Date("2025-02-25T10:15:00"),
      },
    ],
  });

  console.log(`✅ ${await prisma.booking.count()} réservations créées`);

  // Seed Posts
  await prisma.post.create({
    data: {
      slug: "guide-accords-mets-vins-fruits-mer",
      title: "Guide des accords mets & vins : Les fruits de mer",
      excerpt:
        "Découvrez nos conseils pour sublimer vos plateaux de fruits de mer avec les vins parfaits.",
      content: `# Guide des accords mets & vins : Les fruits de mer

La Rochelle et les fruits de mer, c'est une histoire d'amour ! Mais quels vins choisir pour accompagner huîtres, langoustines et autres trésors de l'océan ?

## Les huîtres

### Vins blancs secs et minéraux

Les huîtres demandent des vins vifs et iodés :

- **Muscadet sur lie** : Le classique indémodable
- **Entre-Deux-Mers** : Fraîcheur bordelaise
- **Sancerre** : Minéralité et vivacité
- **Chablis** : Élégance bourguignonne

### Champagne

Pour les grandes occasions, rien de tel qu'un champagne brut ou extra-brut.

## Les langoustines et homards

Ces crustacés nobles appellent des vins plus riches :

- **Meursault** : Gras et onctueux
- **Pouilly-Fuissé** : Rondeur maîtrisée
- **Condrieu** (Viognier) : Arômes floraux et fruités
- **Grand Champagne millésimé** : Complexité et longueur

## Nos conseils de service

1. **Température** : Servir entre 8 et 10°C
2. **Aération** : Pas nécessaire pour les vins blancs jeunes
3. **Verres** : Privilégier des verres à vin blanc tulipe

Venez découvrir notre sélection spéciale "fruits de mer" à la cave !`,
      coverImage: "/images/blog/fruits-mer-vins.jpg",
      coverImageAlt: "Plateau de fruits de mer et vin blanc",
      category: "Conseils",
      tags: JSON.stringify(["accords", "vins blancs", "fruits de mer", "La Rochelle"]),
      status: PostStatus.PUBLISHED,
      author: "Fabrice RABOTEAU",
      metaTitle: "Accords mets & vins : Fruits de mer | Cave Marli",
      metaDescription:
        "Guide des meilleurs vins pour accompagner vos fruits de mer. Conseils d'expert par Cave Marli, votre caviste à La Rochelle.",
      publishedAt: new Date("2025-02-01T09:00:00"),
    },
  });

  await prisma.post.create({
    data: {
      slug: "whisky-tourbé-guide-debutant",
      title: "Le whisky tourbé : Guide du débutant",
      excerpt:
        "Plongez dans l'univers fascinant des whiskies tourbés d'Écosse. Histoire, distilleries, et conseils de dégustation.",
      content: `# Le whisky tourbé : Guide du débutant

Le whisky tourbé divise : on l'adore ou on le déteste. Mais qu'est-ce qui rend ces whiskies si particuliers ?

## Qu'est-ce que la tourbe ?

La tourbe est une matière organique issue de la décomposition de végétaux dans des zones humides. En Écosse, elle est utilisée depuis des siècles pour sécher l'orge maltée.

## Les îles emblématiques

### Islay

L'île reine des whiskies tourbés :

- **Lagavulin** : Puissance et élégance
- **Laphroaig** : Notes médicinales
- **Ardbeg** : Intensité maximale

### Skye

- **Talisker** : Poivre et tourbe maritime

## Comment déguster ?

1. **Commencez doucement** : Un Caol Ila 12 ans est parfait pour débuter
2. **Ajoutez quelques gouttes d'eau** : Cela révèle les arômes
3. **Prenez votre temps** : Le whisky tourbé évolue dans le verre

Venez découvrir notre sélection lors de nos dégustations mensuelles !`,
      coverImage: "/images/blog/whisky-tourbe.jpg",
      coverImageAlt: "Verre de whisky tourbé",
      category: "Spiritueux",
      tags: JSON.stringify(["whisky", "Écosse", "Islay", "dégustation"]),
      status: PostStatus.PUBLISHED,
      author: "Fabrice RABOTEAU",
      metaTitle: "Guide du whisky tourbé pour débutant | Cave Marli",
      metaDescription:
        "Découvrez le monde des whiskies tourbés : origines, distilleries, conseils de dégustation. Guide expert par Cave Marli La Rochelle.",
      publishedAt: new Date("2025-02-10T11:00:00"),
    },
  });

  console.log(`✅ ${await prisma.post.count()} articles créés`);

  // Seed Subscribers
  await prisma.subscriber.createMany({
    data: [
      {
        email: "pierre.durand@example.com",
        firstName: "Pierre",
        lastName: "Durand",
        preferences: JSON.stringify(["vins", "événements"]),
        isActive: true,
        confirmedAt: new Date("2025-01-15T10:30:00"),
      },
      {
        email: "anne.petit@example.com",
        firstName: "Anne",
        lastName: "Petit",
        preferences: JSON.stringify(["spiritueux", "événements"]),
        isActive: true,
        confirmedAt: new Date("2025-01-20T14:45:00"),
      },
      {
        email: "laurent.robert@example.com",
        firstName: "Laurent",
        lastName: "Robert",
        preferences: JSON.stringify(["vins"]),
        isActive: true,
        confirmedAt: new Date("2025-02-01T09:15:00"),
      },
    ],
  });

  console.log(`✅ ${await prisma.subscriber.count()} abonnés newsletter créés`);

  // Seed Contact Messages
  await prisma.contactMessage.createMany({
    data: [
      {
        firstName: "Claire",
        lastName: "Moreau",
        email: "claire.moreau@example.com",
        phone: "0645678901",
        subject: "Commande spéciale pour événement",
        message:
          "Bonjour, j'organise un mariage en juin et je souhaiterais commander environ 50 bouteilles de champagne. Pouvez-vous me contacter pour discuter des options ?",
        isRead: false,
      },
      {
        firstName: "Thomas",
        lastName: "Leroy",
        email: "thomas.leroy@example.com",
        subject: "Question sur dégustation whisky",
        message:
          "Bonjour, je souhaiterais offrir une dégustation de whisky pour l'anniversaire de mon père. Proposez-vous des bons cadeaux ?",
        isRead: true,
        repliedAt: new Date("2025-02-18T15:30:00"),
      },
    ],
  });

  console.log(`✅ ${await prisma.contactMessage.count()} messages de contact créés`);

  console.log("\n🎉 Seed terminé avec succès !");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Erreur lors du seed :", e);
    await prisma.$disconnect();
    process.exit(1);
  });
