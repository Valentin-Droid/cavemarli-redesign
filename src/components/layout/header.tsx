"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Wine, MapPin, Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-border sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      {/* Top Bar - Informations */}
      <div className="border-gold/20 from-bordeaux-primary to-bordeaux-dark border-b bg-gradient-to-r py-2 text-sm text-white">
        <div className="container flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a
              href="tel:0546453868"
              className="hover:text-gold flex items-center gap-1 transition-colors"
            >
              <Phone className="h-3 w-3" />
              <span className="hidden sm:inline">05 46 45 38 68</span>
            </a>
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span className="hidden md:inline">108 Avenue Jean GUITON, 17000 La Rochelle</span>
              <span className="md:hidden">La Rochelle</span>
            </div>
          </div>
          <div className="text-gold-light text-xs">
            <span className="hidden sm:inline">Horaires : </span>Mar-Ven 9h30-12h30 & 15h30-20h •
            Sam 9h30-13h & 15h30-20h
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-bordeaux-primary hover:text-bordeaux-dark flex items-center gap-2 text-xl font-bold transition-colors"
          >
            <Wine className="h-6 w-6" />
            <span className="hidden sm:inline">Cave Marli</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Accueil
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Catalogue</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      <ListItem href="/catalogue/vins" title="Vins">
                        Découvrez notre sélection de plus de 700 références
                      </ListItem>
                      <ListItem href="/catalogue/champagnes" title="Champagnes">
                        Les meilleures maisons pour vos moments d&apos;exception
                      </ListItem>
                      <ListItem href="/catalogue/spiritueux" title="Spiritueux">
                        Whiskies, rhums, gins et cognacs d&apos;exception
                      </ListItem>
                      <ListItem href="/catalogue/nouveautes" title="Nouveautés">
                        Dernières arrivées en boutique
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/degustations" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Dégustations
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/la-cave" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      La Cave
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/blog" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Blog
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/contact" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Contact
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* CTA Button */}
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild>
              <Link href="/degustations">Réserver une dégustation</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="mt-4 flex flex-col gap-2 border-t pt-4 md:hidden">
            <Link
              href="/"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="/catalogue/vins"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Vins
            </Link>
            <Link
              href="/catalogue/champagnes"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Champagnes
            </Link>
            <Link
              href="/catalogue/spiritueux"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Spiritueux
            </Link>
            <Link
              href="/degustations"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dégustations
            </Link>
            <Link
              href="/la-cave"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              La Cave
            </Link>
            <Link
              href="/blog"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="mt-2">
              <Link href="/degustations" onClick={() => setMobileMenuOpen(false)}>
                Réserver une dégustation
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}

const ListItem = ({
  className,
  title,
  children,
  href,
  ...props
}: {
  className?: string;
  title: string;
  children: React.ReactNode;
  href: string;
}) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className={cn(
            "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none",
            className
          )}
          {...props}
        >
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">{children}</p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
};
