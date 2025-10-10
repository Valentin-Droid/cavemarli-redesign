import Link from "next/link";
import { Wine, MapPin, Phone, Mail, Facebook, Instagram, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
            <form className="flex gap-2">
              <Input type="email" placeholder="Votre adresse email" className="bg-white" required />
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
              <Wine className="text-gold h-5 w-5" />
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
                <Link href="/blog" className="hover:text-gold text-gray-400 transition-colors">
                  Blog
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
              <li className="flex items-start gap-2">
                <MapPin className="text-gold mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>
                  108 Avenue Jean GUITON
                  <br />
                  17000 La Rochelle
                </span>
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
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Horaires</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <Clock className="text-gold mt-0.5 h-4 w-4 flex-shrink-0" />
                <div>
                  <div className="font-medium text-white">Mardi - Vendredi</div>
                  <div>9h30 - 12h30</div>
                  <div>15h30 - 20h00</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="text-gold mt-0.5 h-4 w-4 flex-shrink-0" />
                <div>
                  <div className="font-medium text-white">Samedi</div>
                  <div>9h30 - 13h00</div>
                  <div>15h30 - 20h00</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="text-gold mt-0.5 h-4 w-4 flex-shrink-0" />
                <div>
                  <div className="font-medium text-white">Dimanche - Lundi</div>
                  <div className="text-error">Fermé</div>
                </div>
              </li>
            </ul>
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
