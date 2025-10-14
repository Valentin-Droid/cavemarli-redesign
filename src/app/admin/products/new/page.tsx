/**
 * Page d'ajout d'un nouveau produit
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { ImageUpload } from "@/components/admin/image-upload";

export default function NewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    imageUrl: "",
    category: "WINE",
    wineType: "",
    region: "",
    vintage: "",
    alcoholContent: "",
    volume: "0.75",
    price: "",
    inStock: true,
    featured: false,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push("/admin/products");
        router.refresh();
      } else {
        alert("Erreur lors de la création du produit");
      }
    } catch (error) {
      console.error("Erreur lors de la création du produit:", error);
      alert("Erreur lors de la création du produit");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/admin/products"
          className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          <span>Retour aux produits</span>
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Nouveau produit</h1>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">Informations générales</h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Nom du produit *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Ex: Château Margaux 2015"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">Description</label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Décrivez le produit..."
              />
            </div>

            <div className="sm:col-span-2">
              <ImageUpload
                value={formData.imageUrl}
                onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                folder="products"
                label="Image du produit"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Catégorie *</label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="WINE">Vin</option>
                <option value="CHAMPAGNE">Champagne</option>
                <option value="SPIRIT">Spiritueux</option>
                <option value="WHISKY">Whisky</option>
                <option value="RUM">Rhum</option>
                <option value="GIN">Gin</option>
                <option value="VODKA">Vodka</option>
                <option value="COGNAC">Cognac</option>
                <option value="ARMAGNAC">Armagnac</option>
                <option value="OTHER">Autre</option>
              </select>
            </div>

            {(formData.category === "WINE" || formData.category === "CHAMPAGNE") && (
              <>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Type de vin
                  </label>
                  <select
                    value={formData.wineType}
                    onChange={(e) => setFormData({ ...formData, wineType: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="">Sélectionner</option>
                    <option value="RED">Rouge</option>
                    <option value="WHITE">Blanc</option>
                    <option value="ROSE">Rosé</option>
                    <option value="SPARKLING">Effervescent</option>
                    <option value="DESSERT">Dessert</option>
                    <option value="FORTIFIED">Fortifié</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">Région</label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="">Sélectionner</option>
                    <option value="BORDEAUX">Bordeaux</option>
                    <option value="BOURGOGNE">Bourgogne</option>
                    <option value="CHAMPAGNE">Champagne</option>
                    <option value="VALLEE_DU_RHONE">Vallée du Rhône</option>
                    <option value="LOIRE">Loire</option>
                    <option value="ALSACE">Alsace</option>
                    <option value="LANGUEDOC">Languedoc</option>
                    <option value="PROVENCE">Provence</option>
                    <option value="SUD_OUEST">Sud-Ouest</option>
                    <option value="INTERNATIONAL">International</option>
                    <option value="OTHER">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">Millésime</label>
                  <input
                    type="number"
                    min="1900"
                    max="2099"
                    value={formData.vintage}
                    onChange={(e) => setFormData({ ...formData, vintage: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="2015"
                  />
                </div>
              </>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Degré d&apos;alcool (%)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.alcoholContent}
                onChange={(e) => setFormData({ ...formData, alcoholContent: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="13.5"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Volume (litres)
              </label>
              <select
                value={formData.volume}
                onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="0.375">37,5 cl</option>
                <option value="0.75">75 cl</option>
                <option value="1">1 L</option>
                <option value="1.5">1,5 L (Magnum)</option>
                <option value="3">3 L (Jéroboam)</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Prix (€)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="45.90"
              />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.inStock}
                onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Produit en stock</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Produit mis en avant</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4">
          <Link
            href="/admin/products"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            <Save size={18} />
            <span>{isLoading ? "Enregistrement..." : "Enregistrer"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
