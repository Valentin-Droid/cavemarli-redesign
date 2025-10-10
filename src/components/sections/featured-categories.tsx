import Link from "next/link";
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
  },
  {
    title: "Champagnes",
    description: "Les plus grandes maisons pour vos moments d'exception",
    icon: Sparkles,
    href: "/catalogue/champagnes",
    color: "from-gold to-gold-light",
    stats: "50+ cuvées",
  },
  {
    title: "Spiritueux",
    description: "Whiskies, rhums, gins et cognacs d'exception",
    icon: Flame,
    href: "/catalogue/spiritueux",
    color: "from-stone to-slate",
    stats: "200+ spiritueux",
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
                <CardHeader>
                  <div
                    className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br ${category.color} text-white shadow-lg`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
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
