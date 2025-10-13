import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sparkles, TrendingUp, Star } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nouveautés | Cave Marli - Découvrez nos dernières sélections",
  description:
    "Explorez les dernières nouveautés de Cave Marli : vins d&apos;exception, champagnes rares, whiskies et spiritueux soigneusement sélectionnés pour vous.",
  keywords:
    "nouveautés cave, nouveaux vins, champagnes exclusifs, spiritueux rares, nouvelles références",
  openGraph: {
    title: "Nouveautés Cave Marli - Dernières Sélections",
    description:
      "Découvrez en avant-première nos dernières trouvailles : vins, champagnes et spiritueux d&apos;exception.",
    type: "website",
  },
};

const newArrivals = [
  {
    id: 1,
    name: "Château Margaux 2019",
    type: "Vin Rouge - Margaux",
    region: "Bordeaux, France",
    priceRange: "800€ - 900€",
    description:
      "Un millésime exceptionnel alliant puissance et finesse, avec des notes de fruits noirs et d&apos;épices.",
    badge: "Exclusif",
  },
  {
    id: 2,
    name: "Dom Pérignon 2013",
    type: "Champagne Prestige",
    region: "Épernay, France",
    priceRange: "250€ - 300€",
    description: "Assemblage emblématique aux arômes de fleurs blanches et d&apos;agrumes confits.",
    badge: "Nouveau",
  },
  {
    id: 3,
    name: "Macallan 18 ans",
    type: "Whisky Single Malt",
    region: "Speyside, Écosse",
    priceRange: "300€ - 350€",
    description: "Élevé en fûts de sherry, offrant des notes de fruits secs et de chocolat noir.",
    badge: "Rare",
  },
  {
    id: 4,
    name: "Rhum Clément XO",
    type: "Rhum Agricole Vieux",
    region: "Martinique",
    priceRange: "120€ - 150€",
    description: "Rhum haut de gamme aux saveurs de vanille, épices douces et bois précieux.",
    badge: "Nouveau",
  },
  {
    id: 5,
    name: "Châteauneuf-du-Pape 2020",
    type: "Vin Rouge - Châteauneuf",
    region: "Vallée du Rhône, France",
    priceRange: "60€ - 80€",
    description: "Assemblage complexe de 13 cépages, aux notes de garrigue et fruits mûrs.",
    badge: "Bio",
  },
  {
    id: 6,
    name: "Hibiki Harmony",
    type: "Whisky Japonais Blend",
    region: "Japon",
    priceRange: "100€ - 130€",
    description: "Harmonie parfaite entre douceur et complexité, notes florales et miellées.",
    badge: "Nouveau",
  },
  {
    id: 7,
    name: "Krug Grande Cuvée",
    type: "Champagne Prestige",
    region: "Reims, France",
    priceRange: "200€ - 230€",
    description: "Assemblage de plus de 120 vins, symbole d&apos;excellence et de savoir-faire.",
    badge: "Exclusif",
  },
  {
    id: 8,
    name: "Meursault 1er Cru 2021",
    type: "Vin Blanc - Bourgogne",
    region: "Côte de Beaune, France",
    priceRange: "80€ - 100€",
    description: "Chardonnay élégant aux arômes de noisette grillée et fleurs blanches.",
    badge: "Nouveau",
  },
];

export default function NouveautesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-primary/5 via-background to-accent/5 relative bg-gradient-to-br py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-2 text-base">
              <Sparkles className="mr-2 inline h-4 w-4" />
              Nouveautés du mois
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Découvrez nos dernières trouvailles
            </h1>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl md:text-2xl">
              Des références exclusives et des millésimes exceptionnels, sélectionnés avec passion
              pour enrichir votre cave
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Button size="lg" asChild>
                <Link href="#nouveautes">Voir les nouveautés</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/catalogue">Tout le catalogue</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="bg-primary/10 absolute top-1/4 right-1/4 h-96 w-96 rounded-full blur-3xl" />
          <div className="bg-accent/10 absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full blur-3xl" />
        </div>
      </section>

      {/* New Arrivals Grid */}
      <section id="nouveautes" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Les nouveautés de ce mois</h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
              Chaque mois, nous enrichissons notre catalogue avec des références soigneusement
              sélectionnées
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <Card
                key={product.id}
                className="group flex flex-col transition-all duration-300 hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-2 flex items-start justify-between">
                    <Badge
                      variant={
                        product.badge === "Exclusif"
                          ? "default"
                          : product.badge === "Bio"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {product.badge === "Exclusif" && <Star className="mr-1 h-3 w-3" />}
                      {product.badge === "Rare" && <TrendingUp className="mr-1 h-3 w-3" />}
                      {product.badge}
                    </Badge>
                  </div>
                  <CardTitle className="group-hover:text-primary text-xl transition-colors">
                    {product.name}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium">{product.type}</CardDescription>
                  <p className="text-muted-foreground mt-1 text-xs">{product.region}</p>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground mb-4 text-sm">{product.description}</p>
                  <p className="text-primary text-lg font-bold">{product.priceRange}</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline" asChild>
                    <Link href="/contact">Découvrir</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Selection Process Info */}
      <section className="bg-muted/30 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Notre processus de sélection</h2>
              <p className="text-muted-foreground text-lg">
                Comment nous choisissons les nouveautés qui rejoignent notre catalogue
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-full">
                    <TrendingUp className="text-primary h-6 w-6" />
                  </div>
                  <CardTitle>Veille constante</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Nous explorons continuellement les domaines, distilleries et producteurs pour
                    dénicher les meilleures références.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-full">
                    <Star className="text-primary h-6 w-6" />
                  </div>
                  <CardTitle>Dégustation rigoureuse</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Chaque produit est dégusté et évalué selon des critères stricts de qualité et
                    d&apos;authenticité.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-full">
                    <Sparkles className="text-primary h-6 w-6" />
                  </div>
                  <CardTitle>Exclusivité</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Nous privilégions les références rares et exclusives pour offrir à nos clients
                    des produits uniques.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
