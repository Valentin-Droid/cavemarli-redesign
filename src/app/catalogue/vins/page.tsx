import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wine, MapPin, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Vins | Cave Marli",
  description:
    "Plus de 500 références de vins français et internationaux. Bordeaux, Bourgogne, Val de Loire, vins du monde. Conseils personnalisés par notre caviste.",
};

const wineCategories = [
  {
    region: "Bordeaux",
    description: "Grands crus classés et crus bourgeois",
    types: ["Médoc", "Saint-Émilion", "Pomerol", "Graves"],
    count: "150+",
  },
  {
    region: "Bourgogne",
    description: "Pinot Noir et Chardonnay d'exception",
    types: ["Côte de Nuits", "Côte de Beaune", "Chablis"],
    count: "100+",
  },
  {
    region: "Val de Loire",
    description: "Fraîcheur et élégance",
    types: ["Sancerre", "Pouilly-Fumé", "Chinon", "Vouvray"],
    count: "80+",
  },
  {
    region: "Vallée du Rhône",
    description: "Puissance et caractère",
    types: ["Châteauneuf-du-Pape", "Côte-Rôtie", "Hermitage"],
    count: "70+",
  },
  {
    region: "Champagne",
    description: "Les grandes maisons",
    types: ["Brut", "Rosé", "Blanc de Blancs", "Millésimés"],
    count: "50+",
  },
  {
    region: "Vins du Monde",
    description: "Italie, Espagne, Portugal, Nouveau Monde",
    types: ["Rioja", "Chianti", "Barolo", "Californie"],
    count: "100+",
  },
];

export default function VinsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-16 text-white md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="bg-gold text-charcoal mb-4">Plus de 500 références</Badge>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">Notre sélection de vins</h1>
            <p className="mb-8 text-lg text-gray-200">
              Découvrez notre collection de vins français et internationaux, soigneusement
              sélectionnés par Fabrice RABOTEAU pour leur qualité et leur authenticité.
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

      {/* Wine Categories */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Nos régions viticoles
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Un voyage à travers les terroirs français et les meilleurs vignobles du monde
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {wineCategories.map((category) => (
              <Card
                key={category.region}
                className="hover:border-bordeaux-primary group overflow-hidden border-2 transition-all hover:shadow-xl"
              >
                <CardHeader>
                  <div className="mb-3 flex items-center justify-between">
                    <Wine className="text-bordeaux-primary h-8 w-8" />
                    <Badge variant="secondary">{category.count} références</Badge>
                  </div>
                  <CardTitle className="text-xl">{category.region}</CardTitle>
                  <CardDescription className="text-base">{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 space-y-2">
                    <p className="text-muted-foreground text-sm font-medium">Appellations :</p>
                    <div className="flex flex-wrap gap-2">
                      {category.types.map((type) => (
                        <Badge key={type} variant="outline" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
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
                <CardTitle className="text-2xl">Conseils personnalisés</CardTitle>
                <CardDescription className="text-base">
                  Notre expertise à votre service
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground">
                  Fabrice RABOTEAU, passionné de vins depuis plus de 20 ans, vous accompagne dans le
                  choix de vos bouteilles selon vos goûts, votre budget et l&apos;occasion.
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Conseils pour accords mets-vins</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Sélection personnalisée selon votre budget</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Commandes spéciales pour événements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="text-bordeaux-primary mt-1 h-4 w-4 flex-shrink-0" />
                    <span>Cave climatisée pour une conservation optimale</span>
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
                <Link href="/contact">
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
