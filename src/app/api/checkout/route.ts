/**
 * API Route for creating Stripe Checkout Sessions
 * POST /api/checkout - Create a checkout session for event booking
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { resend } from "@/lib/resend";
import { BookingConfirmationEmail } from "@/lib/emails/booking-confirmation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventId, firstName, lastName, email, phone, numberOfGuests, notes } = body;

    // Validation des champs requis
    if (!eventId || !firstName || !lastName || !email || !numberOfGuests) {
      return NextResponse.json(
        { error: "Tous les champs requis doivent être remplis" },
        { status: 400 }
      );
    }

    // Validation du format des champs
    if (firstName.trim().length < 2) {
      return NextResponse.json(
        { error: "Le prénom doit contenir au moins 2 caractères" },
        { status: 400 }
      );
    }

    if (lastName.trim().length < 2) {
      return NextResponse.json(
        { error: "Le nom doit contenir au moins 2 caractères" },
        { status: 400 }
      );
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "L'adresse email n'est pas valide" }, { status: 400 });
    }

    // Validation du téléphone (optionnel, mais doit être valide si fourni)
    if (phone) {
      const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
      if (!phoneRegex.test(phone)) {
        return NextResponse.json(
          { error: "Le numéro de téléphone n'est pas valide" },
          { status: 400 }
        );
      }
    }

    // Validation du nombre de places
    const requestedGuests = parseInt(numberOfGuests);
    if (isNaN(requestedGuests) || requestedGuests < 1 || requestedGuests > 20) {
      return NextResponse.json(
        { error: "Le nombre de places doit être entre 1 et 20" },
        { status: 400 }
      );
    }

    // Check if event exists and is published
    const event = await db.event.findUnique({
      where: { id: eventId },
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
    if (event.maxAttendees && event.currentAttendees + requestedGuests > event.maxAttendees) {
      return NextResponse.json(
        { error: "Pas assez de places disponibles pour ce nombre de personnes" },
        { status: 400 }
      );
    }

    // Check for duplicate booking (same email for same event)
    const existingBooking = await db.booking.findFirst({
      where: {
        eventId: eventId,
        email: email,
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

    // Calculate total amount
    const unitPrice = event.price || 0;
    const totalAmount = unitPrice * requestedGuests;

    if (event.isFree || totalAmount === 0) {
      // For free events, create booking directly without payment
      const booking = await db.booking.create({
        data: {
          eventId,
          firstName,
          lastName,
          email,
          phone: phone || null,
          numberOfGuests: requestedGuests,
          notes: notes || null,
          status: "CONFIRMED",
          paymentStatus: "paid",
          amountPaid: 0,
          confirmedAt: new Date(),
        },
      });

      await db.event.update({
        where: { id: eventId },
        data: {
          currentAttendees: {
            increment: requestedGuests,
          },
        },
      });

      // Send confirmation email for free events
      if (resend) {
        try {
          const eventDate = new Date(event.startDate).toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          });

          const eventStartTime = new Date(event.startDate).toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
          });

          const eventEndTime = event.endDate
            ? new Date(event.endDate).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })
            : null;

          const eventTime = eventEndTime ? `${eventStartTime} - ${eventEndTime}` : eventStartTime;

          const emailHtml = BookingConfirmationEmail({
            firstName: booking.firstName,
            lastName: booking.lastName,
            eventTitle: event.title,
            eventDate,
            eventTime,
            numberOfGuests: booking.numberOfGuests,
            location: event.location,
            bookingId: booking.id,
            amountPaid: 0,
          });

          await resend.emails.send({
            from: "Cave Marli <noreply@cavemarli.com>",
            to: booking.email,
            subject: `Confirmation de réservation - ${event.title}`,
            html: emailHtml,
          });

          console.log("Confirmation email sent to:", booking.email);
        } catch (emailError) {
          console.error("Failed to send confirmation email:", emailError);
          // Don't fail the booking if email fails
        }
      } else {
        console.warn("Resend not configured - confirmation email not sent");
      }

      return NextResponse.json({
        success: true,
        booking,
        isFree: true,
      });
    }

    // Check if Stripe is configured for paid events
    if (!stripe) {
      return NextResponse.json(
        { error: "Le système de paiement n'est pas configuré" },
        { status: 500 }
      );
    }

    // Create booking in database with pending status
    const booking = await db.booking.create({
      data: {
        eventId,
        firstName,
        lastName,
        email,
        phone: phone || null,
        numberOfGuests: requestedGuests,
        notes: notes || null,
        status: "PENDING",
        paymentStatus: "pending",
        amountPaid: totalAmount,
      },
    });

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            unit_amount: Math.round(unitPrice * 100), // Convert to cents
            product_data: {
              name: event.title,
              description: `${requestedGuests} place${requestedGuests > 1 ? "s" : ""} - ${new Date(
                event.startDate
              ).toLocaleDateString("fr-FR", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}`,
            },
          },
          quantity: requestedGuests,
        },
      ],
      customer_email: email,
      metadata: {
        bookingId: booking.id,
        eventId: event.id,
        numberOfGuests: requestedGuests.toString(),
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/degustations/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/degustations/${event.slug}/reserver?cancelled=true`,
    });

    // Update booking with Stripe session ID
    await db.booking.update({
      where: { id: booking.id },
      data: {
        stripeSessionId: session.id,
      },
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      sessionUrl: session.url,
    });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création de la session de paiement" },
      { status: 500 }
    );
  }
}
