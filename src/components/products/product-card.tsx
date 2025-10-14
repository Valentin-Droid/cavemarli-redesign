/**
 * Product Card Component
 * Displays a product with image, name, price, and details
 */

"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Star } from "lucide-react";
import { ProductModal } from "./product-modal";

interface ProductCardProps {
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
}

export function ProductCard({ product }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Card
        className="group h-full cursor-pointer overflow-hidden transition-all hover:shadow-xl"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.imageAlt || product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              unoptimized={product.imageUrl.startsWith("/uploads")}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <span className="text-6xl text-gray-300">🍾</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.featured && (
              <Badge className="bg-gold text-charcoal shadow-lg">
                <Star className="mr-1 h-3 w-3 fill-current" />
                Coup de cœur
              </Badge>
            )}
            {!product.inStock && (
              <Badge variant="destructive" className="shadow-lg">
                Rupture
              </Badge>
            )}
          </div>
        </div>

        {/* Content */}
        <CardContent className="p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="group-hover:text-bordeaux-primary line-clamp-2 text-lg leading-tight font-semibold text-gray-900 transition-colors">
              {product.name}
            </h3>
          </div>

          {/* Details */}
          <div className="mb-3 space-y-1 text-sm text-gray-600">
            {product.vintage && <p className="text-xs">Millésime {product.vintage}</p>}
            {product.region && (
              <p className="text-xs">
                {product.region.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </p>
            )}
            {product.volume && (
              <p className="text-xs">{product.volume === 0.75 ? "75cl" : `${product.volume}L`}</p>
            )}
            {product.alcoholContent && <p className="text-xs">{product.alcoholContent}% vol.</p>}
          </div>

          {product.description && (
            <p className="line-clamp-2 text-sm text-gray-600">{product.description}</p>
          )}
        </CardContent>

        {/* Footer with price */}
        <CardFooter className="border-t bg-gray-50 p-4">
          <div className="flex w-full items-center justify-between">
            {product.price ? (
              <span className="text-bordeaux-primary text-xl font-bold">
                {product.price.toFixed(2)} €
              </span>
            ) : (
              <span className="text-sm text-gray-500">Prix sur demande</span>
            )}
            <span className="text-bordeaux-primary text-sm font-medium group-hover:underline">
              Voir détails →
            </span>
          </div>
        </CardFooter>
      </Card>

      <ProductModal product={product} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
