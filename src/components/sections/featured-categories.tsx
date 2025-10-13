import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wine, Sparkles, Flame, ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Vins",
    description: "Plus de 500 références de vins français et internationaux",
    icon: Wine,
    href: "/catalogue/vins",
    color: "from-bordeaux-primary to-bordeaux-dark",
    stats: "500+ références",
    image: "/images/categories/thumbnail.jpg",
  },
  {
    title: "Champagnes",
    description: "Les plus grandes maisons pour vos moments d'exception",
    icon: Sparkles,
    href: "/catalogue/champagnes",
    color: "from-gold to-gold-light",
    stats: "50+ cuvées",
    image: "/images/categories/thumbnail.jpg",
  },
  {
    title: "Spiritueux",
    description: "Whiskies, rhums, gins et cognacs d'exception",
    icon: Flame,
    href: "/catalogue/spiritueux",
    color: "from-stone to-slate",
    stats: "200+ spiritueux",
    image: "/images/categories/thumbnail.jpg",
  },
];

export function FeaturedCategories() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
            Explorez notre sélection
          </h2>
          <p className="text-slate mx-auto max-w-2xl text-lg">
            Des vins soigneusement sélectionnés aux spiritueux d&apos;exception, découvrez notre
            gamme complète
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.title}
                className="group hover:border-bordeaux-primary overflow-hidden border-2 transition-all hover:shadow-xl"
              >
                {/* Image d'en-tête */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-60`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="h-16 w-16 text-white drop-shadow-lg" />
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-2xl">{category.title}</CardTitle>
                  <CardDescription className="text-base">{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="bg-gold h-1 w-12 rounded-full" />
                    <span className="text-muted-foreground text-sm font-medium">
                      {category.stats}
                    </span>
                  </div>
                  <Button
                    asChild
                    variant="outline"
                    className="group-hover:bg-primary w-full group-hover:text-white"
                  >
                    <Link href={category.href}>
                      Découvrir
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
