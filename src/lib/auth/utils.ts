/**
 * Utilitaires d'authentification
 */

// import { hash } from "bcryptjs";

/**
 * Hash un mot de passe avec bcrypt
 * @param password Mot de passe en clair
 * @returns Hash bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  // Décommenter après installation de bcryptjs
  // return hash(password, 12);
  return password; // Temporaire
}

/**
 * Vérifie si l'utilisateur est admin
 */
export function isAdmin(role?: string): boolean {
  return role === "ADMIN";
}

/**
 * Vérifie si l'utilisateur peut gérer du contenu
 */
export function canManage(role?: string): boolean {
  return role === "ADMIN" || role === "MANAGER";
}
