/**
 * Page de galerie de spiritueux par catégorie
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductCategory } from "@prisma/client";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mapping des slugs de catégories vers les catégories de la base de données

export const dynamic = "force-dynamic";
const categoryMap: Record<string, { title: string; categories: ProductCategory[] }> = {
  whiskies: {
    title: "Whiskies",
    categories: ["WHISKY"],
  },
  rhums: {
    title: "Rhums",
    categories: ["RUM"],
  },
  "cognacs-armagnacs": {
    title: "Cognacs & Armagnacs",
    categories: ["COGNAC", "ARMAGNAC"],
  },
  "gins-vodkas": {
    title: "Gins & Vodkas",
    categories: ["GIN", "VODKA"],
  },
  autres: {
    title: "Autres spiritueux",
    categories: ["SPIRIT", "OTHER"],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const categoryInfo = categoryMap[category];

  if (!categoryInfo) {
    return {
      title: "Catégorie non trouvée | Cave Marli",
    };
  }

  return {
    title: `${categoryInfo.title} | Cave Marli`,
    description: `Découvrez notre sélection de ${categoryInfo.title.toLowerCase()} d'exception`,
  };
}

export default async function SpiritueuxCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categoryInfo = categoryMap[category];

  if (!categoryInfo) {
    notFound();
  }

  // Récupérer les produits de cette catégorie
  const products = await db.product.findMany({
    where: {
      category: {
        in: categoryInfo.categories,
      },
      inStock: true,
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    select: {
      id: true,
      slug: true,
      name: true,
      description: true,
      category: true,
      wineType: true,
      region: true,
      vintage: true,
      alcoholContent: true,
      volume: true,
      price: true,
      inStock: true,
      imageUrl: true,
      imageAlt: true,
      featured: true,
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-6 text-white">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <Button asChild variant="ghost" className="mb-3 text-white hover:bg-white/10" size="sm">
              <Link href="/catalogue/spiritueux">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour aux spiritueux
              </Link>
            </Button>
            <div className="mb-2 flex items-center gap-3">
              <h1 className="text-3xl font-bold md:text-4xl">{categoryInfo.title}</h1>
              <Badge className="bg-gold text-charcoal">
                {products.length} {products.length > 1 ? "produits" : "produit"}
              </Badge>
            </div>
            <p className="text-sm text-gray-200 md:text-base">
              Découvrez notre sélection de {categoryInfo.title.toLowerCase()} d&apos;exception
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 md:py-10">
        <div className="container">
          {products.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-white p-12 text-center shadow-sm">
              <p className="text-lg text-gray-600">
                Aucun produit disponible dans cette catégorie pour le moment.
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Revenez bientôt ou contactez-nous pour plus d&apos;informations.
              </p>
              <Button asChild className="mt-6">
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
