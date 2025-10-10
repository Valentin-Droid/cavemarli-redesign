import type { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, TrendingUp, Star, Mail } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Nouveautés | Cave Marli - Découvrez nos dernières sélections',
  description: 'Explorez les dernières nouveautés de Cave Marli : vins d\'exception, champagnes rares, whiskies et spiritueux soigneusement sélectionnés pour vous.',
  keywords: 'nouveautés cave, nouveaux vins, champagnes exclusifs, spiritueux rares, nouvelles références',
  openGraph: {
    title: 'Nouveautés Cave Marli - Dernières Sélections',
    description: 'Découvrez en avant-première nos dernières trouvailles : vins, champagnes et spiritueux d\'exception.',
    type: 'website',
  },
};

const newArrivals = [
  {
    id: 1,
    name: 'Château Margaux 2019',
    type: 'Vin Rouge - Margaux',
    region: 'Bordeaux, France',
    priceRange: '800€ - 900€',
    description: 'Un millésime exceptionnel alliant puissance et finesse, avec des notes de fruits noirs et d\'épices.',
    badge: 'Exclusif',
  },
  {
    id: 2,
    name: 'Dom Pérignon 2013',
    type: 'Champagne Prestige',
    region: 'Épernay, France',
    priceRange: '250€ - 300€',
    description: 'Assemblage emblématique aux arômes de fleurs blanches et d\'agrumes confits.',
    badge: 'Nouveau',
  },
  {
    id: 3,
    name: 'Macallan 18 ans',
    type: 'Whisky Single Malt',
    region: 'Speyside, Écosse',
    priceRange: '300€ - 350€',
    description: 'Élevé en fûts de sherry, offrant des notes de fruits secs et de chocolat noir.',
    badge: 'Rare',
  },
  {
    id: 4,
    name: 'Rhum Clément XO',
    type: 'Rhum Agricole Vieux',
    region: 'Martinique',
    priceRange: '120€ - 150€',
    description: 'Rhum haut de gamme aux saveurs de vanille, épices douces et bois précieux.',
    badge: 'Nouveau',
  },
  {
    id: 5,
    name: 'Châteauneuf-du-Pape 2020',
    type: 'Vin Rouge - Châteauneuf',
    region: 'Vallée du Rhône, France',
    priceRange: '60€ - 80€',
    description: 'Assemblage complexe de 13 cépages, aux notes de garrigue et fruits mûrs.',
    badge: 'Bio',
  },
  {
    id: 6,
    name: 'Hibiki Harmony',
    type: 'Whisky Japonais Blend',
    region: 'Japon',
    priceRange: '100€ - 130€',
    description: 'Harmonie parfaite entre douceur et complexité, notes florales et miellées.',
    badge: 'Nouveau',
  },
  {
    id: 7,
    name: 'Krug Grande Cuvée',
    type: 'Champagne Prestige',
    region: 'Reims, France',
    priceRange: '200€ - 230€',
    description: 'Assemblage de plus de 120 vins, symbole d\'excellence et de savoir-faire.',
    badge: 'Exclusif',
  },
  {
    id: 8,
    name: 'Meursault 1er Cru 2021',
    type: 'Vin Blanc - Bourgogne',
    region: 'Côte de Beaune, France',
    priceRange: '80€ - 100€',
    description: 'Chardonnay élégant aux arômes de noisette grillée et fleurs blanches.',
    badge: 'Nouveau',
  },
];

export default function NouveautesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="mb-4 text-base px-4 py-2">
              <Sparkles className="mr-2 h-4 w-4 inline" />
              Nouveautés du mois
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Découvrez nos dernières trouvailles
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Des références exclusives et des millésimes exceptionnels, sélectionnés avec passion pour enrichir votre cave
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button size="lg" asChild>
                <Link href="#nouveautes">
                  Voir les nouveautés
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/catalogue">
                  Tout le catalogue
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* New Arrivals Grid */}
      <section id="nouveautes" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Les nouveautés de ce mois
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Chaque mois, nous enrichissons notre catalogue avec des références soigneusement sélectionnées
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge
                      variant={product.badge === 'Exclusif' ? 'default' : product.badge === 'Bio' ? 'secondary' : 'outline'}
                      className="text-xs"
                    >
                      {product.badge === 'Exclusif' && <Star className="mr-1 h-3 w-3" />}
                      {product.badge === 'Rare' && <TrendingUp className="mr-1 h-3 w-3" />}
                      {product.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {product.name}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium">
                    {product.type}
                  </CardDescription>
                  <p className="text-xs text-muted-foreground mt-1">
                    {product.region}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground mb-4">
                    {product.description}
                  </p>
                  <p className="text-lg font-bold text-primary">
                    {product.priceRange}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline" asChild>
                    <Link href="/contact">
                      Découvrir
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Selection Process Info */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Notre processus de sélection
              </h2>
              <p className="text-lg text-muted-foreground">
                Comment nous choisissons les nouveautés qui rejoignent notre catalogue
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Veille constante</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Nous explorons continuellement les domaines, distilleries et producteurs pour dénicher les meilleures références.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Star className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Dégustation rigoureuse</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Chaque produit est dégusté et évalué selon des critères stricts de qualité et d'authenticité.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Exclusivité</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Nous privilégions les références rares et exclusives pour offrir à nos clients des produits uniques.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardHeader className="space-y-4 pb-8">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl md:text-4xl">
                Restez informé des nouveautés
              </CardTitle>
              <CardDescription className="text-lg">
                Recevez en avant-première nos nouvelles sélections et offres exclusives
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-8">
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 px-4 py-3 rounded-md border border-input bg-background"
                />
                <Button size="lg">
                  S'inscrire
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Pas de spam, uniquement du contenu de qualité. Désinscription à tout moment.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
