import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wine, Sparkles, Users, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const tastingFormulas = [
  {
    id: "tour-whiskies",
    icon: Sparkles,
    title: "Tour du Monde Whiskies",
    searchTitle: "Whiskies", // Mot-clé pour rechercher l'événement
    description: "2h de dégustation - 5 whiskies soigneusement sélectionnés",
    price: "49,50€",
    color: "from-bordeaux-primary to-bordeaux-dark",
  },
  {
    id: "tour-rhums",
    icon: Wine,
    title: "Tour du Monde Rhums",
    searchTitle: "Rhums", // Mot-clé pour rechercher l'événement
    description: "2h de dégustation - 5 rhums des Caraïbes et d'ailleurs",
    price: "49,50€",
    color: "from-gold to-gold-dark",
  },
  {
    id: "casino-vin",
    icon: Users,
    title: "Casino du Vin",
    searchTitle: "Casino", // Mot-clé pour rechercher l'événement
    description: "Dégustation à l'aveugle ludique et conviviale",
    price: "Sur devis",
    color: "from-stone-700 to-slate-800",
  },
];

export function TastingsPreview() {
  return (
    <section className="relative py-16 md:py-24">
      {/* Background avec image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banners/events.jpg"
          alt="Dégustations Cave Marli"
          fill
          className="object-cover opacity-10"
        />
        <div className="from-gold-light/20 to-bordeaux-primary/5 absolute inset-0 bg-gradient-to-br" />
      </div>
      <div className="relative z-10 container">
        <div className="mb-12 text-center">
          <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">Nos Dégustations</h2>
          <p className="text-slate mx-auto max-w-2xl text-lg">
            Rejoignez-nous pour des soirées conviviales animées par Fabrice RABOTEAU. Découvrez
            l&apos;univers des whiskies, rhums et vins dans une ambiance chaleureuse.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {tastingFormulas.map((formula) => (
            <Link
              key={formula.id}
              href={`/degustations?event=${encodeURIComponent(formula.searchTitle)}#dates`}
            >
              <Card className="hover:border-bordeaux-primary group cursor-pointer overflow-hidden border-2 transition-all hover:shadow-xl">
                <CardHeader className="text-center">
                  <div
                    className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${formula.color}`}
                  >
                    <formula.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{formula.title}</CardTitle>
                  <CardDescription className="text-sm">{formula.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-center">
                  <div className="text-gold text-3xl font-bold">{formula.price}</div>
                  <div className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>20h - 22h</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/degustations">
                Voir toutes les formules
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/degustations#dates">Consulter le calendrier</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
