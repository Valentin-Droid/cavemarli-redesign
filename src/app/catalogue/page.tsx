import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wine, Sparkles, Flame, ArrowRight } from "lucide-react";
import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Catalogue | Cave Marli",
  description:
    "Explorez notre catalogue complet de vins, champagnes et spiritueux. Plus de 700 références sélectionnées avec passion.",
};

export default async function CataloguePage() {
  // Récupérer les comptes pour chaque catégorie
  const [winesCount, champagnesCount, spiritsCount, newProductsCount] = await Promise.all([
    db.product.count({ where: { category: "WINE", inStock: true } }),
    db.product.count({ where: { category: "CHAMPAGNE", inStock: true } }),
    db.product.count({
      where: {
        category: {
          in: ["WHISKY", "RUM", "COGNAC", "ARMAGNAC", "GIN", "VODKA", "SPIRIT", "OTHER"],
        },
        inStock: true,
      },
    }),
    db.product.count({ where: { inStock: true } }),
  ]);

  const categories = [
    {
      title: "Vins",
      description: "Découvrez notre sélection de vins français et internationaux",
      icon: Wine,
      href: "/catalogue/vins",
      count: winesCount,
      color: "bordeaux",
    },
    {
      title: "Champagnes",
      description: "Les grandes maisons et vignerons indépendants",
      icon: Sparkles,
      href: "/catalogue/champagnes",
      count: champagnesCount,
      color: "gold",
    },
    {
      title: "Spiritueux",
      description: "Whiskies, rhums, cognacs et liqueurs d'exception",
      icon: Flame,
      href: "/catalogue/spiritueux",
      count: spiritsCount,
      color: "bordeaux",
    },
    {
      title: "Nouveautés",
      description: "Nos dernières acquisitions et références exclusives",
      icon: ArrowRight,
      href: "/catalogue/nouveautes",
      count: newProductsCount,
      color: "gold",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-16 text-white md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="bg-gold text-charcoal mb-4">Plus de 700 références disponibles</Badge>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">Notre Catalogue</h1>
            <p className="mb-8 text-lg text-gray-200">
              Explorez notre sélection de vins, champagnes et spiritueux soigneusement sélectionnés
              par Fabrice RABOTEAU. Des références d&apos;exception pour tous les goûts et toutes
              les occasions.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Link key={category.title} href={category.href}>
                  <Card className="hover:border-bordeaux-primary group h-full border-2 transition-all hover:shadow-xl">
                    <CardHeader>
                      <div className="mb-4 flex items-center justify-between">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-full ${
                            category.color === "gold"
                              ? "bg-gold/10"
                              : "from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br"
                          }`}
                        >
                          <IconComponent
                            className={`h-7 w-7 ${
                              category.color === "gold" ? "text-gold" : "text-white"
                            }`}
                          />
                        </div>
                        <Badge variant="secondary" className="text-base">
                          {category.count} {category.count > 1 ? "produits" : "produit"}
                        </Badge>
                      </div>
                      <CardTitle className="group-hover:text-bordeaux-primary text-2xl transition-colors">
                        {category.title}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {category.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-bordeaux-primary flex items-center justify-end text-sm font-medium group-hover:underline">
                        Explorer la catégorie
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Une sélection d&apos;exception</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Chaque produit est soigneusement sélectionné par notre caviste expert Fabrice
              RABOTEAU. Conseils personnalisés, dégustations et découvertes œnologiques vous
              attendent à la Cave Marli.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Wine className="text-bordeaux-primary h-5 w-5" />
                <span>Plus de 700 références</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="text-gold h-5 w-5" />
                <span>Sélection experte</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="text-bordeaux-primary h-5 w-5" />
                <span>Conseils personnalisés</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
