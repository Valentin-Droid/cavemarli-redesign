import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, CreditCard, Calendar, ArrowRight, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Réservations & Tarifs | Cave Marli",
  description:
    "Découvrez nos forfaits de dégustations et réservez votre place en ligne. Paiement sécurisé par Stripe.",
};

const pricingInfo = [
  {
    name: "Tarif par personne",
    price: "49,50€",
    description: "Tour du Monde des Whiskies ou Rhums",
    features: [
      "2 heures de dégustation",
      "5 références sélectionnées",
      "Assiette charcuterie & fromage",
      "Livret de production",
      "Remise de 10% le soir même",
    ],
  },
];

export default function PaiementPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary/10 via-gold/10 to-gold-light/20 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              Réservation en ligne
            </Badge>
            <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Réservations & Tarifs
            </h1>
            <p className="text-slate mx-auto mb-8 max-w-3xl text-lg md:text-xl">
              Découvrez nos forfaits de dégustations et réservez votre place en toute simplicité.
              Paiement 100% sécurisé par Stripe.
            </p>
            <Button asChild size="lg" className="gap-2">
              <Link href="/degustations">
                <Calendar className="h-5 w-5" />
                Voir les dates et réserver
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">Nos Tarifs</h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Un tarif unique pour une expérience complète et conviviale
            </p>
          </div>

          <div className="mx-auto max-w-2xl">
            {pricingInfo.map((item, index) => (
              <Card
                key={index}
                className="border-bordeaux-primary/20 border-2 shadow-lg"
              >
                <CardHeader className="from-bordeaux-primary/5 to-gold/5 bg-gradient-to-br">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="from-bordeaux-primary to-bordeaux-dark flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br">
                      <CreditCard className="h-7 w-7 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-gold text-4xl font-bold">{item.price}</div>
                      <div className="text-muted-foreground text-sm">par personne</div>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{item.name}</CardTitle>
                  <CardDescription className="text-base">{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <h3 className="mb-4 font-semibold text-gray-900">Ce qui est inclus :</h3>
                  <ul className="mb-6 space-y-3">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="text-bordeaux-primary mt-0.5 h-5 w-5 flex-shrink-0" />
                        <span className="text-slate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full" size="lg">
                    <Link href="/degustations">
                      Choisir une date
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="from-gray-50 to-gray-100 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="text-charcoal mb-4 text-3xl font-bold">Comment ça marche ?</h2>
              <p className="text-slate text-lg">
                Réservez votre dégustation en quelques clics
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardContent className="pt-6">
                  <div className="from-bordeaux-primary to-bordeaux-dark mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">1. Choisissez une date</h3>
                  <p className="text-muted-foreground text-sm">
                    Consultez le calendrier et sélectionnez la date qui vous convient
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="from-gold to-gold-dark mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br">
                    <CreditCard className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">2. Payez en ligne</h3>
                  <p className="text-muted-foreground text-sm">
                    Paiement 100% sécurisé par carte bancaire via Stripe
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="from-bordeaux-primary to-bordeaux-dark mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br">
                    <Check className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">3. Recevez votre confirmation</h3>
                  <p className="text-muted-foreground text-sm">
                    Email de confirmation immédiat avec tous les détails
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Important Info */}
            <Card className="border-bordeaux-primary/20 mt-8 border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="text-bordeaux-primary h-5 w-5" />
                  Informations importantes
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate space-y-3">
                <ul className="list-inside list-disc space-y-2">
                  <li>Dégustations disponibles toute l&apos;année sauf juillet et août</li>
                  <li>Annulation possible avec préavis de 72 heures</li>
                  <li>Confirmation envoyée par email immédiatement après le paiement</li>
                  <li>Paiement sécurisé par Stripe (carte bancaire, Apple Pay, Google Pay)</li>
                </ul>
                <div className="from-bordeaux-primary/10 to-gold/10 mt-6 rounded-lg bg-gradient-to-br p-4">
                  <p className="text-sm">
                    <strong>Besoin d&apos;aide ?</strong> Contactez-nous au{" "}
                    <a href="tel:0546453868" className="text-bordeaux-primary hover:underline">
                      05 46 45 38 68
                    </a>{" "}
                    ou par email à{" "}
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
