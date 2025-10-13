import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Cave Marli",
  description:
    "Contactez Cave Marli à La Rochelle. Téléphone: 05 46 45 38 68. Adresse: 108 Avenue Jean GUITON, 17000 La Rochelle. Horaires d'ouverture et formulaire de contact.",
  openGraph: {
    title: "Contact | Cave Marli",
    description:
      "Contactez votre caviste à La Rochelle. Conseils personnalisés, réservations de dégustations.",
    url: "https://www.cavemarli.eu/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="relative">
      {/* Background Hero */}
      <section className="relative overflow-hidden py-20 text-white md:py-32">
        <div className="absolute inset-0">
          <Image
            src="/images/pages/contact-bg.jpg"
            alt="Contactez Cave Marli"
            fill
            priority
            className="object-cover"
            quality={85}
          />
          <div className="from-bordeaux-primary/90 via-bordeaux-dark/85 to-charcoal/90 absolute inset-0 bg-gradient-to-br" />
        </div>

        <div className="relative z-10 container">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold md:text-6xl">Contactez-nous</h1>
            <p className="text-lg text-gray-200 md:text-xl">
              Une question, un conseil personnalisé ou une réservation ? N&apos;hésitez pas à nous
              contacter, nous serons ravis de vous répondre.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="relative z-20 container -mt-16 pb-12 md:pb-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Cave Marli</CardTitle>
                <CardDescription>Votre caviste passionné à La Rochelle depuis 2003</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Adresse</p>
                    <p className="text-muted-foreground text-sm">
                      108 Avenue Jean GUITON
                      <br />
                      17000 La Rochelle
                    </p>
                    <a
                      href="https://maps.google.com/?q=Cave+Marli+108+Avenue+Jean+GUITON+17000+La+Rochelle"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-bordeaux-primary mt-1 inline-block text-sm hover:underline"
                    >
                      Voir sur Google Maps →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <a
                      href="tel:0546453868"
                      className="text-muted-foreground hover:text-bordeaux-primary text-sm"
                    >
                      05 46 45 38 68
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="text-bordeaux-primary mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a
                      href="mailto:20@cavemarli.com"
                      className="text-muted-foreground hover:text-bordeaux-primary text-sm"
                    >
                      20@cavemarli.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Clock className="text-bordeaux-primary h-5 w-5" />
                  <CardTitle>Horaires d&apos;ouverture</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium">Mardi - Vendredi</span>
                  <div className="text-muted-foreground text-right text-sm">
                    <div>9h30 - 12h30</div>
                    <div>15h30 - 20h00</div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Samedi</span>
                  <div className="text-muted-foreground text-right text-sm">
                    <div>9h30 - 13h00</div>
                    <div>15h30 - 20h00</div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Dimanche - Lundi</span>
                  <span className="text-error text-sm font-medium">Fermé</span>
                </div>
              </CardContent>
            </Card>

            <Card className="from-bordeaux-primary/5 to-gold/5 bg-gradient-to-br">
              <CardHeader>
                <CardTitle className="text-lg">Vous préférez nous rendre visite ?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Fabrice vous accueille personnellement pour vous conseiller et vous faire
                  découvrir ses coups de cœur. Dégustations sur place possibles sur rendez-vous.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Envoyez-nous un message</CardTitle>
                <CardDescription>
                  Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs
                  délais.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
