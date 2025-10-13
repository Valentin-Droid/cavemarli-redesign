/**
 * Page de gestion de la galerie
 * Upload et gestion des images
 */

"use client";

import { useState } from "react";
import { Upload, Trash2, Search, Image as ImageIcon, Grid, List } from "lucide-react";

export default function GalleryAdminPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [images, setImages] = useState(getDemoImages());

  function handleUpload() {
    // TODO: Implémenter l'upload d'images
    alert("Fonctionnalité d'upload à implémenter");
  }

  function handleDelete(id: string) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette image ?")) {
      setImages(images.filter((img) => img.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Galerie</h1>
          <p className="mt-2 text-gray-600">Gérez vos images et médias</p>
        </div>
        <button
          onClick={handleUpload}
          className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Upload size={18} />
          <span>Télécharger des images</span>
        </button>
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col space-y-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div className="flex-1 sm:max-w-md">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="search"
              placeholder="Rechercher une image..."
              className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <select className="rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option value="">Toutes les catégories</option>
            <option value="products">Produits</option>
            <option value="events">Événements</option>
            <option value="blog">Blog</option>
            <option value="gallery">Galerie</option>
          </select>

          <div className="flex rounded-lg border border-gray-300">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 transition-colors ${viewMode === "grid" ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"}`}
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`border-l border-gray-300 p-2 transition-colors ${viewMode === "list" ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Zone d'upload */}
      <div
        onClick={handleUpload}
        className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center transition-colors hover:border-blue-500 hover:bg-blue-50"
      >
        <Upload className="mx-auto mb-4 text-gray-400" size={48} />
        <p className="text-lg font-medium text-gray-900">Cliquez pour télécharger des images</p>
        <p className="mt-2 text-sm text-gray-600">
          ou glissez-déposez vos fichiers ici (PNG, JPG, WebP)
        </p>
      </div>

      {/* Galerie */}
      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-square w-full overflow-hidden bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <p className="truncate text-sm font-medium text-gray-900">{image.name}</p>
                <p className="mt-1 text-xs text-gray-500">{image.size}</p>
              </div>

              <div className="absolute top-2 right-2 flex space-x-2 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  onClick={() => handleDelete(image.id)}
                  className="rounded-lg bg-red-600 p-2 text-white shadow-lg transition-colors hover:bg-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-white shadow-sm">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Image</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Nom</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Catégorie
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Taille</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {images.map((image) => (
                <tr key={image.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="h-12 w-12 overflow-hidden rounded-lg bg-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.url} alt={image.alt} className="h-full w-full object-cover" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{image.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
                      {image.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">{image.size}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">{image.uploadDate}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(image.id)}
                      className="text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {images.length === 0 && (
        <div className="rounded-xl bg-white py-12 text-center shadow-sm">
          <ImageIcon className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-600">Aucune image trouvée</p>
          <button
            onClick={handleUpload}
            className="mt-4 inline-flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700"
          >
            <Upload size={16} />
            <span>Télécharger votre première image</span>
          </button>
        </div>
      )}
    </div>
  );
}

function getDemoImages() {
  return [
    {
      id: "1",
      name: "cave-interieur.jpg",
      alt: "Intérieur de la cave",
      url: "/images/cave/interieur.jpg",
      category: "gallery",
      size: "2.4 MB",
      uploadDate: "12 oct. 2025",
    },
    {
      id: "2",
      name: "degustation-groupe.jpg",
      alt: "Dégustation en groupe",
      url: "/images/events/degustation.jpg",
      category: "events",
      size: "3.1 MB",
      uploadDate: "10 oct. 2025",
    },
    {
      id: "3",
      name: "chateau-margaux.jpg",
      alt: "Château Margaux",
      url: "/images/products/margaux.jpg",
      category: "products",
      size: "1.8 MB",
      uploadDate: "08 oct. 2025",
    },
    {
      id: "4",
      name: "rayon-champagnes.jpg",
      alt: "Rayon champagnes",
      url: "/images/gallery/champagnes.jpg",
      category: "gallery",
      size: "2.9 MB",
      uploadDate: "05 oct. 2025",
    },
  ];
}
