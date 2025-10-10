import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vins | Cave Marli",
  description:
    "Plus de 700 références de vins rouges, blancs, rosés. Bordeaux, Bourgogne, Vallée du Rhône et bien plus.",
};

export default function VinsPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl">Nos Vins</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Cette page est en cours de développement. Revenez bientôt pour découvrir notre sélection
          de plus de 700 références de vins.
        </p>
        <div className="bg-muted rounded-lg p-8">
          <p className="text-foreground font-medium">
            Venez découvrir notre sélection directement en boutique ou contactez-nous au{" "}
            <a href="tel:0546453868" className="text-bordeaux-primary hover:underline">
              05 46 45 38 68
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
