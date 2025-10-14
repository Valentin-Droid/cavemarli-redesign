import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wine, MapPin, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Spiritueux | Cave Marli",
  description:
    "Notre sélection de spiritueux d'exception. Whiskies, rhums, cognacs, armagnacs, gins, vodkas et liqueurs. Dégustations et conseils d'expert.",
};

export default async function SpiritueuxPage() {
  // Récupérer les comptes réels depuis la base de données
  const [whiskiesCount, rhumsCount, cognacsArmagnacsCount, ginsVodkasCount, autresCount] =
    await Promise.all([
      db.product.count({ where: { category: "WHISKY", inStock: true } }),
      db.product.count({ where: { category: "RUM", inStock: true } }),
      db.product.count({
        where: { category: { in: ["COGNAC", "ARMAGNAC"] }, inStock: true },
      }),
      db.product.count({ where: { category: { in: ["GIN", "VODKA"] }, inStock: true } }),
      db.product.count({
        where: { category: { in: ["SPIRIT", "OTHER"] }, inStock: true },
      }),
    ]);

  const totalSpirits = await db.product.count({
    where: {
      category: { in: ["WHISKY", "RUM", "COGNAC", "ARMAGNAC", "GIN", "VODKA", "SPIRIT", "OTHER"] },
      inStock: true,
    },
  });

  const spiritueuxCategories = [
    {
      region: "Whiskies",
      slug: "whiskies",
      description: "Du monde entier, single malts et blends",
      types: ["Écosse", "Irlande", "Japon", "USA"],
      count: whiskiesCount,
    },
    {
      region: "Rhums",
      slug: "rhums",
      description: "Agricoles et traditionnels d'exception",
      types: ["Agricoles", "Traditionnels", "Vieux", "XO"],
      count: rhumsCount,
    },
    {
      region: "Cognacs & Armagnacs",
      slug: "cognacs-armagnacs",
      description: "Les grandes maisons et petits producteurs",
      types: ["VSOP", "XO", "Hors d'âge"],
      count: cognacsArmagnacsCount,
    },
    {
      region: "Gins & Vodkas",
      slug: "gins-vodkas",
      description: "Artisanaux et premiums",
      types: ["Artisanaux", "Premiums", "Classiques"],
      count: ginsVodkasCount,
    },
    {
      region: "Liqueurs & Digestifs",
      slug: "autres",
      description: "Chartreuse, Génépi et spécialités",
      types: ["Chartreuse", "Génépi", "Liqueurs", "Digestifs"],
      count: autresCount,
    },
  ].filter((cat) => cat.count > 0); // N'afficher que les catégories avec des produits
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-16 text-white md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="bg-gold text-charcoal mb-4">
              {totalSpirits} spiritueux disponibles
            </Badge>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">Notre sélection de spiritueux</h1>
            <p className="mb-8 text-lg text-gray-200">
              Découvrez notre collection de spiritueux d&apos;exception, whiskies, rhums, cognacs et
              plus encore. Sélection experte et dégustations régulières pour explorer les saveurs du
              monde.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Nous contacter
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              >
                <Link href="/la-cave">
                  <MapPin className="mr-2 h-5 w-5" />
                  Visiter la cave
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Spiritueux Categories */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Nos catégories de spiritueux
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Un voyage à travers les distilleries du monde entier, du whisky écossais au rhum des
              Caraïbes
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {spiritueuxCategories.map((category) => (
              <Link key={category.region} href={`/catalogue/spiritueux/${category.slug}`}>
                <Card className="hover:border-bordeaux-primary group h-full overflow-hidden border-2 transition-all hover:shadow-xl">
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                      <Wine className="text-bordeaux-primary h-8 w-8" />
                      <Badge variant="secondary">
                        {category.count} {category.count > 1 ? "produits" : "produit"}
                      </Badge>
                    </div>
                    <CardTitle className="group-hover:text-bordeaux-primary text-xl transition-colors">
                      {category.region}
                    </CardTitle>
                    <CardDescription className="text-base">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4 space-y-2">
                      <p className="text-muted-foreground text-sm font-medium">Sélections :</p>
                      <div className="flex flex-wrap gap-2">
                        {category.types.map((type) => (
                          <Badge key={type} variant="outline" className="text-xs">
                            {type}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-bordeaux-primary flex items-center justify-end text-sm font-medium group-hover:underline">
                      Voir les produits
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="to-gold-light/20 bg-gradient-to-br from-gray-50 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <Card className="border-bordeaux-primary/20 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Dégustations et expertise</CardTitle>
                <CardDescription className="text-base">
                  Découvrez nos tours du monde whisky et rhum
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground">
                  Fabrice RABOTEAU organise régulièrement des dégustations thématiques pour vous
                  faire découvrir l&apos;univers des spiritueux : tours du monde whisky, rhums
                  d&apos;exception, cognacs millésimés et bien plus encore.
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Dégustations guidées de whiskies et rhums</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Conseils personnalisés selon vos préférences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Sélection de spiritueux rares et d&apos;exception</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Coffrets cadeaux personnalisés</span>
                  </li>
                </ul>
                <div className="pt-4">
                  <Button asChild className="w-full sm:w-auto">
                    <Link href="/contact">
                      Prendre rendez-vous
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-12 text-white">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Visitez notre cave à La Rochelle</h2>
            <p className="mb-6 text-lg text-gray-200">
              108 Avenue Jean GUITON • Ouvert du mardi au samedi
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" variant="secondary">
                <a href="tel:0546453868">
                  <Phone className="mr-2 h-5 w-5" />
                  05 46 45 38 68
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              >
                <Link href="/plan-acces">
                  <MapPin className="mr-2 h-5 w-5" />
                  Plan d&apos;accès
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
