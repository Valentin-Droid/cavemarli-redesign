import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-200px)] items-center justify-center px-4">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-8">
          <h1 className="text-bordeaux-primary mb-4 text-9xl font-bold">404</h1>
          <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
            Page non trouvée
          </h2>
          <p className="text-muted-foreground text-lg">
            Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" variant="default">
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Retour à l&apos;accueil
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/catalogue">
              <Search className="mr-2 h-5 w-5" />
              Explorer le catalogue
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-4 text-left sm:grid-cols-3">
          <Link
            href="/catalogue/vins"
            className="border-border hover:border-bordeaux-primary rounded-lg border-2 p-4 transition-all hover:shadow-lg"
          >
            <h3 className="mb-2 font-semibold">Vins</h3>
            <p className="text-muted-foreground text-sm">
              Découvrez notre sélection de vins
            </p>
          </Link>
          <Link
            href="/catalogue/champagnes"
            className="border-border hover:border-bordeaux-primary rounded-lg border-2 p-4 transition-all hover:shadow-lg"
          >
            <h3 className="mb-2 font-semibold">Champagnes</h3>
            <p className="text-muted-foreground text-sm">
              Les grandes maisons
            </p>
          </Link>
          <Link
            href="/catalogue/spiritueux"
            className="border-border hover:border-bordeaux-primary rounded-lg border-2 p-4 transition-all hover:shadow-lg"
          >
            <h3 className="mb-2 font-semibold">Spiritueux</h3>
            <p className="text-muted-foreground text-sm">
              Whiskies, rhums, cognacs...
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
