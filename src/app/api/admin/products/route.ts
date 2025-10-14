/**
 * API Routes for Products Management
 * GET /api/admin/products - List all products
 * POST /api/admin/products - Create a new product
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ProductCategory } from "@prisma/client";

export async function GET(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const products = await db.product.findMany({
      where: {
        ...(category && { category: category as ProductCategory }),
        ...(search && {
          name: {
            contains: search,
          },
        }),
      },
      include: {
        awards: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des produits" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const body = await request.json();

    // Generate slug from name
    const slug = body.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const product = await db.product.create({
      data: {
        ...body,
        slug,
        // Convert empty strings to null for optional enum fields
        wineType: body.wineType && body.wineType !== "" ? body.wineType : null,
        region: body.region && body.region !== "" ? body.region : null,
        // Parse numbers properly
        vintage: body.vintage ? parseInt(body.vintage) : null,
        alcoholContent: body.alcoholContent ? parseFloat(body.alcoholContent) : null,
        volume: body.volume ? parseFloat(body.volume) : null,
        price: body.price ? parseFloat(body.price) : null,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: "Erreur lors de la création du produit" }, { status: 500 });
  }
}
