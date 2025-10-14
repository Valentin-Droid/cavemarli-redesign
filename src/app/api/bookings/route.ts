/**
 * API Route for Public Bookings
 * POST /api/bookings - Create a new booking (public endpoint, no auth required)
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation
    if (!body.eventId || !body.email) {
      return NextResponse.json(
        { error: "Event ID et email sont requis" },
        { status: 400 }
      );
    }

    // Check if event exists and is published
    const event = await db.event.findUnique({
      where: { id: body.eventId },
    });

    if (!event) {
      return NextResponse.json({ error: "Événement non trouvé" }, { status: 404 });
    }

    if (event.status !== "PUBLISHED") {
      return NextResponse.json(
        { error: "Cet événement n'est pas disponible pour les réservations" },
        { status: 400 }
      );
    }

    // Check if event is full
    if (event.maxAttendees && event.currentAttendees >= event.maxAttendees) {
      return NextResponse.json(
        { error: "Cet événement est complet" },
        { status: 400 }
      );
    }

    // Check for duplicate booking (same email for same event)
    const existingBooking = await db.booking.findFirst({
      where: {
        eventId: body.eventId,
        email: body.email,
        status: {
          not: "CANCELLED",
        },
      },
    });

    if (existingBooking) {
      return NextResponse.json(
        { error: "Vous avez déjà une réservation pour cet événement" },
        { status: 409 }
      );
    }

    // Create booking
    const booking = await db.booking.create({
      data: {
        eventId: body.eventId,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone || null,
        numberOfGuests: parseInt(body.numberOfGuests) || 1,
        notes: body.notes || null,
        status: "PENDING", // Admin will confirm manually
      },
    });

    // Update event currentAttendees count
    await db.event.update({
      where: { id: body.eventId },
      data: {
        currentAttendees: {
          increment: parseInt(body.numberOfGuests) || 1,
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        booking,
        message: "Réservation enregistrée avec succès. Vous recevrez une confirmation par email.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création de la réservation" },
      { status: 500 }
    );
  }
}
