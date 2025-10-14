/**
 * API Route for public events
 * GET /api/events - Get published events
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const whereClause: Record<string, unknown> = {
      status: "PUBLISHED",
    };

    // Filter by date range if provided
    if (from || to) {
      const dateFilter: Record<string, Date> = {};
      if (from) {
        dateFilter.gte = new Date(from);
      }
      if (to) {
        dateFilter.lte = new Date(to);
      }
      whereClause.startDate = dateFilter;
    }

    const events = await db.event.findMany({
      where: whereClause,
      orderBy: {
        startDate: "asc",
      },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        type: true,
        startDate: true,
        endDate: true,
        maxAttendees: true,
        currentAttendees: true,
        price: true,
        isFree: true,
        location: true,
        imageUrl: true,
      },
    });

    // Calculate spots left for each event
    const eventsWithSpots = events.map((event) => ({
      ...event,
      spotsLeft: event.maxAttendees ? event.maxAttendees - event.currentAttendees : null,
      isFull: event.maxAttendees ? event.currentAttendees >= event.maxAttendees : false,
    }));

    return NextResponse.json(eventsWithSpots);
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des événements" },
      { status: 500 }
    );
  }
}
