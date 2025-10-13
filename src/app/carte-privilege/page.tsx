import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Carte Privilège Marli | Cave Marli",
  description:
    "Rejoignez le programme de fidélité Cave Marli et profitez de remises exclusives, invitations aux dégustations, coffrets cadeaux offerts et historique de vos achats.",
};

const benefits = [
  {
    title: "1 Chèque de remise de 10%",
    description: "(non cumulable avec autres offres) pour vous remercier de votre inscription",
  },
  {
    title: "Remise de 5% sur achat au Carton",
    description: "(6 bout)",
  },
  {
    title: "Remise de 10% toute l'année",
    description: "sur Champagne Haton Classic (ou équivalent)",
  },
  {
    title: "Remises exclusives tous les mois",
    description: "sur les coups de cœur !",
  },
  {
    title: "Invitation aux Dégustations en cave",
    description: "Participez à nos événements exclusifs",
  },
  {
    title: "Coffrets Cadeaux offerts",
    description: "Recevez des cadeaux privilèges",
  },
  {
    title: "Historique de vos achats",
    description: "Suivez vos achats et vos points facilement",
  },
];

export default function CartePrivilegePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary/10 via-gold/10 to-gold-light/20 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              Programme de Fidélité
            </Badge>
            <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              CARTE PRIVILEGE Cave Marli
            </h1>
            <p className="text-slate mx-auto mb-8 max-w-3xl text-lg md:text-xl">
              Rejoignez notre programme de fidélité et profitez d&apos;avantages exclusifs : remises
              permanentes, invitations aux dégustations, coffrets cadeaux et bien plus encore.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <Link href="/contact">
                  <CreditCard className="h-5 w-5" />
                  Inscription - Cliquez ici
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Les avantages de votre Carte Privilège
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              7 avantages exclusifs pour récompenser votre fidélité
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="hover:border-bordeaux-primary border-2 transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-4 flex items-start gap-3">
                    <Check className="text-bordeaux-primary mt-1 h-6 w-6 flex-shrink-0" />
                    <div>
                      <CardTitle className="mb-2 text-lg">{benefit.title}</CardTitle>
                      <p className="text-slate text-sm">{benefit.description}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Get Card */}
      <section className="from-gold-light/20 to-bordeaux-primary/5 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border-2 bg-white shadow-lg">
            <div className="p-8 md:p-12">
              <div className="mb-8 flex items-center gap-4">
                <div className="from-bordeaux-primary to-bordeaux-dark flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br">
                  <CreditCard className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-charcoal text-3xl font-bold md:text-4xl">
                    Comment obtenir votre carte ?
                  </h2>
                  <p className="text-slate text-lg">Gratuit et sans engagement</p>
                </div>
              </div>

              <div className="mb-8 space-y-6">
                <div className="from-bordeaux-primary/10 to-gold/10 rounded-xl bg-gradient-to-br p-6">
                  <h3 className="text-charcoal mb-3 text-xl font-semibold">En boutique</h3>
                  <p className="text-slate mb-4">
                    Rendez-vous directement à la Cave Marli, Fabrice vous inscrira immédiatement et
                    vous repartirez avec votre carte physique.
                  </p>
                  <div className="text-slate text-sm">
                    <p className="font-semibold">Cave Marli</p>
                    <p>108 Avenue Jean Guiton, 17000 La Rochelle</p>
                    <p className="mt-2">Mar-Ven: 9h30-12h30 & 15h30-20h</p>
                    <p>Sam: 9h30-13h & 15h30-20h</p>
                  </div>
                </div>

                <div className="from-bordeaux-primary/10 to-gold/10 rounded-xl bg-gradient-to-br p-6">
                  <h3 className="text-charcoal mb-3 text-xl font-semibold">En ligne</h3>
                  <p className="text-slate mb-4">
                    Cliquez sur le bouton ci-dessous pour remplir le formulaire d&apos;inscription.
                    Vous pourrez récupérer votre carte lors de votre prochaine visite ou de votre
                    prochaine commande.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Inscription - Merci de cliquez ici
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:0546453868">Appeler le 05 46 45 38 68</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-16 text-white md:py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <CreditCard className="mx-auto mb-6 h-16 w-16" />
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Rejoignez le programme privilège
            </h2>
            <p className="mb-8 text-lg text-white/90">
              Commencez dès aujourd&apos;hui à profiter de vos avantages exclusifs : remises,
              dégustations, cadeaux et bien plus encore.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                <CreditCard className="mr-2 h-5 w-5" />
                Obtenir ma carte maintenant
              </Link>
            </Button>
            <p className="mt-6 text-sm text-white/80">
              Gratuit • Sans engagement • Avantages immédiats
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
