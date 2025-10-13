import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Conditions Générales d&apos;Utilisation | Cave Marli",
  description:
    "Conditions générales d&apos;utilisation du site Cave Marli. Règles d&apos;utilisation et conditions d&apos;accès au site.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function CGUPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-center text-4xl font-bold">
        Conditions Générales d&apos;Utilisation
      </h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 1 - Objet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Les présentes Conditions Générales d&apos;Utilisation (CGU) ont pour objet de définir
              les modalités et conditions d&apos;utilisation du site internet cavemarli.eu (ci-après
              &quot;le Site&quot;) ainsi que les droits et obligations des utilisateurs.
            </p>
            <p>
              Le Site est édité par Cave Marli, caviste situé à La Rochelle, spécialisé dans la
              vente de vins, champagnes et spiritueux, ainsi que dans l&apos;organisation
              d&apos;événements de dégustation.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 2 - Acceptation des CGU</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              L&apos;accès et l&apos;utilisation du Site sont soumis à l&apos;acceptation et au
              respect des présentes CGU. En accédant au Site, vous reconnaissez avoir pris
              connaissance de ces conditions et vous vous engagez à les respecter.
            </p>
            <p>
              Si vous n&apos;acceptez pas ces conditions, nous vous demandons de ne pas utiliser le
              Site.
            </p>
            <p>
              Cave Marli se réserve le droit de modifier les présentes CGU à tout moment. Les
              modifications entrent en vigueur dès leur mise en ligne. Il vous appartient de
              consulter régulièrement la dernière version des CGU disponible sur le Site.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 3 - Accès au site</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Le Site est accessible gratuitement à tout utilisateur disposant d&apos;un accès à
              internet. Tous les frais supportés par l&apos;utilisateur pour accéder au service
              (matériel informatique, logiciels, connexion internet, etc.) sont à sa charge.
            </p>
            <p>
              Cave Marli met en œuvre tous les moyens raisonnables à sa disposition pour assurer un
              accès de qualité au Site, mais n&apos;est tenu à aucune obligation d&apos;y parvenir.
            </p>
            <p>
              Cave Marli ne peut être tenu responsable de tout dysfonctionnement du réseau ou des
              serveurs ou de tout autre événement échappant au contrôle raisonnable, qui empêcherait
              ou dégraderait l&apos;accès au Site.
            </p>
            <p>
              Cave Marli se réserve le droit d&apos;interrompre, de suspendre momentanément ou de
              modifier sans préavis l&apos;accès à tout ou partie du Site, afin d&apos;en assurer la
              maintenance, ou pour toute autre raison, sans que l&apos;interruption n&apos;ouvre
              droit à aucune obligation ni indemnisation.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 4 - Utilisation du site</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>L&apos;utilisateur s&apos;engage à utiliser le Site de manière conforme :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Aux présentes CGU</li>
              <li>Aux lois et règlements en vigueur</li>
              <li>Aux droits des tiers</li>
              <li>À l&apos;ordre public et aux bonnes mœurs</li>
            </ul>
            <p className="mt-4">L&apos;utilisateur s&apos;engage notamment à ne pas :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                Utiliser le Site de manière frauduleuse ou à des fins illégales, illicites ou non
                autorisées par les présentes CGU
              </li>
              <li>
                Porter atteinte à l&apos;ordre public ou violer les lois et règlements en vigueur
              </li>
              <li>
                Diffuser des contenus illicites, offensants, diffamatoires, discriminatoires,
                pornographiques ou contraires aux bonnes mœurs
              </li>
              <li>
                Porter atteinte aux droits de propriété intellectuelle de Cave Marli ou de tiers
              </li>
              <li>
                Tenter d&apos;accéder de manière non autorisée au Site, aux serveurs sur lesquels le
                Site est hébergé ou à tout serveur, ordinateur ou base de données associés
              </li>
              <li>
                Utiliser des robots, scripts ou tout autre moyen automatisé pour accéder au Site
              </li>
              <li>
                Perturber ou tenter de perturber le bon fonctionnement du Site de quelque manière
                que ce soit
              </li>
            </ul>
            <p className="mt-4">
              Tout manquement à ces obligations peut entraîner la suspension ou la suppression
              immédiate de l&apos;accès au Site, sans préjudice de toute action en justice que Cave
              Marli pourrait engager.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 5 - Contenu du site</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Le contenu du Site (textes, images, graphismes, logos, vidéos, etc.) est fourni à
              titre informatif. Cave Marli s&apos;efforce d&apos;assurer l&apos;exactitude et la
              mise à jour des informations diffusées sur le Site, mais ne peut garantir
              l&apos;exactitude, la précision ou l&apos;exhaustivité des informations mises à
              disposition.
            </p>
            <p>
              En conséquence, Cave Marli décline toute responsabilité pour toute imprécision,
              inexactitude ou omission portant sur des informations disponibles sur le Site.
            </p>
            <p>
              Les informations communiquées sur le Site le sont à titre purement indicatif et ne
              sauraient constituer une offre de contrat.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 6 - Propriété intellectuelle</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              L&apos;ensemble du contenu du Site (structure, textes, logos, images, vidéos,
              graphismes, etc.) est la propriété exclusive de Cave Marli ou de ses partenaires et
              est protégé par les lois françaises et internationales relatives à la propriété
              intellectuelle.
            </p>
            <p>
              Toute reproduction, représentation, modification, publication, adaptation, totale ou
              partielle, des éléments du Site, quel que soit le moyen ou le procédé utilisé, est
              interdite sans l&apos;autorisation écrite préalable de Cave Marli.
            </p>
            <p>
              Toute exploitation non autorisée du Site ou de son contenu engagerait la
              responsabilité de l&apos;utilisateur et constituerait une contrefaçon sanctionnée par
              le Code de la Propriété Intellectuelle.
            </p>
            <p>
              Les marques et logos figurant sur le Site sont des marques déposées. Toute
              reproduction, représentation ou utilisation, totale ou partielle, de ces marques sans
              autorisation expresse et préalable de Cave Marli est interdite.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 7 - Liens hypertextes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Le Site peut contenir des liens hypertextes vers d&apos;autres sites internet. Cave
              Marli n&apos;exerce aucun contrôle sur ces sites tiers et décline toute responsabilité
              quant à leur contenu, leur disponibilité ou leur utilisation.
            </p>
            <p>
              L&apos;existence d&apos;un lien hypertexte entre le Site et un site tiers ne signifie
              pas que Cave Marli approuve le contenu de ce site ou les produits et services qui y
              sont proposés.
            </p>
            <p>
              La mise en place de liens hypertextes vers le Site nécessite l&apos;autorisation
              préalable et écrite de Cave Marli. Cette autorisation peut être demandée à
              l&apos;adresse suivante :{" "}
              <a href="mailto:20@cavemarli.com" className="text-primary hover:underline">
                20@cavemarli.com
              </a>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              Article 8 - Protection des données personnelles
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Les données personnelles collectées sur le Site font l&apos;objet d&apos;un traitement
              informatique destiné à répondre aux demandes des utilisateurs et à leur adresser des
              informations sur les produits et services de Cave Marli.
            </p>
            <p>
              Pour plus d&apos;informations sur la collecte et le traitement de vos données
              personnelles, veuillez consulter notre{" "}
              <a href="/confidentialite" className="text-primary hover:underline">
                Politique de confidentialité
              </a>
              .
            </p>
            <p>
              Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d&apos;un
              droit d&apos;accès, de rectification, de suppression et d&apos;opposition aux données
              vous concernant. Pour exercer ces droits, vous pouvez nous contacter à :{" "}
              <a href="mailto:20@cavemarli.com" className="text-primary hover:underline">
                20@cavemarli.com
              </a>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 9 - Responsabilité</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Cave Marli ne saurait être tenu responsable des dommages directs ou indirects causés
              au matériel de l&apos;utilisateur lors de l&apos;accès au Site, et résultant soit de
              l&apos;utilisation d&apos;un matériel ne répondant pas aux spécifications requises,
              soit de l&apos;apparition d&apos;un bug ou d&apos;une incompatibilité.
            </p>
            <p>
              Cave Marli ne saurait également être tenu responsable des dommages indirects
              consécutifs à l&apos;utilisation du Site, tels que notamment une perte de marché, de
              chiffre d&apos;affaires, de clients ou une action en justice de tiers.
            </p>
            <p>
              Cave Marli décline toute responsabilité en cas de mauvaise utilisation du Site par
              l&apos;utilisateur ou en cas d&apos;indisponibilité temporaire du Site pour des
              raisons de maintenance ou pour toute autre raison.
            </p>
            <p>
              L&apos;utilisateur est seul responsable de l&apos;utilisation qu&apos;il fait du Site
              et des informations qu&apos;il y consulte.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 10 - Force majeure</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              La responsabilité de Cave Marli ne pourra être engagée en cas de force majeure ou de
              faits indépendants de sa volonté, tels que notamment : catastrophes naturelles,
              incendie, grève, interruption des télécommunications, défaillance des réseaux de
              transmission, etc.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 11 - Modification des CGU</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Cave Marli se réserve le droit de modifier les présentes CGU à tout moment et sans
              préavis. Les modifications entrent en vigueur dès leur publication sur le Site.
            </p>
            <p>
              Il appartient à l&apos;utilisateur de consulter régulièrement les CGU afin de prendre
              connaissance des éventuelles modifications. L&apos;utilisation du Site après
              modification des CGU vaut acceptation des nouvelles conditions.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              Article 12 - Droit applicable et juridiction compétente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Les présentes CGU sont régies par le droit français. En cas de litige relatif à
              l&apos;interprétation ou à l&apos;exécution des présentes CGU, et à défaut
              d&apos;accord amiable, les tribunaux français seront seuls compétents pour en
              connaître, conformément aux règles de compétence en vigueur.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Article 13 - Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Pour toute question relative aux présentes CGU ou à l&apos;utilisation du Site, vous
              pouvez nous contacter :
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
