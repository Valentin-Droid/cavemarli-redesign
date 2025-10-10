import { Button } from "@/components/ui/button";
import { Wine, Calendar, MapPin } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="from-bordeaux-primary via-bordeaux-dark to-charcoal relative overflow-hidden bg-gradient-to-br py-20 text-white md:py-32">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 container">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="border-gold/30 bg-gold/10 mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm backdrop-blur-sm">
            <Wine className="text-gold h-4 w-4" />
            <span className="text-gold-light">Caviste à La Rochelle depuis 2003</span>
          </div>

          {/* Title */}
          <h1 className="mb-6 text-4xl leading-tight font-bold md:text-6xl">
            Découvrez l&apos;excellence des <span className="text-gold">vins & spiritueux</span>
          </h1>

          {/* Description */}
          <p className="mb-8 text-lg text-gray-200 md:text-xl">
            Plus de 700 références sélectionnées avec passion par Fabrice RABOTEAU. Dégustations,
            conseils personnalisés et découvertes œnologiques vous attendent.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link href="/catalogue/vins">
                <Wine className="mr-2 h-5 w-5" />
                Explorer le catalogue
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 sm:w-auto"
            >
              <Link href="/degustations">
                <Calendar className="mr-2 h-5 w-5" />
                Réserver une dégustation
              </Link>
            </Button>
          </div>

          {/* Quick Info */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <MapPin className="text-gold h-4 w-4" />
              <span>108 Avenue Jean GUITON, La Rochelle</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="text-gold h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Mar-Ven 9h30-12h30 & 15h30-20h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="from-cream absolute right-0 -bottom-1 left-0 h-16 bg-gradient-to-t to-transparent" />
    </section>
  );
}
