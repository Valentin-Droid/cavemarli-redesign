/**
 * API Routes for Subscribers Management
 * GET /api/admin/subscribers - List all subscribers
 * POST /api/admin/subscribers - Create a new subscriber
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { searchParams } = new URL(request.url);
    const active = searchParams.get("active");
    const search = searchParams.get("search");

    const subscribers = await db.subscriber.findMany({
      where: {
        ...(active !== null && { isActive: active === "true" }),
        ...(search && {
          OR: [
            {
              email: {
                contains: search,
              },
            },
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
          ],
        }),
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(subscribers);
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des abonnés" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const body = await request.json();

    if (!body.email) {
      return NextResponse.json({ error: "Email requis" }, { status: 400 });
    }

    // Check if subscriber already exists
    const existingSubscriber = await db.subscriber.findUnique({
      where: { email: body.email },
    });

    if (existingSubscriber) {
      return NextResponse.json({ error: "Cet email est déjà abonné" }, { status: 409 });
    }

    const subscriber = await db.subscriber.create({
      data: {
        email: body.email,
        firstName: body.firstName,
        lastName: body.lastName,
        isActive: true,
      },
    });

    return NextResponse.json(subscriber, { status: 201 });
  } catch (error) {
    console.error("Error creating subscriber:", error);
    return NextResponse.json({ error: "Erreur lors de la création de l'abonné" }, { status: 500 });
  }
}
