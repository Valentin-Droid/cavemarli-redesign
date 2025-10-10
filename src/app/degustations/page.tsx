import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, ArrowRight, Wine, Flame, Clock, Euro, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Dégustations | Cave Marli",
  description:
    "Réservez votre dégustation de vins, champagnes, whiskies ou rhums à La Rochelle. Séances découverte et initiation animées par Fabrice.",
};

// Mock data for upcoming events
const upcomingEvents = [
  {
    id: "1",
    title: "Dégustation Whisky Écossais",
    description: "Voyage à travers les Highlands et les Îles",
    date: "15 mars 2025",
    time: "19:00",
    availableSpots: 8,
    totalSpots: 20,
    price: 35,
    category: "Spiritueux",
  },
  {
    id: "2",
    title: "Dégustation Rhums des Caraïbes",
    description: "Découverte des rhums agricoles et traditionnels",
    date: "22 mars 2025",
    time: "19:30",
    availableSpots: 12,
    totalSpots: 18,
    price: 30,
    category: "Spiritueux",
  },
  {
    id: "3",
    title: "Vins de Bourgogne",
    description: "Terroirs et climats de la Côte d'Or",
    date: "5 avril 2025",
    time: "18:30",
    availableSpots: 15,
    totalSpots: 20,
    price: 25,
    category: "Vins",
  },
  {
    id: "4",
    title: "Champagnes de Vignerons",
    description: "Découverte des petits producteurs",
    date: "12 avril 2025",
    time: "19:00",
    availableSpots: 10,
    totalSpots: 16,
    price: 40,
    category: "Champagnes",
  },
  {
    id: "5",
    title: "Vins de Bordeaux",
    description: "Les grands terroirs bordelais",
    date: "26 avril 2025",
    time: "18:30",
    availableSpots: 14,
    totalSpots: 20,
    price: 30,
    category: "Vins",
  },
  {
    id: "6",
    title: "Spiritueux du Monde",
    description: "Gin, Vodka, Tequila : voyage international",
    date: "10 mai 2025",
    time: "19:30",
    availableSpots: 9,
    totalSpots: 18,
    price: 45,
    category: "Spiritueux",
  },
];

