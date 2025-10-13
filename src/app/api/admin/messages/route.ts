/**
 * API Routes for Messages Management
 * GET /api/admin/messages - List all messages
 * PUT /api/admin/messages - Mark messages as read/archived
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { searchParams } = new URL(request.url);
    const read = searchParams.get("read");
    const archived = searchParams.get("archived");
    const search = searchParams.get("search");

    const messages = await db.contactMessage.findMany({
      where: {
        ...(read !== null && { isRead: read === "true" }),
        ...(archived !== null && { isArchived: archived === "true" }),
        ...(search && {
          OR: [
            {
              firstName: {
                contains: search,
              },
            },
            {
              lastName: {
                contains: search,
              },
            },
            {
              email: {
                contains: search,
              },
            },
            {
              subject: {
                contains: search,
              },
            },
          ],
        }),
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des messages" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const body = await request.json();
    const { ids, read, archived } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ error: "IDs de messages requis" }, { status: 400 });
    }

    const updateData: Record<string, boolean> = {};
    if (read !== undefined) updateData.isRead = read;
    if (archived !== undefined) updateData.isArchived = archived;

    await db.contactMessage.updateMany({
      where: {
        id: {
          in: ids,
        },
      },
      data: updateData,
    });

    return NextResponse.json({ message: "Messages mis à jour avec succès" });
  } catch (error) {
    console.error("Error updating messages:", error);
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour des messages" },
      { status: 500 }
    );
  }
}
