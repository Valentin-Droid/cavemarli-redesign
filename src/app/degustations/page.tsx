import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TastingCalendar } from "@/components/tasting-calendar";
import {
  Calendar,
  MapPin,
  Users,
  Wine,
  GlassWater,
  BookOpen,
  TrendingUp,
  Check,
  X,
  Clock,
  CalendarDays,
  Sparkles,
  CheckCircle2,
  Euro,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dégustations de Vins, Whiskies & Rhums | Cave Marli",
  description:
    "Découvrez nos dégustations à La Rochelle : Tour du Monde des Whiskies et Rhums (49,50€), Casino du Vin, événements privés. Réservez votre place !",
};

// Formules de dégustations
const tastingFormulas = [
  {
    id: "tour-whiskies",
    icon: Sparkles,
    title: "Tour du Monde des Whiskies",
    subtitle: "Voyage gustatif à travers 5 whiskies du monde entier",
    price: "49,50€",
    duration: "2 heures",
    time: "20h - 22h",
    included: [
      "5 whiskies dégustés",
      "Assiette charcuterie & fromage",
      "Livret de production",
      "Remise de 10% le soir même",
    ],
    color: "from-bordeaux-primary to-bordeaux-dark",
  },
  {
    id: "tour-rhums",
    icon: Wine,
    title: "Tour du Monde des Rhums",
    subtitle: "Exploration des rhums du monde avec dégustation commentée",
    price: "49,50€",
    duration: "2 heures",
    time: "20h - 22h",
    included: [
      "5 rhums dégustés",
      "Assiette charcuterie & fromage",
      "Livret de production",
      "Remise de 10% le soir même",
    ],
    color: "from-gold to-gold-dark",
  },
  {
    id: "casino-vin",
    icon: Wine,
    title: "Casino du Vin",
    subtitle: "Dégustation à l'aveugle dans une ambiance ludique et conviviale",
    price: "Sur devis",
    duration: "2 heures",
    time: "Sur rendez-vous",
    included: [
      "Dégustation à l'aveugle",
      "Ambiance casino ludique",
      "Jeu et découverte",
      "Format adapté à votre groupe",
    ],
    color: "from-stone-700 to-slate-800",
  },
];

// Tarifs Tour du Monde
const pricing = [
  { people: "1 personne", price: "49,50€" },
  { people: "2 personnes", price: "94,00€" },
  { people: "3 personnes", price: "141,00€" },
];

// Prochaines dates
const upcomingDates = {
  whiskies: [
    { date: "Vendredi 19 septembre 2025", places: 2 },
    { date: "Vendredi 3 octobre 2025", places: 5 },
    { date: "Vendredi novembre 2025", places: 10 },
  ],
  rhums: [
    { date: "Vendredi 17 octobre 2025", places: 8 },
    { date: "Vendredi 21 novembre 2025", places: 9 },
  ],
};

