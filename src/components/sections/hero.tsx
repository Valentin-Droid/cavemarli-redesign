import { Button } from "@/components/ui/button";
import { Wine, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AddressLink, HoursLink } from "@/components/ui/google-maps-links";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 text-white md:py-32">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/home.jpg"
          alt="Cave Marli - Vins et spiritueux"
          fill
          priority
          className="object-cover"
          quality={85}
        />
        <div className="from-bordeaux-primary/80 via-bordeaux-dark/70 to-charcoal/80 absolute inset-0 bg-gradient-to-br" />
      </div>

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
              <Link href="/catalogue">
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
            <AddressLink
              className="hover:text-gold text-gray-300"
              iconClassName="text-gold h-4 w-4"
              full={false}
            />
            <HoursLink
              className="hover:text-gold text-gray-300"
              iconClassName="text-gold h-4 w-4"
              compact={true}
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="from-cream absolute right-0 -bottom-1 left-0 h-16 bg-gradient-to-t to-transparent" />
    </section>
  );
}
