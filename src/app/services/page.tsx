import type { Metadata } from "next";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Gift, Wine, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Services+ | Cave Marli",
  description:
    "Découvrez nos services : livraison gratuite ou express, emballage cadeau, service de refroidissement et point relais UPS. Cave Marli à La Rochelle.",
};

const services = [
  {
    icon: Truck,
    title: "Livraison",
    description: "Profitez de nos services de livraison pour recevoir vos vins et spiritueux",
    details: [
      {
        subtitle: "Livraison locale (La Rochelle)",
        items: [
          "Livraison gratuite sous 48h pour les achats supérieurs à 70€",
          "Livraison express en 2h : 10€ du mardi au samedi",
        ],
      },
      {
        subtitle: "France & Europe",
        items: ["Livraison à discuter en boutique selon destination"],
      },
    ],
  },
  {
    icon: Gift,
    title: "Emballage Cadeau",
    description: "Offrez vos bouteilles dans un emballage soigné et élégant",
    details: [
      {
        subtitle: "Service d'emballage personnalisé",
        items: [
          "Sélection des bouteilles par téléphone au 05.46.45.38.68",
          "Emballage cadeau soigné inclus",
          "Possibilité d'ajouter un message personnalisé",
          "Paiement à distance accepté",
          "Envoi direct au destinataire de votre choix",
        ],
      },
    ],
  },
  {
    icon: Wine,
    title: "Service de Refroidissement",
    description: "Vos bouteilles toujours prêtes à être dégustées",
    details: [
      {
        subtitle: "Refroidissement gratuit",
        items: [
          "Vins et champagnes toujours disponibles bien frais",
          "Service gratuit pour toutes vos bouteilles",
          "Idéal pour les apéritifs improvisés",
          "Demandez une glacière sans frais supplémentaires",
        ],
      },
    ],
  },
  {
    icon: Package,
    title: "Point Relais UPS",
    description: "Envoyez et recevez vos colis facilement",
    details: [
      {
        subtitle: "Service UPS Relay Point",
        items: [
          "Point relais UPS disponible à la boutique",
          "Dépôt et retrait de colis aux horaires d'ouverture",
          "Service pratique pour tous vos envois",
        ],
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0">
          <Image
            src="/images/pages/services-bg.jpg"
            alt="Services Cave Marli"
            fill
            priority
            className="object-cover opacity-15"
            quality={85}
          />
          <div className="from-bordeaux-primary/20 via-gold/20 to-gold-light/30 absolute inset-0 bg-gradient-to-br" />
        </div>
        <div className="relative z-10 container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              Nos Services
            </Badge>
            <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Services+
            </h1>
            <p className="text-slate mx-auto mb-8 max-w-3xl text-lg md:text-xl">
              La Cave Marli vous propose des services complémentaires pour faciliter vos achats et
              sublimer vos moments de dégustation.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-6xl space-y-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover:border-bordeaux-primary border-2 transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="from-bordeaux-primary to-bordeaux-dark flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br">
                      <service.icon className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{service.title}</CardTitle>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {service.details.map((detail, detailIndex) => (
                      <div key={detailIndex}>
                        <h4 className="text-charcoal mb-3 text-lg font-semibold">
                          {detail.subtitle}
                        </h4>
                        <ul className="text-slate space-y-2">
                          {detail.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start gap-2">
                              <span className="text-bordeaux-primary mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-current" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="from-bordeaux-primary to-bordeaux-dark bg-gradient-to-br py-16 text-white md:py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Une question sur nos services ?</h2>
            <p className="mb-8 text-lg text-white/90">
              N&apos;hésitez pas à nous contacter pour plus d&apos;informations sur nos services ou
              pour toute demande particulière.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:0546453868"
                className="text-bordeaux-primary inline-flex items-center justify-center gap-2 rounded-md bg-white px-8 py-3 text-sm font-medium shadow transition-colors hover:bg-gray-100"
              >
                Appelez-nous : 05 46 45 38 68
              </a>
              <a
                href="mailto:20@cavemarli.com"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 px-8 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Envoyez un email
              </a>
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
