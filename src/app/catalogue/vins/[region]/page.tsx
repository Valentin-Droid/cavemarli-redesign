/**
 * Page de galerie de vins par région
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { WineRegion, WineType } from "@prisma/client";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mapping des slugs de régions vers les régions de la base de données
const regionMap: Record<
  string,
  { title: string; regions: WineRegion[]; description: string }
> = {
  bordeaux: {
    title: "Bordeaux",
    regions: ["BORDEAUX"],
    description: "Grands crus classés et crus bourgeois de Bordeaux",
  },
  bourgogne: {
    title: "Bourgogne",
    regions: ["BOURGOGNE"],
    description: "Pinot Noir et Chardonnay d'exception de Bourgogne",
  },
  loire: {
    title: "Val de Loire",
    regions: ["LOIRE"],
    description: "Fraîcheur et élégance des vins de Loire",
  },
  rhone: {
    title: "Vallée du Rhône",
    regions: ["VALLEE_DU_RHONE"],
    description: "Puissance et caractère des Côtes du Rhône",
  },
  champagne: {
    title: "Champagne",
    regions: ["CHAMPAGNE"],
    description: "Les grandes maisons de Champagne",
  },
  alsace: {
    title: "Alsace",
    regions: ["ALSACE"],
    description: "Blancs aromatiques d'Alsace",
  },
  "provence-languedoc": {
    title: "Provence & Languedoc",
    regions: ["PROVENCE", "LANGUEDOC"],
    description: "Rosés de Provence et vins du Languedoc",
  },
  autres: {
    title: "Autres régions",
    regions: [
      "SUD_OUEST",
      "BEAUJOLAIS",
      "JURA",
      "SAVOIE",
      "CORSE",
      "INTERNATIONAL",
      "OTHER",
    ],
    description: "Autres terroirs français et vins du monde",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string }>;
}): Promise<Metadata> {
  const { region } = await params;
  const regionInfo = regionMap[region];

  if (!regionInfo) {
    return {
      title: "Région non trouvée | Cave Marli",
    };
  }

  return {
    title: `Vins de ${regionInfo.title} | Cave Marli`,
    description: regionInfo.description,
  };
}

export default async function WineRegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;
  const regionInfo = regionMap[region];

  if (!regionInfo) {
    notFound();
  }

  // Récupérer les produits de cette région
  const products = await db.product.findMany({
    where: {
      category: "WINE",
      region: {
        in: regionInfo.regions,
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
              <Link href="/catalogue/vins">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour aux vins
              </Link>
            </Button>
            <div className="mb-2 flex items-center gap-3">
              <h1 className="text-3xl font-bold md:text-4xl">{regionInfo.title}</h1>
              <Badge className="bg-gold text-charcoal">
                {products.length} {products.length > 1 ? "vins" : "vin"}
              </Badge>
            </div>
            <p className="text-sm text-gray-200 md:text-base">{regionInfo.description}</p>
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
                Aucun vin disponible dans cette région pour le moment.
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
