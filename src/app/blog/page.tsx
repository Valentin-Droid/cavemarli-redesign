import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Cave Marli",
  description:
    "Conseils, accords mets-vins, actualités du monde du vin. Le blog de Cave Marli à La Rochelle.",
};

export default function BlogPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-charcoal mb-6 text-4xl font-bold md:text-5xl">Blog</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Cette page est en cours de développement. Revenez bientôt pour découvrir nos articles,
          conseils et actualités autour du vin.
        </p>
        <div className="bg-muted rounded-lg p-8">
          <p className="text-foreground font-medium">
            En attendant, suivez-nous sur{" "}
            <a
              href="https://www.facebook.com/cavemarli"
              target="_blank"
              rel="noopener noreferrer"
              className="text-bordeaux-primary hover:underline"
            >
              Facebook
            </a>{" "}
            et{" "}
            <a
              href="https://www.instagram.com/cavemarli"
              target="_blank"
              rel="noopener noreferrer"
              className="text-bordeaux-primary hover:underline"
            >
              Instagram
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
