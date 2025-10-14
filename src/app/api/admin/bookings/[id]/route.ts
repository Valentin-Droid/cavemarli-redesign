import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status || !["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"].includes(status)) {
      return NextResponse.json({ error: "Statut invalide" }, { status: 400 });
    }

    const booking = await db.booking.update({
      where: { id },
      data: {
        status,
        confirmedAt: status === "CONFIRMED" ? new Date() : null,
        cancelledAt: status === "CANCELLED" ? new Date() : null,
      },
      include: {
        event: true,
      },
    });

    // Update event currentAttendees count
    const confirmedBookings = await db.booking.findMany({
      where: {
        eventId: booking.eventId,
        status: "CONFIRMED",
      },
    });

    const totalGuests = confirmedBookings.reduce((sum, b) => sum + b.numberOfGuests, 0);

    await db.event.update({
      where: { id: booking.eventId },
      data: { currentAttendees: totalGuests },
    });

    return NextResponse.json(booking);
  } catch (error) {
    console.error("Error updating booking:", error);
    return NextResponse.json({ error: "Erreur lors de la mise à jour" }, { status: 500 });
  }
}
