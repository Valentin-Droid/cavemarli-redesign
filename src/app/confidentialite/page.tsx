import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | Cave Marli",
  description:
    "Politique de confidentialité et protection des données personnelles de Cave Marli. Informations RGPD et gestion de vos données.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ConfidentialitePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-center text-4xl font-bold">Politique de Confidentialité</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Introduction</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Cave Marli accorde une grande importance à la protection de vos données personnelles.
              La présente politique de confidentialité a pour but de vous informer sur la manière
              dont nous collectons, utilisons et protégeons vos données conformément au Règlement
              Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés.
            </p>
            <p>
              <strong>Responsable du traitement :</strong> Cave Marli, représentée par Fabrice
              RABOTEAU, 108 Avenue Jean GUITON, 17000 La Rochelle.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Données personnelles collectées</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Nous collectons les données personnelles que vous nous fournissez volontairement dans
              les cas suivants :
            </p>

            <div className="ml-4 space-y-3">
              <div>
                <h3 className="mb-2 font-semibold">Formulaire de contact</h3>
                <ul className="ml-6 list-disc space-y-1">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Numéro de téléphone (optionnel)</li>
                  <li>Message</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Inscription à la newsletter</h3>
                <ul className="ml-6 list-disc space-y-1">
                  <li>Adresse email</li>
                  <li>Nom et prénom (optionnel)</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Données de navigation</h3>
                <ul className="ml-6 list-disc space-y-1">
                  <li>Adresse IP</li>
                  <li>Type de navigateur</li>
                  <li>Pages visitées</li>
                  <li>Durée de visite</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Finalités du traitement</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-3">
              Vos données personnelles sont collectées pour les finalités suivantes :
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Répondre à vos demandes de contact et de renseignements</li>
              <li>Vous informer de nos actualités, événements et promotions (newsletter)</li>
              <li>Améliorer votre expérience utilisateur sur notre site</li>
              <li>Réaliser des statistiques de fréquentation anonymes</li>
              <li>Respecter nos obligations légales et réglementaires</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Base légale du traitement</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-3">Le traitement de vos données repose sur :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Votre consentement :</strong> pour l&apos;inscription à la newsletter et
                l&apos;utilisation de cookies non essentiels
              </li>
              <li>
                <strong>L&apos;exécution d&apos;un contrat :</strong> pour traiter vos demandes de
                contact et répondre à vos questions
              </li>
              <li>
                <strong>Notre intérêt légitime :</strong> pour améliorer nos services et assurer la
                sécurité de notre site
              </li>
              <li>
                <strong>Une obligation légale :</strong> pour respecter nos obligations comptables
                et fiscales
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Durée de conservation</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-3">Vos données sont conservées pendant les durées suivantes :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Formulaire de contact :</strong> 3 ans à compter de notre dernier échange
              </li>
              <li>
                <strong>Newsletter :</strong> jusqu&apos;à votre désinscription ou 3 ans
                d&apos;inactivité
              </li>
              <li>
                <strong>Données de navigation :</strong> 13 mois maximum (cookies)
              </li>
              <li>
                <strong>Données comptables :</strong> 10 ans conformément aux obligations légales
              </li>
            </ul>
            <p className="mt-4">
              À l&apos;issue de ces durées, vos données sont supprimées ou anonymisées.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Destinataires des données</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Vos données personnelles sont destinées exclusivement à :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Cave Marli et ses collaborateurs habilités</li>
              <li>
                Nos prestataires techniques (hébergement, emailing) dans le cadre strict de leurs
                missions
              </li>
            </ul>
            <p className="mt-4">
              Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers à
              des fins commerciales.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Vos droits</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits
              suivants sur vos données personnelles :
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Droit d&apos;accès :</strong> obtenir une copie de vos données personnelles
              </li>
              <li>
                <strong>Droit de rectification :</strong> corriger des données inexactes ou
                incomplètes
              </li>
              <li>
                <strong>Droit à l&apos;effacement :</strong> demander la suppression de vos données
              </li>
              <li>
                <strong>Droit à la limitation :</strong> limiter le traitement de vos données
              </li>
              <li>
                <strong>Droit à la portabilité :</strong> récupérer vos données dans un format
                structuré
              </li>
              <li>
                <strong>Droit d&apos;opposition :</strong> vous opposer au traitement de vos données
              </li>
              <li>
                <strong>Droit de retirer votre consentement :</strong> à tout moment pour la
                newsletter et les cookies
              </li>
            </ul>
            <p className="mt-4">
              Pour exercer ces droits, vous pouvez nous contacter à l&apos;adresse suivante :{" "}
              <a href="mailto:20@cavemarli.com" className="text-primary hover:underline">
                20@cavemarli.com
              </a>
            </p>
            <p>
              Nous nous engageons à répondre à votre demande dans un délai d&apos;un mois. En cas de
              demande complexe, ce délai peut être prolongé de deux mois.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Sécurité des données</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour
              assurer la sécurité de vos données personnelles et les protéger contre toute perte,
              utilisation abusive, accès non autorisé, divulgation, altération ou destruction.
            </p>
            <p>Ces mesures incluent notamment :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Le chiffrement des données sensibles (HTTPS)</li>
              <li>L&apos;accès restreint aux données personnelles</li>
              <li>La sauvegarde régulière des données</li>
              <li>La sensibilisation de nos équipes à la protection des données</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Cookies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Notre site utilise des cookies pour améliorer votre expérience de navigation et
              réaliser des statistiques de visite. Vous pouvez accepter ou refuser les cookies non
              essentiels via le bandeau de consentement ou les paramètres de votre navigateur.
            </p>
            <p>
              Pour plus d&apos;informations sur les cookies utilisés, consultez nos{" "}
              <a href="/mentions-legales" className="text-primary hover:underline">
                Mentions légales
              </a>
              .
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Modifications de la politique</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Nous nous réservons le droit de modifier cette politique de confidentialité à tout
              moment. Les modifications entrent en vigueur dès leur publication sur cette page. Nous
              vous invitons à consulter régulièrement cette page pour prendre connaissance des
              éventuelles modifications.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Réclamation auprès de la CNIL</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Si vous estimez que vos droits ne sont pas respectés, vous avez le droit
              d&apos;introduire une réclamation auprès de la Commission Nationale de
              l&apos;Informatique et des Libertés (CNIL) :
            </p>
            <p>
              <strong>CNIL</strong>
              <br />
              3 Place de Fontenoy
              <br />
              TSA 80715
              <br />
              75334 PARIS CEDEX 07
              <br />
              Téléphone : 01 53 73 22 22
              <br />
              Site web :{" "}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                www.cnil.fr
              </a>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Pour toute question relative à cette politique de confidentialité, vous pouvez nous
              contacter :
            </p>
            <p>
              <strong>Par email :</strong>{" "}
              <a href="mailto:20@cavemarli.com" className="text-primary hover:underline">
                20@cavemarli.com
              </a>
            </p>
            <p>
              <strong>Par téléphone :</strong> 05 46 45 38 68
            </p>
            <p>
              <strong>Par courrier :</strong>
              <br />
              Cave Marli
              <br />
              108 Avenue Jean GUITON
              <br />
              17000 La Rochelle
            </p>
          </CardContent>
        </Card>

        <div className="text-muted-foreground mt-8 text-center text-sm">
          <p>Dernière mise à jour : Octobre 2025</p>
        </div>
      </div>
    </div>
  );
}
