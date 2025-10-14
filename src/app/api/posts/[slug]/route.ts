/**
 * API Route for Individual Blog Post
 * GET /api/posts/[slug] - Get a single post by slug
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const post = await db.post.findUnique({
      where: {
        slug,
        status: "PUBLISHED",
      },
    });

    if (!post) {
      return NextResponse.json({ error: "Article non trouvé" }, { status: 404 });
    }

    // Parse tags from JSON string
    const postWithParsedTags = {
      ...post,
      tags: post.tags ? JSON.parse(post.tags) : [],
    };

    return NextResponse.json(postWithParsedTags);
  } catch (error) {
    console.error("Error fetching post:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération de l'article" },
      { status: 500 }
    );
  }
}
