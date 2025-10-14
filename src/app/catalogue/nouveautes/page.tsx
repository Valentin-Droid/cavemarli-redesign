import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/products/product-card";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Nouveautés | Cave Marli - Découvrez nos dernières sélections",
  description:
    "Explorez les dernières nouveautés de Cave Marli : vins d&apos;exception, champagnes rares, whiskies et spiritueux soigneusement sélectionnés pour vous.",
};

export default async function NouveautesPage() {
  // Récupérer les 20 produits les plus récents depuis la base de données
  const newProducts = await db.product.findMany({
    where: {
      inStock: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 20,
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
              <Link href="/catalogue">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour au catalogue
              </Link>
            </Button>
            <div className="mb-2 flex items-center gap-3">
              <h1 className="text-3xl font-bold md:text-4xl">Nouveautés</h1>
              <Badge className="bg-gold text-charcoal">
                {newProducts.length} {newProducts.length > 1 ? "produits" : "produit"}
              </Badge>
            </div>
            <p className="text-sm text-gray-200 md:text-base">
              Découvrez nos dernières acquisitions et références exclusives
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 md:py-10">
        <div className="container">
          {newProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {newProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-white p-12 text-center shadow-sm">
              <p className="text-lg text-gray-600">Aucune nouveauté disponible pour le moment.</p>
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
