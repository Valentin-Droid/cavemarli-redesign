"use client";

import Link from "next/link";
import Image from "next/image";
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
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { AddressLink, HoursLink } from "@/components/ui/google-maps-links";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catalogueOpen, setCatalogueOpen] = useState("");

  return (
    <header className="border-border sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      {/* Top Bar - Informations */}
      <div className="border-gold/20 from-bordeaux-primary to-bordeaux-dark border-b bg-gradient-to-r py-2.5 text-sm text-white">
        <div className="container flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 font-medium">
            <a
              href="tel:0546453868"
              className="hover:text-gold flex items-center gap-1.5 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>05 46 45 38 68</span>
            </a>
            <AddressLink
              className="hover:text-gold text-white"
              iconClassName="h-4 w-4"
              full={false}
            />
          </div>
          <HoursLink
            className="hover:text-gold text-xs font-medium text-white/90"
            showIcon={false}
            compact={true}
          />
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container py-4">
        <div className="relative flex items-center justify-between gap-4 md:gap-8">
          {/* Logo */}
          <Link
            href="/"
            className="text-bordeaux-primary hover:text-bordeaux-dark flex items-center gap-2 text-xl font-bold transition-colors"
          >
            <Image
              src="/images/branding/logo.png"
              alt="Cave Marli"
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <span className="hidden sm:inline">Cave Marli</span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:absolute md:left-1/2 md:block md:-translate-x-1/2">
            <NavigationMenu value={catalogueOpen} onValueChange={setCatalogueOpen}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/" className={navigationMenuTriggerStyle()}>
                      Accueil
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem value="catalogue">
                  <NavigationMenuTrigger
                    onClick={() =>
                      setCatalogueOpen(catalogueOpen === "catalogue" ? "" : "catalogue")
                    }
                    onPointerEnter={(e) => e.preventDefault()}
                    onPointerMove={(e) => e.preventDefault()}
                  >
                    Catalogue
                  </NavigationMenuTrigger>
                  <NavigationMenuContent
                    onPointerEnter={(e) => e.preventDefault()}
                    onPointerLeave={(e) => e.preventDefault()}
                  >
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      <ListItem href="/catalogue/vins" title="Vins">
                        Plus de 500 références de vins français et internationaux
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
                  <NavigationMenuLink asChild>
                    <Link href="/degustations" className={navigationMenuTriggerStyle()}>
                      Dégustations
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/la-cave" className={navigationMenuTriggerStyle()}>
                      La Cave
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/blog" className={navigationMenuTriggerStyle()}>
                      Blog
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/contact" className={navigationMenuTriggerStyle()}>
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* CTA Button */}
          <div className="hidden items-center justify-end gap-2 md:flex">
            <Button asChild variant="outline" size="sm">
              <Link href="/carte-privilege">Carte Privilège</Link>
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
            <div className="my-2 border-t" />
            <div className="text-muted-foreground px-3 text-xs font-semibold uppercase">
              Catalogue
            </div>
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
              href="/catalogue/nouveautes"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nouveautés
            </Link>
            <div className="my-2 border-t" />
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
            <div className="my-2 border-t" />
            <Link
              href="/carte-privilege"
              className="hover:bg-accent rounded-md px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Carte Privilège
            </Link>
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
