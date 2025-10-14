import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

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

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.post.findUnique({
    where: { slug, status: "PUBLISHED" },
  });

  if (!post) {
    return {
      title: "Article non trouvé | Cave Marli",
    };
  }

  return {
    title: `${post.title} | Blog Cave Marli`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await db.post.findUnique({
    where: { slug, status: "PUBLISHED" },
  });

  if (!post) {
    notFound();
  }

  const categoryColor = getCategoryColor(post.category);
  const readTime = calculateReadTime(post.content);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <Button asChild variant="ghost" size="sm" className="mb-6">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour au blog
            </Link>
          </Button>

          <div className="mb-6">
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${categoryColor}`}>
              {post.category}
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-bold text-neutral-900 md:text-5xl">{post.title}</h1>

          <div className="flex items-center gap-6 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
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
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              {readTime}
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="prose prose-lg prose-neutral max-w-none prose-headings:text-neutral-900 prose-h1:text-3xl prose-h1:font-bold prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-6 prose-p:text-neutral-700 prose-p:leading-relaxed prose-strong:text-neutral-900 prose-ul:my-6 prose-li:text-neutral-700">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>

          {/* CTA Section */}
          <div className="mt-12 rounded-xl border-2 border-bordeaux-primary/20 bg-gradient-to-br from-bordeaux-primary/5 to-gold/5 p-8 text-center">
            <h3 className="mb-4 text-2xl font-bold text-neutral-900">
              Besoin de conseils personnalisés ?
            </h3>
            <p className="mb-6 text-neutral-600">
              Venez nous rencontrer à la Cave Marli pour découvrir notre sélection et bénéficier de
              l&apos;expertise de Fabrice RABOTEAU.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">Nous contacter</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/catalogue">Explorer le catalogue</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  const posts = await db.post.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true },
  });

  return posts.map((post) => ({
    slug: post.slug,
  }));
}
