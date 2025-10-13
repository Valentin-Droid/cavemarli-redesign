import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Mentions Légales | Cave Marli",
  description:
    "Mentions légales du site Cave Marli, caviste à La Rochelle. Informations sur l'éditeur, l'hébergeur et les conditions d'utilisation.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-center text-4xl font-bold">Mentions Légales</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Éditeur du site</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>
              <strong>Raison sociale :</strong> Cave Marli
            </p>
            <p>
              <strong>Représentant légal :</strong> Fabrice RABOTEAU
            </p>
            <p>
              <strong>Adresse :</strong> 108 Avenue Jean GUITON, 17000 La Rochelle
            </p>
            <p>
              <strong>Téléphone :</strong> 05 46 45 38 68
            </p>
            <p>
              <strong>Email :</strong> 20@cavemarli.com
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Directeur de publication</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Fabrice RABOTEAU</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Hébergement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>
              <strong>Hébergeur :</strong> Vercel Inc.
            </p>
            <p>
              <strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
            </p>
            <p>
              <strong>Site web :</strong>{" "}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                vercel.com
              </a>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Propriété intellectuelle</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              L&apos;ensemble de ce site relève de la législation française et internationale sur le
              droit d&apos;auteur et la propriété intellectuelle. Tous les droits de reproduction
              sont réservés, y compris pour les documents téléchargeables et les représentations
              iconographiques et photographiques.
            </p>
            <p>
              La reproduction de tout ou partie de ce site sur un support électronique ou autre quel
              qu&apos;il soit est formellement interdite sauf autorisation expresse de
              l&apos;éditeur, conformément à l&apos;article L.122-4 du Code de la Propriété
              Intellectuelle.
            </p>
            <p>
              Les marques et logos figurant sur le site sont des marques déposées. Toute
              reproduction totale ou partielle de ces marques ou logos sans autorisation préalable
              et écrite de Cave Marli est interdite.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Protection des données personnelles (RGPD)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi
              Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de
              rectification, de suppression et d&apos;opposition aux données personnelles vous
              concernant.
            </p>
            <p>
              Pour exercer ces droits, vous pouvez nous contacter à l&apos;adresse suivante :{" "}
              <a href="mailto:20@cavemarli.com" className="text-primary hover:underline">
                20@cavemarli.com
              </a>
            </p>
            <p>
              Pour plus d&apos;informations sur la collecte et le traitement de vos données,
              consultez notre{" "}
              <a href="/confidentialite" className="text-primary hover:underline">
                Politique de confidentialité
              </a>
              .
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Cookies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Le site Cave Marli peut être amené à vous demander l&apos;acceptation de cookies pour
              des besoins de statistiques et d&apos;affichage. Un cookie est une information déposée
              sur votre disque dur par le serveur du site que vous visitez.
            </p>
            <p>
              Il contient plusieurs données qui sont stockées sur votre ordinateur dans un simple
              fichier texte auquel un serveur accède pour lire et enregistrer des informations.
              Certaines parties de ce site ne peuvent être fonctionnelles sans l&apos;acceptation de
              cookies.
            </p>
            <p>
              Vous pouvez refuser ces cookies en configurant les paramètres de votre navigateur
              internet.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Responsabilité</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Les informations contenues sur ce site sont aussi précises que possible et le site est
              périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, des
              omissions ou des lacunes.
            </p>
            <p>
              Si vous constatez une lacune, erreur ou ce qui paraît être un dysfonctionnement, merci
              de bien vouloir le signaler par email à{" "}
              <a href="mailto:20@cavemarli.com" className="text-primary hover:underline">
                20@cavemarli.com
              </a>
              , en décrivant le problème de la manière la plus précise possible.
            </p>
            <p>
              Cave Marli ne peut être tenue responsable de l&apos;utilisation faite de ces
              informations, et de tout préjudice direct ou indirect pouvant en découler.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Liens hypertextes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Le site Cave Marli peut contenir des liens hypertextes vers d&apos;autres sites.
              Cependant, Cave Marli n&apos;a pas la possibilité de vérifier le contenu des sites
              ainsi visités et décline donc toute responsabilité de ce fait quant aux risques
              éventuels de contenus illicites.
            </p>
            <p>
              La création de liens hypertextes vers le site cavemarli.eu nécessite une autorisation
              préalable écrite. Cette autorisation peut être demandée par email à{" "}
              <a href="mailto:20@cavemarli.com" className="text-primary hover:underline">
                20@cavemarli.com
              </a>
              .
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Droit applicable</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Le présent site et les présentes mentions légales sont soumis au droit français. En
              cas de litige et à défaut d&apos;accord amiable, le litige sera porté devant les
              tribunaux français conformément aux règles de compétence en vigueur.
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
