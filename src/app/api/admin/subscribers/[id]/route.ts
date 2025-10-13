/**
 * API Routes for Individual Subscriber
 * GET /api/admin/subscribers/[id] - Get a subscriber
 * PUT /api/admin/subscribers/[id] - Update a subscriber (toggle status)
 * DELETE /api/admin/subscribers/[id] - Delete a subscriber
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { id } = await params;
    const subscriber = await db.subscriber.findUnique({
      where: { id },
    });

    if (!subscriber) {
      return NextResponse.json({ error: "Abonné non trouvé" }, { status: 404 });
    }

    return NextResponse.json(subscriber);
  } catch (error) {
    console.error("Error fetching subscriber:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération de l'abonné" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { id } = await params;
    const body = await request.json();

    const subscriber = await db.subscriber.update({
      where: { id },
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        isActive: body.isActive,
      },
    });

    return NextResponse.json(subscriber);
  } catch (error) {
    console.error("Error updating subscriber:", error);
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour de l'abonné" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { id } = await params;
    await db.subscriber.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Abonné supprimé avec succès" });
  } catch (error) {
    console.error("Error deleting subscriber:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression de l'abonné" },
      { status: 500 }
    );
  }
}
