import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.admin.create({
    data: {
      clerkUserId: "user_340YO87ce7Gj7nEa3BOgpU2Opmh",
      email: "val3n71n.d2310@gmail.com",
      name: "Val3nTin",
      role: "SUPER_ADMIN",
    },
  });

  console.log("Admin créé avec succès:", admin);
}

main()
  .catch((e) => {
    console.error("Erreur:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
