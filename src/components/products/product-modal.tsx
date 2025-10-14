/**
 * Product Detail Modal
 * Displays product details in a modal overlay
 */

"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, Star, Award, MapPin, Calendar, Wine } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductModalProps {
  product: {
    id: string;
    slug: string;
    name: string;
    description: string | null;
    category: string;
    wineType: string | null;
    region: string | null;
    vintage: number | null;
    alcoholContent: number | null;
    volume: number | null;
    price: number | null;
    inStock: boolean;
    imageUrl: string | null;
    imageAlt: string | null;
    featured: boolean;
  };
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      WINE: "Vin",
      CHAMPAGNE: "Champagne",
      WHISKY: "Whisky",
      RUM: "Rhum",
      GIN: "Gin",
      VODKA: "Vodka",
      COGNAC: "Cognac",
      ARMAGNAC: "Armagnac",
      SPIRIT: "Spiritueux",
      OTHER: "Autre",
    };
    return labels[category] || category;
  };

  const getRegionLabel = (region: string) => {
    return region
      .replace(/_/g, " ")
      .split(" ")
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(" ");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 shadow-lg transition-colors hover:bg-gray-100"
        >
          <X size={24} className="text-gray-700" />
        </button>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square md:aspect-[3/4]">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.imageAlt || product.name}
                fill
                className="object-cover md:rounded-l-2xl"
                unoptimized={product.imageUrl.startsWith("/uploads")}
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 md:rounded-l-2xl">
                <Wine size={120} className="text-gray-300" />
              </div>
            )}

            {/* Badges on image */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.featured && (
                <Badge className="bg-gold text-charcoal shadow-lg">
                  <Star className="mr-1 h-3 w-3 fill-current" />
                  Coup de cœur
                </Badge>
              )}
              {!product.inStock && (
                <Badge variant="destructive" className="shadow-lg">
                  Rupture de stock
                </Badge>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6 p-6 md:p-8">
            {/* Category badge */}
            <Badge variant="outline" className="w-fit">
              {getCategoryLabel(product.category)}
            </Badge>

            {/* Title and price */}
            <div>
              <h2 className="mb-2 text-3xl font-bold text-gray-900">{product.name}</h2>
              {product.price ? (
                <p className="text-3xl font-bold text-bordeaux-primary">
                  {product.price.toFixed(2)} €
                </p>
              ) : (
                <p className="text-lg text-gray-600">Prix sur demande</p>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
                  Description
                </h3>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Details */}
            <div className="space-y-3 border-t border-gray-200 pt-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
                Caractéristiques
              </h3>

              {product.region && (
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Région</p>
                    <p className="font-medium text-gray-900">{getRegionLabel(product.region)}</p>
                  </div>
                </div>
              )}

              {product.vintage && (
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Millésime</p>
                    <p className="font-medium text-gray-900">{product.vintage}</p>
                  </div>
                </div>
              )}

              {product.volume && (
                <div className="flex items-center gap-3">
                  <Wine size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Volume</p>
                    <p className="font-medium text-gray-900">
                      {product.volume === 0.75 ? "75cl" : `${product.volume}L`}
                    </p>
                  </div>
                </div>
              )}

              {product.alcoholContent && (
                <div className="flex items-center gap-3">
                  <Award size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Degré d'alcool</p>
                    <p className="font-medium text-gray-900">{product.alcoholContent}% vol.</p>
                  </div>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="mt-auto border-t border-gray-200 pt-6">
              <Button asChild className="w-full" size="lg">
                <a href="tel:0546453868">
                  Appeler pour commander
                  <span className="ml-2">05 46 45 38 68</span>
                </a>
              </Button>
              <p className="mt-3 text-center text-sm text-gray-500">
                Ou venez nous voir à la cave
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