export default function DegustationsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary/10 via-gold/5 to-gold-light/10 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              Événements & Découvertes
            </Badge>
            <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Dégustations à La Rochelle
            </h1>
            <p className="text-slate mx-auto mb-8 max-w-3xl text-lg md:text-xl">
              Rejoignez Fabrice pour des soirées conviviales de dégustation. Que vous soyez amateur ou
              connaisseur, découvrez l'univers des vins, champagnes, whiskies et rhums dans une ambiance
              chaleureuse et pédagogique.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <Link href="#evenements">
                  <Calendar className="h-5 w-5" />
                  Voir les prochaines dates
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="gap-2">
                <Link href="#contact">
                  <Users className="h-5 w-5" />
                  Organiser une dégustation privée
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="evenements" className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">Prochaines dégustations</h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Réservez votre place pour l'une de nos prochaines soirées découverte
            </p>
          </div>

          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <Card
                key={event.id}
                className="hover:border-bordeaux-primary group overflow-hidden border-2 transition-all hover:shadow-xl"
              >
                <CardHeader className="from-bordeaux-primary/5 to-gold/5 bg-gradient-to-br">
                  <div className="mb-2 flex items-start justify-between">
                    <Badge variant="secondary">{event.category}</Badge>
                    <span className="text-bordeaux-primary text-xl font-bold">{event.price}€</span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-bordeaux-primary transition-colors">
                    {event.title}
                  </CardTitle>
                  <CardDescription className="text-base">{event.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-muted-foreground mb-6 space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="text-bordeaux-primary h-4 w-4" />
                      <span>
                        {event.date} à {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="text-bordeaux-primary h-4 w-4" />
                      <span>Cave Marli, La Rochelle</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="text-bordeaux-primary h-4 w-4" />
                      <span>
                        {event.availableSpots} / {event.totalSpots} places disponibles
                      </span>
                    </div>
                  </div>
                  {event.availableSpots < 6 && (
                    <Badge variant="destructive" className="mb-4 w-full justify-center">
                      Dernières places !
                    </Badge>
                  )}
                  <Button asChild className="w-full">
                    <Link href="/contact">
                      Réserver ma place
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The Experience */}
      <section className="from-gold-light/20 to-bordeaux-primary/5 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
                L'expérience dégustation
              </h2>
              <p className="text-slate mx-auto max-w-2xl text-lg">
                Des soirées conviviales et enrichissantes pour tous les niveaux
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {/* What to Expect */}
              <Card className="border-2">
                <CardHeader>
                  <Wine className="text-bordeaux-primary mb-4 h-10 w-10" />
                  <CardTitle className="text-2xl">Déroulé de la soirée</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Accueil convivial</h4>
                      <p className="text-slate text-sm">
                        Présentation du thème et des produits à déguster
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Dégustation guidée</h4>
                      <p className="text-slate text-sm">
                        5 à 7 références sélectionnées avec soin par Fabrice
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Explications détaillées</h4>
                      <p className="text-slate text-sm">
                        Histoire, terroirs, méthodes de production et conseils
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Échanges et questions</h4>
                      <p className="text-slate text-sm">
                        Moments de partage dans une ambiance décontractée
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Practical Info */}
              <Card className="border-2">
                <CardHeader>
                  <Flame className="text-bordeaux-primary mb-4 h-10 w-10" />
                  <CardTitle className="text-2xl">Informations pratiques</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Durée</h4>
                      <p className="text-slate text-sm">
                        Environ 2 heures de dégustation et d'échanges
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Groupes restreints</h4>
                      <p className="text-slate text-sm">
                        Entre 12 et 20 personnes pour favoriser les échanges
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Euro className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Tarif inclus</h4>
                      <p className="text-slate text-sm">
                        Dégustation complète, documentation et conseils personnalisés
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Wine className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Pour tous</h4>
                      <p className="text-slate text-sm">
                        Amateurs curieux ou connaisseurs, tous les niveaux sont bienvenus
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Private Tastings */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="from-bordeaux-primary/5 to-gold/5 mx-auto max-w-5xl overflow-hidden rounded-2xl border-2 bg-gradient-to-br shadow-lg">
            <div className="p-8 md:p-12">
              <div className="mb-8 flex items-center gap-4">
                <div className="from-bordeaux-primary to-bordeaux-dark flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-charcoal text-3xl font-bold md:text-4xl">
                    Dégustations privées
                  </h2>
                  <p className="text-slate text-lg">Pour vos événements d'entreprise ou entre amis</p>
                </div>
              </div>

              <div className="mb-8 space-y-4">
                <p className="text-slate text-lg">
                  Organisez une dégustation sur mesure pour votre entreprise, comité d'entreprise,
                  association ou groupe d'amis. Fabrice adapte le contenu et le format selon vos envies et
                  votre niveau.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="from-bordeaux-primary/10 to-gold/10 rounded-lg bg-gradient-to-br p-4">
                    <h4 className="text-charcoal mb-2 font-semibold">Formules entreprise</h4>
                    <p className="text-slate text-sm">
                      Team building, séminaires, événements clients : créez des moments conviviaux
                      mémorables
                    </p>
                  </div>
                  <div className="from-bordeaux-primary/10 to-gold/10 rounded-lg bg-gradient-to-br p-4">
                    <h4 className="text-charcoal mb-2 font-semibold">Anniversaires & célébrations</h4>
                    <p className="text-slate text-sm">
                      Une activité originale pour célébrer un événement spécial entre amis ou en famille
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Demander un devis
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:0546453868">
                    Appeler le 05 46 45 38 68
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section
        id="contact"
        className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-16 text-white md:py-20"
      >
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Réservez votre place</h2>
            <p className="mb-8 text-lg text-white/90">
              Les places sont limitées pour garantir une expérience de qualité. Contactez-nous pour
              réserver ou pour toute question.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">
                  <Calendar className="mr-2 h-5 w-5" />
                  Formulaire de contact
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-bordeaux-primary">
                <a href="tel:0546453868">
                  05 46 45 38 68
                </a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-white/80">
              Cave Marli - 108 Avenue Jean Guiton, 17000 La Rochelle
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
