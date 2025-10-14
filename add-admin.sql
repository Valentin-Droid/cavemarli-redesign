-- Ajouter l'utilisateur admin dans la base de données
INSERT INTO "Admin" ("id", "clerkUserId", "email", "name", "role", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'user_340YO87ce7Gj7nEa3BOgpU2Opmh',
  'val3n71n.d2310@gmail.com',
  'Val3nTin',
  'SUPER_ADMIN',
  NOW(),
  NOW()
);
