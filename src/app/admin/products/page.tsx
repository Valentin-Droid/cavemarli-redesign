/**
 * Page de gestion des produits
 * Liste tous les produits avec filtres et recherche
 */

import Link from "next/link";
import { Plus, Search, Filter } from "lucide-react";

export default async function ProductsAdminPage() {
  // TODO: Récupérer les produits depuis Prisma
  const products = await getProducts();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Produits</h1>
          <p className="mt-2 text-gray-600">
            Gérez votre catalogue de vins, champagnes et spiritueux
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Plus size={18} />
          <span>Ajouter un produit</span>
        </Link>
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col space-y-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:space-y-0 sm:space-x-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="search"
              placeholder="Rechercher un produit..."
              className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex space-x-2">
          <select className="rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option value="">Toutes catégories</option>
            <option value="WINE">Vins</option>
            <option value="CHAMPAGNE">Champagnes</option>
            <option value="SPIRIT">Spiritueux</option>
          </select>
          <button className="flex items-center space-x-2 rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">
            <Filter size={18} />
            <span>Filtres</span>
          </button>
        </div>
      </div>

      {/* Tableau des produits */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Produit</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Catégorie</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Prix</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stock</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-12 w-12 flex-shrink-0 rounded-lg bg-gray-100" />
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      {product.vintage && (
                        <p className="text-sm text-gray-600">{product.vintage}</p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
                    {getCategoryLabel(product.category)}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-900">
                  {product.price ? `${product.price.toFixed(2)} €` : "-"}
                </td>
                <td className="px-6 py-4">
                  {product.inStock ? (
                    <span className="inline-flex items-center text-sm text-green-600">
                      <span className="mr-1.5 h-2 w-2 rounded-full bg-green-600" />
                      En stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-sm text-red-600">
                      <span className="mr-1.5 h-2 w-2 rounded-full bg-red-600" />
                      Rupture
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    Modifier
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-gray-600">Aucun produit trouvé</p>
            <Link
              href="/admin/products/new"
              className="mt-4 inline-flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700"
            >
              <Plus size={16} />
              <span>Ajouter votre premier produit</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

async function getProducts() {
  // TODO: Remplacer par requête Prisma réelle
  // const products = await prisma.product.findMany({
  //   orderBy: { createdAt: 'desc' },
  //   take: 50,
  // });

  // Données de démo
  return [
    {
      id: "1",
      name: "Château Margaux 2015",
      category: "WINE",
      vintage: 2015,
      price: 450.0,
      inStock: true,
    },
    {
      id: "2",
      name: "Dom Pérignon 2010",
      category: "CHAMPAGNE",
      vintage: 2010,
      price: 180.0,
      inStock: true,
    },
    {
      id: "3",
      name: "Hennessy XO",
      category: "COGNAC",
      vintage: null,
      price: 120.0,
      inStock: false,
    },
  ];
}

function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    WINE: "Vin",
    CHAMPAGNE: "Champagne",
    SPIRIT: "Spiritueux",
    WHISKY: "Whisky",
    RUM: "Rhum",
    GIN: "Gin",
    VODKA: "Vodka",
    COGNAC: "Cognac",
    ARMAGNAC: "Armagnac",
    OTHER: "Autre",
  };
  return labels[category] || category;
}