export default function DegustationsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary/10 via-gold/10 to-gold-light/20 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              Événements & Découvertes
            </Badge>
            <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Dégustations à La Rochelle
            </h1>
            <p className="text-slate mx-auto mb-8 max-w-3xl text-lg md:text-xl">
              Rejoignez Fabrice RABOTEAU pour des soirées conviviales de dégustation. Tours du
              Monde, Casino du Vin ou événements privés : découvrez l&apos;univers des vins et
              spiritueux dans une ambiance chaleureuse et pédagogique.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="text-gold h-5 w-5" />
                <span>2 heures (20h - 22h)</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-gold h-5 w-5" />
                <span>Groupe convivial</span>
              </div>
              <div className="flex items-center gap-2">
                <Wine className="text-gold h-5 w-5" />
                <span>5 à 7 références</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Formules */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Nos Formules de Dégustation
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Choisissez la formule qui vous correspond : Tours du Monde guidés ou Casino du Vin
              ludique
            </p>
          </div>

          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tastingFormulas.map((formula) => (
              <Card
                key={formula.id}
                className="hover:border-bordeaux-primary group overflow-hidden border-2 transition-all hover:shadow-xl"
              >
                <CardHeader className="from-bordeaux-primary/5 to-gold/5 bg-gradient-to-br">
                  <div
                    className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${formula.color}`}
                  >
                    <formula.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-center text-xl">{formula.title}</CardTitle>
                  <CardDescription className="text-center text-sm">
                    {formula.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="mb-6 text-center">
                    <div className="text-gold mb-2 text-4xl font-bold">{formula.price}</div>
                    <div className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
                      <Clock className="h-4 w-4" />
                      <span>{formula.duration}</span>
                      <span>•</span>
                      <span>{formula.time}</span>
                    </div>
                  </div>
                  <ul className="mb-6 space-y-2">
                    {formula.included.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="text-bordeaux-primary mt-0.5 h-4 w-4 flex-shrink-0" />
                        <span className="text-slate text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <a href="#dates">Voir les dates</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="from-gold-light/20 to-bordeaux-primary/5 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Tarifs Tour du Monde
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Forfaits adaptés selon le nombre de participants (Whiskies & Rhums)
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
            {pricing.map((option, index) => (
              <Card
                key={index}
                className="hover:border-gold border-2 transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <CardTitle className="text-center text-xl">{option.people}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-gold mb-4 text-center text-4xl font-bold">
                    {option.price}
                  </div>
                  <Button asChild className="w-full" variant="outline">
                    <a href="#dates">Réserver</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Calendrier interactif */}
      <section id="dates" className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <CalendarDays className="text-bordeaux-primary mx-auto mb-4 h-12 w-12" />
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Réservez votre Dégustation
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Sélectionnez une date dans le calendrier pour voir les détails et réserver votre place
            </p>
          </div>

          <TastingCalendar />

          {/* Instructions de réservation */}
          <div className="mx-auto mt-12 max-w-4xl">
            <Card className="border-bordeaux-primary/20 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Comment réserver ?</CardTitle>
                <CardDescription>
                  Suivez ces étapes simples pour réserver votre place
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="from-bordeaux-primary/5 to-gold/5 rounded-lg bg-gradient-to-br p-4">
                  <h4 className="text-charcoal mb-2 font-semibold">1. Sélectionnez une date</h4>
                  <p className="text-slate text-sm">
                    Cliquez sur une date en surbrillance dans le calendrier pour voir les détails de
                    la dégustation.
                  </p>
                </div>
                <div className="from-bordeaux-primary/5 to-gold/5 rounded-lg bg-gradient-to-br p-4">
                  <h4 className="text-charcoal mb-2 font-semibold">2. Réservez votre place</h4>
                  <p className="text-slate text-sm">
                    Cliquez sur &quot;Réserver cette dégustation&quot; et vous serez redirigé vers
                    la page de paiement.
                  </p>
                </div>
                <div className="from-bordeaux-primary/5 to-gold/5 rounded-lg bg-gradient-to-br p-4">
                  <h4 className="text-charcoal mb-2 font-semibold">
                    3. Recevez votre confirmation
                  </h4>
                  <p className="text-slate text-sm">
                    Après le paiement, vous recevrez un email de confirmation avec tous les détails.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* L'expérience dégustation */}
      <section className="from-gold-light/20 to-bordeaux-primary/5 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
                L&apos;expérience dégustation
              </h2>
              <p className="text-slate mx-auto max-w-2xl text-lg">
                Des soirées conviviales animées par Fabrice RABOTEAU, caviste passionné
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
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
                        5 références sélectionnées avec soin par Fabrice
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

              <Card className="border-2">
                <CardHeader>
                  <Users className="text-bordeaux-primary mb-4 h-10 w-10" />
                  <CardTitle className="text-2xl">Informations pratiques</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Durée</h4>
                      <p className="text-slate text-sm">
                        Environ 2 heures de dégustation et d&apos;échanges
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Groupes restreints</h4>
                      <p className="text-slate text-sm">
                        Nombre limité de places pour favoriser les échanges
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Euro className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <h4 className="text-charcoal mb-1 font-semibold">Tarif inclus</h4>
                      <p className="text-slate text-sm">
                        Dégustation complète, assiette accompagnement et livret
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

      {/* Conditions */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <Card className="border-bordeaux-primary/20 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Conditions & Informations pratiques</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-charcoal mb-3 flex items-center gap-2 font-semibold">
                    <Check className="text-success h-5 w-5" />
                    Disponibilité
                  </h4>
                  <ul className="text-slate ml-7 space-y-1">
                    <li>Dégustations disponibles toute l&apos;année</li>
                    <li>
                      <strong>Sauf juillet et août</strong> (période de fermeture)
                    </li>
                    <li>Horaires : 20h - 22h</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-charcoal mb-3 flex items-center gap-2 font-semibold">
                    <Check className="text-success h-5 w-5" />
                    Réservation & Achat
                  </h4>
                  <ul className="text-slate ml-7 space-y-1">
                    <li>Achat possible en ligne ou en boutique</li>
                    <li>Consultez le calendrier ci-dessus pour les dates disponibles</li>
                    <li>Réservation obligatoire via le système de paiement en ligne</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-charcoal mb-3 flex items-center gap-2 font-semibold">
                    <X className="text-warning h-5 w-5" />
                    Annulation
                  </h4>
                  <ul className="text-slate ml-7 space-y-1">
                    <li>
                      Annulation possible avec <strong>préavis de 72 heures</strong>
                    </li>
                    <li>
                      En cas d&apos;absence sans annulation : transformation en avoir de 47€ pour
                      achat en boutique
                    </li>
                  </ul>
                </div>

                <div className="from-bordeaux-primary/10 to-gold/10 mt-6 rounded-lg bg-gradient-to-br p-4">
                  <p className="text-sm">
                    <strong>Questions ?</strong> Contactez Fabrice au{" "}
                    <a href="tel:0546453868" className="text-bordeaux-primary hover:underline">
                      05 46 45 38 68
                    </a>{" "}
                    ou par email{" "}
                    <a
                      href="mailto:20@cavemarli.com"
                      className="text-bordeaux-primary hover:underline"
                    >
                      20@cavemarli.com
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Événements privés */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-16 text-white md:py-20">
        <div className="container">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <Users className="mx-auto mb-4 h-16 w-16" />
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Événements Privés</h2>
              <p className="text-lg text-white/90">
                Organisez une dégustation sur mesure pour votre groupe, entreprise ou événement
                spécial
              </p>
            </div>

            <div className="mb-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
                <h4 className="mb-3 text-xl font-semibold">Formules entreprise</h4>
                <ul className="space-y-2 text-sm text-white/90">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Team building & séminaires</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Événements clients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Comités d&apos;entreprise</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
                <h4 className="mb-3 text-xl font-semibold">Événements particuliers</h4>
                <ul className="space-y-2 text-sm text-white/90">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Enterrements de vie de jeune fille/garçon</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Anniversaires & célébrations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Soirées entre amis</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <div className="mb-6">
                <p className="text-white/90">
                  Fabrice adapte le contenu et le format selon vos envies et votre niveau
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">
                    Demander un devis
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <a href="tel:0546453868">Appeler le 05 46 45 38 68</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warning Section */}
      <section className="bg-gradient-to-br from-stone-50 to-stone-100 py-8">
        <div className="container">
          <p className="text-muted-foreground text-center text-sm">
            L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec modération.
          </p>
        </div>
      </section>
    </div>
  );
}
