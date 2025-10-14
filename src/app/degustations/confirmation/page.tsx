/**
 * Booking confirmation page after successful payment
 */

import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Calendar, Mail, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Réservation confirmée | Cave Marli",
  description: "Votre réservation a été confirmée avec succès",
};

export default function ConfirmationPage(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  { searchParams: _searchParams }: { searchParams: Promise<{ session_id?: string; free?: string }> }
) {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto max-w-3xl px-4">
        {/* Success Icon */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Réservation confirmée !</h1>
          <p className="text-lg text-gray-600">
            Merci pour votre réservation. Nous avons hâte de vous accueillir.
          </p>
        </div>

        {/* Confirmation Card */}
        <Card className="mb-8 border-2">
          <CardHeader className="from-bordeaux-primary/5 to-gold/5 bg-gradient-to-br">
            <CardTitle className="text-2xl">Confirmation envoyée</CardTitle>
            <CardDescription>Vérifiez votre boîte email pour tous les détails</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg bg-blue-50 p-4">
                <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">Email de confirmation</h3>
                  <p className="text-sm text-gray-600">
                    Un email de confirmation contenant tous les détails de votre réservation vous a
                    été envoyé. Si vous ne le trouvez pas, vérifiez vos spams.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg bg-amber-50 p-4">
                <Calendar className="mt-1 h-5 w-5 flex-shrink-0 text-amber-600" />
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">Prochaines étapes</h3>
                  <ul className="list-inside list-disc space-y-1 text-sm text-gray-600">
                    <li>Conservez votre numéro de réservation</li>
                    <li>Arrivez 10 minutes avant le début</li>
                    <li>Présentez votre confirmation à l&apos;entrée</li>
                  </ul>
                </div>
              </div>

              <div className="border-bordeaux-primary/20 from-bordeaux-primary/5 to-gold/5 rounded-lg border-2 bg-gradient-to-br p-4">
                <h3 className="mb-3 font-semibold text-gray-900">Informations importantes</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-bordeaux-primary">•</span>
                    <span>
                      En cas d&apos;empêchement, contactez-nous au moins 72h à l&apos;avance pour
                      une annulation
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-bordeaux-primary">•</span>
                    <span>
                      Vous bénéficierez d&apos;une remise de 10% sur vos achats le soir même
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-bordeaux-primary">•</span>
                    <span>
                      L&apos;assiette charcuterie & fromage ainsi que le livret de production sont
                      inclus
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Retour à l&apos;accueil
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/degustations">
              <Calendar className="mr-2 h-5 w-5" />
              Voir les dégustations
            </Link>
          </Button>
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <p className="mb-2 text-sm text-gray-600">Une question sur votre réservation ?</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <a href="tel:0546453868" className="text-bordeaux-primary hover:underline">
              📞 05 46 45 38 68
            </a>
            <span className="text-gray-400">•</span>
            <a href="mailto:20@cavemarli.com" className="text-bordeaux-primary hover:underline">
              📧 20@cavemarli.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
