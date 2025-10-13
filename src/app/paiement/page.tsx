import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Gift, Users, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Paiement en ligne | Cave Marli",
  description:
    "Achetez vos dégustations et bons cadeaux en ligne via PayPal. Réservez vos places pour les Tours du Monde des Whiskies et Rhums.",
};

const tastingOptions = [
  {
    name: "1 dégustation",
    price: "49,50€",
    description: "Une séance de dégustation (Rhum, Whisky ou Gin)",
  },
  {
    name: "2 dégustations",
    price: "94,00€",
    description: "Deux séances de dégustation au choix",
  },
  {
    name: "3 dégustations",
    price: "141,00€",
    description: "Trois séances de dégustation au choix",
  },
];

const giftOptions = [
  {
    name: "Bon cadeau 30€",
    price: "30,00€",
    description: "À utiliser pour tout achat en boutique",
  },
  {
    name: "Bon cadeau 50€",
    price: "50,00€",
    description: "À utiliser pour tout achat en boutique",
  },
];

const accompanyingPerson = {
  name: "Personne accompagnante",
  price: "25,00€",
  description: "Pour accompagner lors d'une dégustation",
};

export default function PaiementPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary/10 via-gold/10 to-gold-light/20 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              Paiement sécurisé
            </Badge>
            <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Paiement en ligne €€€€
            </h1>
            <p className="text-slate mx-auto mb-8 max-w-3xl text-lg md:text-xl">
              Achetez vos dégustations et bons cadeaux en ligne de manière simple et sécurisée via
              PayPal.
            </p>
          </div>
        </div>
      </section>

      {/* Tasting Packages Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Forfaits Dégustations
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Réservez vos places pour les dégustations Tour du Monde des Whiskies, Rhums ou Gins
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {tastingOptions.map((option, index) => (
              <Card
                key={index}
                className="hover:border-bordeaux-primary border-2 transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="from-bordeaux-primary to-bordeaux-dark mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br">
                    <CreditCard className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{option.name}</CardTitle>
                  <CardDescription className="text-base">{option.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="text-bordeaux-primary mb-2 text-3xl font-bold">
                      {option.price}
                    </div>
                    <ul className="text-slate space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <Check className="text-bordeaux-primary mt-0.5 h-4 w-4 flex-shrink-0" />
                        <span>2 heures de dégustation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="text-bordeaux-primary mt-0.5 h-4 w-4 flex-shrink-0" />
                        <span>5 dégustations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="text-bordeaux-primary mt-0.5 h-4 w-4 flex-shrink-0" />
                        <span>Assiette charcuterie & fromage</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="text-bordeaux-primary mt-0.5 h-4 w-4 flex-shrink-0" />
                        <span>Livret de production</span>
                      </li>
                    </ul>
                  </div>
                  <Button className="w-full" variant="outline">
                    Acheter avec PayPal
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Accompanying Person */}
          <div className="mx-auto mt-8 max-w-2xl">
            <Card className="border-gold/30 border-2">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="from-gold to-gold-dark flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{accompanyingPerson.name}</CardTitle>
                    <CardDescription>{accompanyingPerson.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-gold text-2xl font-bold">{accompanyingPerson.price}</div>
                  <Button variant="outline">Acheter avec PayPal</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Gift Cards Section */}
      <section className="from-gold-light/20 to-bordeaux-primary/5 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">Bons Cadeaux</h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Offrez un bon cadeau à utiliser pour tout achat en boutique
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {giftOptions.map((option, index) => (
              <Card
                key={index}
                className="hover:border-gold border-2 transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="from-gold to-gold-dark mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br">
                    <Gift className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{option.name}</CardTitle>
                  <CardDescription className="text-base">{option.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="text-gold text-3xl font-bold">{option.price}</div>
                  </div>
                  <Button className="w-full" variant="outline">
                    Acheter avec PayPal
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Info */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <Card className="border-bordeaux-primary/20 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Informations importantes</CardTitle>
              </CardHeader>
              <CardContent className="text-slate space-y-4">
                <div>
                  <h4 className="text-charcoal mb-2 font-semibold">Après votre paiement</h4>
                  <p>
                    Une fois votre paiement effectué via PayPal, vous devrez remplir un formulaire
                    avec vos coordonnées (nom, adresse, email, téléphone) et sélectionner vos
                    préférences de dégustation.
                  </p>
                </div>
                <div>
                  <h4 className="text-charcoal mb-2 font-semibold">Confirmation</h4>
                  <p>
                    Vous recevrez une confirmation par email avec les détails de votre réservation.
                    Consultez le calendrier pour choisir vos dates de dégustation.
                  </p>
                </div>
                <div>
                  <h4 className="text-charcoal mb-2 font-semibold">Conditions</h4>
                  <ul className="list-inside list-disc space-y-1">
                    <li>Dégustations disponibles toute l&apos;année sauf juillet et août</li>
                    <li>Annulation possible avec préavis de 72 heures</li>
                    <li>
                      En cas d&apos;absence, le billet se transforme en avoir de 47€ pour achat en
                      boutique
                    </li>
                  </ul>
                </div>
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
