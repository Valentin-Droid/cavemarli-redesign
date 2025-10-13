import type { Metadata } from "next";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wine, Heart, Award, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "La Cave | Cave Marli",
  description:
    "Découvrez l&apos;histoire de Cave Marli, caviste passionné à La Rochelle depuis 2003. Notre équipe et nos valeurs.",
};

export default function LaCavePage() {
  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 text-white md:py-32">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/pages/about-bg.jpg"
            alt="Cave Marli"
            fill
            priority
            className="object-cover"
            quality={85}
          />
          <div className="from-bordeaux-primary/85 via-bordeaux-dark/75 to-charcoal/85 absolute inset-0 bg-gradient-to-br" />
        </div>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 container">
          <div className="mx-auto max-w-4xl text-center">
            <div className="border-gold/30 bg-gold/10 mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm backdrop-blur-sm">
              <Wine className="text-gold h-4 w-4" />
              <span className="text-gold-light">Depuis 2003 à La Rochelle</span>
            </div>

            <h1 className="mb-6 text-4xl leading-tight font-bold md:text-6xl">
              Notre <span className="text-gold">Histoire</span>
            </h1>

            <p className="mb-8 text-lg text-gray-200 md:text-xl">
              Une passion pour le vin, un engagement pour l&apos;excellence, et plus de 20 ans au
              service des amateurs et connaisseurs.
            </p>
          </div>
        </div>

        <div className="from-cream absolute right-0 -bottom-1 left-0 h-16 bg-gradient-to-t to-transparent" />
      </section>

      {/* History Section */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-charcoal mb-6 text-3xl font-bold md:text-4xl">
                L&apos;histoire de Cave Marli
              </h2>
              <div className="text-slate space-y-4">
                <p className="text-lg leading-relaxed">
                  Fondée en <span className="text-bordeaux-primary font-semibold">2003</span>, Cave
                  Marli est née de la passion de{" "}
                  <span className="text-bordeaux-primary font-semibold">Fabrice RABOTEAU</span> pour
                  l&apos;univers du vin et des spiritueux.
                </p>
                <p className="text-lg leading-relaxed">
                  Ce qui a commencé comme un rêve est devenu une référence incontournable à La
                  Rochelle, avec aujourd&apos;hui plus de{" "}
                  <span className="text-bordeaux-primary font-semibold">700 références</span>{" "}
                  soigneusement sélectionnées.
                </p>
                <p className="text-lg leading-relaxed">
                  Chaque bouteille raconte une histoire, celle d&apos;un terroir, d&apos;un
                  vigneron, d&apos;une tradition. Notre mission est de vous faire découvrir ces
                  histoires et de partager notre passion avec vous.
                </p>
              </div>
            </div>

            <Card className="from-bordeaux-primary/5 to-gold/5 border-bordeaux-primary/20 bg-gradient-to-br">
              <CardHeader>
                <div className="bg-gold/10 text-gold mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full">
                  <Wine className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">Plus de 700 références</CardTitle>
                <CardDescription className="text-base">
                  Une sélection unique de vins, champagnes et spiritueux
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-slate space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">✓</span>
                    <span>Vins de toutes les régions françaises et d&apos;ailleurs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">✓</span>
                    <span>Champagnes de vignerons et grandes maisons</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">✓</span>
                    <span>Spiritueux d&apos;exception et découvertes rares</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">✓</span>
                    <span>Nouveautés et pépites dénichées régulièrement</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fabrice's Expertise */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <Card className="border-bordeaux-primary/20 order-2 md:order-1">
                <CardHeader>
                  <div className="bg-bordeaux-primary/10 text-bordeaux-primary mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full">
                    <Award className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-2xl">Expertise reconnue</CardTitle>
                  <CardDescription className="text-base">
                    Plus de 20 ans d&apos;expérience dans le monde du vin
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-slate space-y-3 text-sm">
                    <div className="bg-cream rounded-lg p-4">
                      <p className="mb-1 font-medium">Conseils personnalisés</p>
                      <p className="text-muted-foreground">
                        Que vous cherchiez un vin pour un repas, un cadeau ou simplement pour
                        découvrir, Fabrice vous guide avec passion.
                      </p>
                    </div>
                    <div className="bg-cream rounded-lg p-4">
                      <p className="mb-1 font-medium">Dégustations expertes</p>
                      <p className="text-muted-foreground">
                        Apprenez à reconnaître les arômes, comprendre les terroirs et affiner votre
                        palais lors de nos séances de dégustation.
                      </p>
                    </div>
                    <div className="bg-cream rounded-lg p-4">
                      <p className="mb-1 font-medium">Relations vignerons</p>
                      <p className="text-muted-foreground">
                        Des liens directs avec les producteurs pour vous offrir le meilleur rapport
                        qualité-prix.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="order-1 md:order-2">
                <h2 className="text-charcoal mb-6 text-3xl font-bold md:text-4xl">
                  L&apos;expertise de Fabrice
                </h2>
                <div className="text-slate space-y-4">
                  <p className="text-lg leading-relaxed">
                    Fort de plus de{" "}
                    <span className="text-bordeaux-primary font-semibold">
                      20 ans d&apos;expérience
                    </span>
                    , Fabrice a développé un savoir-faire unique dans la sélection et le conseil en
                    vins et spiritueux.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Chaque rencontre avec un client est une opportunité de partager sa passion et de
                    vous aider à trouver la bouteille parfaite, que ce soit pour accompagner un
                    plat, célébrer un moment spécial ou enrichir votre cave personnelle.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Expert en dégustation, Fabrice organise régulièrement des séances pour vous
                    faire découvrir de nouveaux horizons œnologiques et affiner votre palais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
              Notre cave en images
            </h2>
            <p className="text-slate mx-auto max-w-2xl text-lg">
              Découvrez notre espace, notre sélection et l&apos;ambiance chaleureuse de notre cave
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/gallery/wine-cellar-1.jpg"
                alt="Cave Marli - Intérieur"
                fill
                className="object-cover transition-transform hover:scale-105"
              />
            </div>
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/gallery/wine-cellar-2.jpg"
                alt="Cave Marli - Sélection de vins"
                fill
                className="object-cover transition-transform hover:scale-105"
              />
            </div>
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/gallery/wine-cellar-3.jpg"
                alt="Cave Marli - Bouteilles"
                fill
                className="object-cover transition-transform hover:scale-105"
              />
            </div>
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/gallery/wine-cellar-4.jpg"
                alt="Cave Marli - Cave climatisée"
                fill
                className="object-cover transition-transform hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Shop */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">Notre boutique</h2>
              <p className="text-slate mx-auto max-w-2xl text-lg">
                Un espace dédié à la découverte et à la conservation optimale de nos sélections
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-bordeaux-primary/20">
                <CardHeader>
                  <div className="bg-bordeaux-primary/10 text-bordeaux-primary mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full">
                    <Wine className="h-6 w-6" />
                  </div>
                  <CardTitle>Cave climatisée</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Toutes nos bouteilles sont conservées dans des conditions optimales de
                    température et d&apos;hygrométrie pour préserver leurs qualités.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-bordeaux-primary/20">
                <CardHeader>
                  <div className="bg-gold/10 text-gold mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full">
                    <Award className="h-6 w-6" />
                  </div>
                  <CardTitle>Sélection rigoureuse</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    La qualité prime sur la quantité. Chaque référence est testée et approuvée par
                    Fabrice avant d&apos;intégrer notre catalogue.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-bordeaux-primary/20">
                <CardHeader>
                  <div className="bg-bordeaux-primary/10 text-bordeaux-primary mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <CardTitle>Présence locale</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Ancrés dans le tissu local de La Rochelle, nous sommes fiers de servir notre
                    communauté depuis plus de 20 ans.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">Nos valeurs</h2>
              <p className="text-slate mx-auto max-w-2xl text-lg">
                Les principes qui guident notre travail au quotidien
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Card className="from-bordeaux-primary/5 border-bordeaux-primary/20 bg-gradient-to-br to-transparent">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Heart className="text-bordeaux-primary h-8 w-8" />
                    <CardTitle className="text-xl">Passion</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate">
                    Le vin n&apos;est pas qu&apos;un produit, c&apos;est une passion qui se vit et
                    se partage. Chaque bouteille a son histoire et nous prenons plaisir à vous la
                    raconter.
                  </p>
                </CardContent>
              </Card>

              <Card className="from-gold/5 border-gold/20 bg-gradient-to-br to-transparent">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Award className="text-gold h-8 w-8" />
                    <CardTitle className="text-xl">Authenticité</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate">
                    Nous privilégions les producteurs authentiques qui respectent leur terroir et
                    leurs traditions. Pas de marketing superflu, juste de vrais vins de qualité.
                  </p>
                </CardContent>
              </Card>

              <Card className="from-bordeaux-primary/5 border-bordeaux-primary/20 bg-gradient-to-br to-transparent">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Wine className="text-bordeaux-primary h-8 w-8" />
                    <CardTitle className="text-xl">Transmission</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate">
                    Partager nos connaissances et accompagner votre découverte du monde du vin est
                    au cœur de notre métier. Nous prenons le temps de vous conseiller.
                  </p>
                </CardContent>
              </Card>

              <Card className="from-gold/5 border-gold/20 bg-gradient-to-br to-transparent">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Heart className="text-gold h-8 w-8" />
                    <CardTitle className="text-xl">Soutien aux petits producteurs</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate">
                    Nous mettons en avant les vignerons indépendants et les petites maisons qui
                    produisent des vins d&apos;exception avec amour et respect de leur terre.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="from-bordeaux-primary via-bordeaux-dark to-charcoal bg-gradient-to-br py-16 text-white md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Venez nous rendre visite</h2>
            <p className="mb-8 text-lg text-gray-200">
              Rien ne vaut une rencontre pour découvrir nos vins et partager un moment convivial
            </p>

            <div className="mb-8 rounded-lg border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="text-left">
                  <div className="mb-2 flex items-start gap-3">
                    <MapPin className="text-gold mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <p className="mb-1 font-semibold">Adresse</p>
                      <p className="text-sm text-gray-200">
                        108 Avenue Jean GUITON
                        <br />
                        17000 La Rochelle
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-left">
                  <div className="mb-2 flex items-start gap-3">
                    <Clock className="text-gold mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <p className="mb-1 font-semibold">Horaires</p>
                      <p className="text-sm text-gray-200">
                        Mar-Ven: 9h30-12h30 & 15h30-20h
                        <br />
                        Sam: 9h30-13h & 15h30-20h
                        <br />
                        Dim-Lun: Fermé
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <Link href="/contact">
                  <MapPin className="mr-2 h-5 w-5" />
                  Nous contacter
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 sm:w-auto"
              >
                <Link href="/degustations">
                  <Wine className="mr-2 h-5 w-5" />
                  Réserver une dégustation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
