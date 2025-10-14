/**
 * Stripe Webhook Handler
 * POST /api/webhooks/stripe - Handle Stripe events
 */

import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import { resend } from "@/lib/resend";
import { BookingConfirmationEmail } from "@/lib/emails/booking-confirmation";

export async function POST(request: NextRequest) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Webhook signature verification failed" }, { status: 400 });
  }

  // Handle the event
  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;

        // Get booking ID from metadata
        const bookingId = session.metadata?.bookingId;
        const eventId = session.metadata?.eventId;
        const numberOfGuests = parseInt(session.metadata?.numberOfGuests || "1");

        if (!bookingId || !eventId) {
          console.error("Missing metadata in session:", session.id);
          return NextResponse.json({ error: "Missing metadata" }, { status: 400 });
        }

        // Update booking status
        const booking = await db.booking.update({
          where: { id: bookingId },
          data: {
            status: "CONFIRMED",
            paymentStatus: "paid",
            stripePaymentIntentId: session.payment_intent as string,
            confirmedAt: new Date(),
          },
          include: {
            event: true,
          },
        });

        // Update event attendees count
        await db.event.update({
          where: { id: eventId },
          data: {
            currentAttendees: {
              increment: numberOfGuests,
            },
          },
        });

        // Send confirmation email
        if (resend) {
          try {
            const eventDate = new Date(booking.event.startDate).toLocaleDateString("fr-FR", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            });

            const eventStartTime = new Date(booking.event.startDate).toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
            });

            const eventEndTime = booking.event.endDate
              ? new Date(booking.event.endDate).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : null;

            const eventTime = eventEndTime ? `${eventStartTime} - ${eventEndTime}` : eventStartTime;

            const emailHtml = BookingConfirmationEmail({
              firstName: booking.firstName,
              lastName: booking.lastName,
              eventTitle: booking.event.title,
              eventDate,
              eventTime,
              numberOfGuests: booking.numberOfGuests,
              location: booking.event.location,
              bookingId: booking.id,
              amountPaid: booking.amountPaid || 0,
            });

            await resend.emails.send({
              from: "Cave Marli <noreply@cavemarli.com>",
              to: booking.email,
              subject: `Confirmation de réservation - ${booking.event.title}`,
              html: emailHtml,
            });

            console.log("Confirmation email sent to:", booking.email);
          } catch (emailError) {
            console.error("Failed to send confirmation email:", emailError);
            // Don't fail the webhook if email fails
          }
        } else {
          console.warn("Resend not configured - confirmation email not sent");
        }

        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object;
        const bookingId = session.metadata?.bookingId;

        if (bookingId) {
          // Cancel the booking
          await db.booking.update({
            where: { id: bookingId },
            data: {
              status: "CANCELLED",
              paymentStatus: "failed",
              cancelledAt: new Date(),
            },
          });
        }

        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object;

        // Find booking by payment intent
        const booking = await db.booking.findFirst({
          where: {
            stripePaymentIntentId: paymentIntent.id,
          },
        });

        if (booking) {
          await db.booking.update({
            where: { id: booking.id },
            data: {
              status: "CANCELLED",
              paymentStatus: "failed",
              cancelledAt: new Date(),
            },
          });
        }

        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error handling webhook:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
