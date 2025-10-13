/**
 * Helper functions for authentication with Clerk
 */

import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

/**
 * Vérifie que l'utilisateur est authentifié
 * Retourne une réponse 401 si non authentifié
 */
export async function requireAuth() {
  const { userId } = await auth();

  if (!userId) {
    return {
      error: NextResponse.json({ error: "Non authentifié" }, { status: 401 }),
      userId: null,
    };
  }

  return { error: null, userId };
}

/**
 * Wrapper pour les routes API admin protégées
 */
export function withAuth<T extends unknown[]>(
  handler: (userId: string, ...args: T) => Promise<NextResponse>
) {
  return async (...args: T) => {
    const { error, userId } = await requireAuth();

    if (error) {
      return error;
    }

    return handler(userId!, ...args);
  };
}
