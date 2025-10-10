import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dégustations | Cave Marli",
  description:
    "Réservez votre dégustation de vins, champagnes, whiskies ou rhums à La Rochelle. Séances découverte et initiation.",
};

export default function DegustationsPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl">Dégustations</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Cette page est en cours de développement. Revenez bientôt pour découvrir nos dégustations
          de vins, champagnes, whiskies et rhums.
        </p>
        <div className="bg-muted rounded-lg p-8">
          <p className="text-foreground font-medium">
            En attendant, contactez-nous au{" "}
            <a href="tel:0546453868" className="text-bordeaux-primary hover:underline">
              05 46 45 38 68
            </a>{" "}
            pour réserver votre dégustation.
          </p>
        </div>
      </div>
    </div>
  );
}
