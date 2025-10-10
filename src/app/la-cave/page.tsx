import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "La Cave | Cave Marli",
  description:
    "Découvrez l'histoire de Cave Marli, caviste passionné à La Rochelle depuis 2003. Notre équipe et nos valeurs.",
};

export default function LaCavePage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl">La Cave</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Cette page est en cours de développement. Revenez bientôt pour en savoir plus sur
          l&apos;histoire de Cave Marli et notre passion pour les vins.
        </p>
        <div className="bg-muted rounded-lg p-8">
          <p className="text-foreground font-medium">
            Rendez-nous visite au{" "}
            <span className="text-bordeaux-primary">108 Avenue Jean GUITON, 17000 La Rochelle</span>
          </p>
        </div>
      </div>
    </div>
  );
}
