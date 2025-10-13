/**
 * API Routes for Events Management
 * GET /api/admin/events - List all events
 * POST /api/admin/events - Create a new event
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { EventType, EventStatus } from "@prisma/client";

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const status = searchParams.get("status");

    const events = await db.event.findMany({
      where: {
        ...(type && { type: type as EventType }),
        ...(status && { status: status as EventStatus }),
      },
      include: {
        bookings: true,
      },
      orderBy: {
        startDate: "desc",
      },
    });

    return NextResponse.json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des événements" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const body = await request.json();

    // Generate slug from title
    const slug = body.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    // Combine date and time for startDate
    const startDate = new Date(`${body.startDate}T${body.startTime || "00:00"}`);
    const endDate =
      body.endDate && body.endTime ? new Date(`${body.endDate}T${body.endTime}`) : null;

    const event = await db.event.create({
      data: {
        title: body.title,
        slug,
        description: body.description,
        type: body.type,
        status: body.status || "DRAFT",
        startDate,
        endDate,
        maxAttendees: body.maxAttendees ? parseInt(body.maxAttendees) : null,
        price: body.isFree ? null : body.price ? parseFloat(body.price) : null,
        isFree: body.isFree || false,
        location: body.location,
        featured: body.featured || false,
      },
    });

    return NextResponse.json(event, { status: 201 });
  } catch (error) {
    console.error("Error creating event:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création de l'événement" },
      { status: 500 }
    );
  }
}
