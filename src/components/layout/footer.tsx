import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Facebook, Instagram } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AddressLink, HoursLink } from "@/components/ui/google-maps-links";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border from-charcoal border-t bg-gradient-to-br to-gray-900 text-gray-100">
      {/* Newsletter Section */}
      <div className="border-gold/20 bg-bordeaux-primary/10 border-b py-8">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="mb-2 text-2xl font-bold text-white">Restez informé de nos nouveautés</h3>
            <p className="mb-4 text-sm text-gray-300">
              Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives et les dates de
              nos prochaines dégustations
            </p>
            <form className="flex gap-2" autoComplete="off">
              <Input
                type="email"
                placeholder="Votre adresse email"
                className="bg-white"
                autoComplete="off"
                required
              />
              <Button type="submit" variant="secondary">
                S&apos;inscrire
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <div className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <Image
                src="/images/branding/logo.png"
                alt="Cave Marli"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span>Cave Marli</span>
            </div>
            <p className="mb-4 text-sm text-gray-400">
              Depuis 2003, votre caviste passionné à La Rochelle. Plus de 700 références de vins et
              spiritueux sélectionnés avec soin par Fabrice RABOTEAU.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold text-gray-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold text-gray-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/catalogue/vins"
                  className="hover:text-gold text-gray-400 transition-colors"
                >
                  Vins
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogue/champagnes"
                  className="hover:text-gold text-gray-400 transition-colors"
                >
                  Champagnes
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogue/spiritueux"
                  className="hover:text-gold text-gray-400 transition-colors"
                >
                  Spiritueux
                </Link>
              </li>
              <li>
                <Link
                  href="/degustations"
                  className="hover:text-gold text-gray-400 transition-colors"
                >
                  Dégustations
                </Link>
              </li>
              <li>
                <Link
                  href="/carte-privilege"
                  className="hover:text-gold text-gray-400 transition-colors"
                >
                  Carte Privilège
                </Link>
              </li>
              <li>
                <Link href="/la-cave" className="hover:text-gold text-gray-400 transition-colors">
                  La Cave
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold text-gray-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <AddressLink
                  className="hover:text-gold text-gray-400"
                  iconClassName="text-gold mt-0.5 h-4 w-4"
                  full={true}
                />
              </li>
              <li className="flex items-center gap-2">
                <Phone className="text-gold h-4 w-4 flex-shrink-0" />
                <a href="tel:0546453868" className="hover:text-gold">
                  05 46 45 38 68
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="text-gold h-4 w-4 flex-shrink-0" />
                <a href="mailto:20@cavemarli.com" className="hover:text-gold">
                  20@cavemarli.com
                </a>
              </li>
            </ul>
            <h4 className="mt-6 mb-3 font-semibold text-white">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-gold text-gray-400 transition-colors">
                  Livraison & Services
                </Link>
              </li>
              <li>
                <Link
                  href="/plan-acces"
                  className="hover:text-gold text-gray-400 transition-colors"
                >
                  Plan d&apos;accès
                </Link>
              </li>
              <li>
                <Link href="/paiement" className="hover:text-gold text-gray-400 transition-colors">
                  Paiement en ligne
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Horaires</h4>
            <div className="text-sm text-gray-400">
              <HoursLink
                className="hover:text-gold text-gray-400"
                iconClassName="text-gold"
                compact={false}
              />
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gold/20" />

      {/* Bottom Bar */}
      <div className="container py-6">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row">
          <p>
            © {currentYear} Cave Marli. Tous droits réservés.
            <span className="ml-1 hidden sm:inline">| Caviste à La Rochelle depuis 2003</span>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/mentions-legales" className="hover:text-gold">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-gold">
              Politique de confidentialité
            </Link>
            <Link href="/cgu" className="hover:text-gold">
              CGU
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
