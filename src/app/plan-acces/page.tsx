import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Plan d'accès | Cave Marli",
  description:
    "Trouvez facilement la Cave Marli à La Rochelle. 108 Avenue Jean GUITON, 17000 La Rochelle. Horaires d'ouverture et contact.",
};

export default function PlanAccesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="from-bordeaux-primary/10 via-gold/10 to-gold-light/20 bg-gradient-to-br py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Plan d&apos;accès
            </h1>
            <p className="text-slate mx-auto mb-8 max-w-3xl text-lg md:text-xl">
              Venez nous rendre visite à la Cave Marli, située au cœur de La Rochelle.
            </p>
          </div>
        </div>
      </section>

      {/* Map & Info Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            {/* Map */}
            <div className="overflow-hidden rounded-xl border-2 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2759.8!2d-1.1508!3d46.1591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDA5JzMyLjgiTiAxwrAwOScwMi45Ilc!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Plan d'accès Cave Marli"
              />
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              <Card className="hover:border-bordeaux-primary border-2 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="from-bordeaux-primary to-bordeaux-dark flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    Adresse
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate mb-4">
                    <strong>CAVE MARLI</strong>
                    <br />
                    108 Avenue Jean GUITON
                    <br />
                    17000 La Rochelle
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Cave+Marli+108+Avenue+Jean+GUITON+17000+La+Rochelle"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ouvrir dans Google Maps
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:border-bordeaux-primary border-2 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="from-bordeaux-primary to-bordeaux-dark flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    Horaires d&apos;ouverture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate space-y-2">
                    <div className="flex justify-between">
                      <span className="font-semibold">Mardi - Vendredi</span>
                      <span>09:30 - 12:30</span>
                    </div>
                    <div className="flex justify-between">
                      <span></span>
                      <span>15:30 - 20:00</span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <span className="font-semibold">Samedi</span>
                      <span>09:30 - 13:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span></span>
                      <span>15:30 - 20:00</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:border-bordeaux-primary border-2 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="from-bordeaux-primary to-bordeaux-dark flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate space-y-3">
                    <div className="flex items-center gap-3">
                      <Phone className="text-muted-foreground h-4 w-4" />
                      <a
                        href="tel:0546453868"
                        className="hover:text-bordeaux-primary transition-colors"
                      >
                        05.46.45.38.68
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="text-muted-foreground h-4 w-4" />
                      <a
                        href="mailto:20@cavemarli.com"
                        className="hover:text-bordeaux-primary transition-colors"
                      >
                        20@cavemarli.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
