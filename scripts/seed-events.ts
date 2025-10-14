/**
 * Script to seed test events in the database
 * Run with: npx tsx scripts/seed-events.ts
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting to seed events...");

  // Create events for the next few months
  const events = [
    {
      slug: "tour-whiskies-novembre-2027",
      title: "Tour du Monde des Whiskies",
      description:
        "Découvrez 5 whiskies d'exception venus des quatre coins du monde. Dégustation commentée avec Fabrice RABOTEAU.",
      type: "TASTING" as const,
      status: "PUBLISHED" as const,
      startDate: new Date("2027-11-05T20:00:00.000Z"),
      endDate: new Date("2027-11-05T22:00:00.000Z"),
      maxAttendees: 12,
      currentAttendees: 3,
      price: 49.5,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: true,
    },
    {
      slug: "tour-rhums-novembre-2027",
      title: "Tour du Monde des Rhums",
      description:
        "Voyage gustatif à travers les rhums agricoles et traditionnels. 5 rhums d'exception à découvrir.",
      type: "TASTING" as const,
      status: "PUBLISHED" as const,
      startDate: new Date("2027-11-19T20:00:00.000Z"),
      endDate: new Date("2027-11-19T22:00:00.000Z"),
      maxAttendees: 12,
      currentAttendees: 5,
      price: 49.5,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: true,
    },
    {
      slug: "tour-whiskies-decembre-2027",
      title: "Tour du Monde des Whiskies - Spécial Fêtes",
      description:
        "Édition spéciale pour les fêtes de fin d'année. Découvrez des whiskies premium et exceptionnels.",
      type: "TASTING" as const,
      status: "PUBLISHED" as const,
      startDate: new Date("2027-12-10T20:00:00.000Z"),
      endDate: new Date("2027-12-10T22:00:00.000Z"),
      maxAttendees: 15,
      currentAttendees: 8,
      price: 49.5,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: true,
    },
    {
      slug: "masterclass-champagne-decembre-2027",
      title: "Masterclass Champagne",
      description:
        "Apprenez à reconnaître et apprécier les différents styles de champagne. Dégustation de 6 champagnes d'exception.",
      type: "MASTERCLASS" as const,
      status: "PUBLISHED" as const,
      startDate: new Date("2027-12-17T18:00:00.000Z"),
      endDate: new Date("2027-12-17T20:30:00.000Z"),
      maxAttendees: 10,
      currentAttendees: 2,
      price: 65.0,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: true,
    },
    {
      slug: "tour-whiskies-octobre-2027",
      title: "Tour du Monde des Whiskies",
      description:
        "Découvrez 5 whiskies d'exception venus des quatre coins du monde. Dégustation commentée avec Fabrice RABOTEAU.",
      type: "TASTING" as const,
      status: "PUBLISHED" as const,
      startDate: new Date("2027-10-15T20:00:00.000Z"),
      endDate: new Date("2027-10-15T22:00:00.000Z"),
      maxAttendees: 12,
      currentAttendees: 0,
      price: 49.5,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: false,
    },
    {
      slug: "tour-rhums-octobre-2027",
      title: "Tour du Monde des Rhums",
      description:
        "Voyage gustatif à travers les rhums agricoles et traditionnels. 5 rhums d'exception à découvrir.",
      type: "TASTING" as const,
      status: "PUBLISHED" as const,
      startDate: new Date("2027-10-22T20:00:00.000Z"),
      endDate: new Date("2027-10-22T22:00:00.000Z"),
      maxAttendees: 12,
      currentAttendees: 1,
      price: 49.5,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: false,
    },
  ];

  for (const eventData of events) {
    try {
      // Check if event already exists
      const existing = await prisma.event.findUnique({
        where: { slug: eventData.slug },
      });

      if (existing) {
        console.log(`⏭️  Event "${eventData.title}" already exists, skipping...`);
        continue;
      }

      const event = await prisma.event.create({
        data: eventData,
      });

      console.log(
        `✅ Created event: ${event.title} (${event.startDate.toLocaleDateString("fr-FR")})`
      );
    } catch (error) {
      console.error(`❌ Error creating event "${eventData.title}":`, error);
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
