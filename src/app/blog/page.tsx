import { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { BookOpen, Calendar } from "lucide-react";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Blog & Actualités | Cave Marli",
  description:
    "Conseils, accords mets-vins, actualités et découvertes autour du vin, whisky et spiritueux.",
};

// Helper function to get category color
function getCategoryColor(category: string | null) {
  switch (category) {
    case "Conseils":
      return "bg-blue-100 text-blue-800";
    case "Accords mets-vins":
      return "bg-amber-100 text-amber-800";
    case "Actualités":
      return "bg-green-100 text-green-800";
    case "Découvertes":
      return "bg-purple-100 text-purple-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

// Helper function to calculate read time from content
function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min`;
}

export default async function BlogPage() {
  const posts = await db.post.findMany({
    where: {
      status: "PUBLISHED",
    },
    orderBy: {
      publishedAt: "desc",
    },
  });
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="bg-primary/10 text-primary mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
            <BookOpen className="h-4 w-4" />
            Blog & Actualités
          </div>
          <h1 className="mb-6 text-4xl font-bold text-neutral-900 md:text-5xl">
            Conseils, Découvertes & Actualités
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-neutral-600">
            Plongez dans l&apos;univers passionnant du vin, des spiritueux et de la gastronomie. Nos
            experts partagent leurs conseils, coups de coeur et actualités pour enrichir vos
            dégustations.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const categoryColor = getCategoryColor(post.category);
              const readTime = calculateReadTime(post.content);

              return (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                  <Card className="h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
                    <div className="relative h-48 overflow-hidden bg-neutral-200">
                      <div className="from-primary/20 to-primary/5 absolute inset-0 bg-gradient-to-br" />
                      <div className="absolute top-4 left-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${categoryColor}`}
                        >
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="mb-3 flex items-center gap-4 text-sm text-neutral-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <time dateTime={post.publishedAt?.toISOString()}>
                            {post.publishedAt
                              ? new Date(post.publishedAt).toLocaleDateString("fr-FR", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })
                              : ""}
                          </time>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          {readTime}
                        </div>
                      </div>
                      <h3 className="group-hover:text-primary mb-3 text-xl font-semibold text-neutral-900 transition-colors">
                        {post.title}
                      </h3>
                      <p className="mb-4 line-clamp-3 text-neutral-600">{post.excerpt}</p>
                      <div className="text-primary flex items-center font-medium transition-all group-hover:gap-2">
                        Lire la suite
                        <span className="inline-block transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
