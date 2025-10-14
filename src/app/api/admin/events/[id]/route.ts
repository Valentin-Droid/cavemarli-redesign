/**
 * API Routes for Individual Event
 * GET /api/admin/events/[id] - Get an event
 * PUT /api/admin/events/[id] - Update an event
 * DELETE /api/admin/events/[id] - Delete an event
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { id } = await params;
    const event = await db.event.findUnique({
      where: { id },
    });

    if (!event) {
      return NextResponse.json({ error: "Événement non trouvé" }, { status: 404 });
    }

    return NextResponse.json(event);
  } catch (error) {
    console.error("Error fetching event:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération de l'événement" },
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

    // Generate slug from title if title is being updated
    const slug = body.title
      ? body.title
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
      : undefined;

    // Prepare update data
    const updateData: Record<string, unknown> = {};

    // Handle each field individually to avoid spreading undefined values
    if (body.title !== undefined) updateData.title = body.title;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.type !== undefined) updateData.type = body.type;
    if (body.status !== undefined) updateData.status = body.status;
    if (body.location !== undefined) updateData.location = body.location;
    if (body.imageUrl !== undefined) updateData.imageUrl = body.imageUrl;
    if (body.imageAlt !== undefined) updateData.imageAlt = body.imageAlt;
    if (body.featured !== undefined) updateData.featured = body.featured;
    if (body.isFree !== undefined) updateData.isFree = body.isFree;

    // Handle dates
    if (body.startDate && body.startTime) {
      updateData.startDate = new Date(`${body.startDate}T${body.startTime}:00.000Z`);
    }
    if (body.endDate && body.endTime) {
      updateData.endDate = new Date(`${body.endDate}T${body.endTime}:00.000Z`);
    }

    // Handle numeric fields
    if (body.maxAttendees) {
      updateData.maxAttendees = parseInt(body.maxAttendees);
    }
    if (body.price !== undefined) {
      updateData.price = body.price ? parseFloat(body.price) : null;
    }

    // Add slug if generated
    if (slug) {
      updateData.slug = slug;
    }

    const event = await db.event.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(event);
  } catch (error) {
    console.error("Error updating event:", error);
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour de l'événement" },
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
    await db.event.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Événement supprimé avec succès" });
  } catch (error) {
    console.error("Error deleting event:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression de l'événement" },
      { status: 500 }
    );
  }
}
