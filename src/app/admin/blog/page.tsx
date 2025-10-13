/**
 * Page de gestion du blog
 * Liste tous les articles avec filtres et statuts
 */

import Link from "next/link";
import { Plus, Search, FileText, Eye } from "lucide-react";

export default async function BlogAdminPage() {
  // TODO: Récupérer les articles depuis Prisma
  const posts = await getPosts();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blog</h1>
          <p className="mt-2 text-gray-600">Gérez vos articles et actualités</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Plus size={18} />
          <span>Nouvel article</span>
        </Link>
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col space-y-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:space-y-0 sm:space-x-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="search"
              placeholder="Rechercher un article..."
              className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex space-x-2">
          <select className="rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option value="">Tous les statuts</option>
            <option value="DRAFT">Brouillon</option>
            <option value="PUBLISHED">Publié</option>
            <option value="ARCHIVED">Archivé</option>
          </select>
          <select className="rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option value="">Toutes catégories</option>
            <option value="actualites">Actualités</option>
            <option value="vins">Vins</option>
            <option value="conseils">Conseils</option>
            <option value="evenements">Événements</option>
          </select>
        </div>
      </div>

      {/* Liste des articles */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-1 space-x-4">
                {/* Image de couverture */}
                <div className="h-24 w-32 flex-shrink-0 rounded-lg bg-gray-100">
                  {post.coverImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.coverImage}
                      alt={post.coverImageAlt || post.title}
                      className="h-full w-full rounded-lg object-cover"
                    />
                  )}
                </div>

                {/* Contenu */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-gray-900">{post.title}</h3>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusColors(post.status)}`}
                        >
                          {getStatusLabel(post.status)}
                        </span>
                      </div>

                      {post.excerpt && (
                        <p className="mt-2 line-clamp-2 text-sm text-gray-600">{post.excerpt}</p>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        {post.category && (
                          <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
                            {post.category}
                          </span>
                        )}
                        {post.tags &&
                          JSON.parse(post.tags).map((tag: string) => (
                            <span
                              key={tag}
                              className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                            >
                              #{tag}
                            </span>
                          ))}
                      </div>

                      <div className="mt-3 flex items-center space-x-4 text-xs text-gray-500">
                        <span>Par {post.author}</span>
                        <span>•</span>
                        <span>
                          {post.publishedAt
                            ? new Date(post.publishedAt).toLocaleDateString("fr-FR", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })
                            : "Non publié"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="ml-6 flex flex-col items-end space-y-2">
                {post.status === "PUBLISHED" && (
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900"
                  >
                    <Eye size={16} />
                    <span>Voir</span>
                  </Link>
                )}
                <Link
                  href={`/admin/blog/${post.id}/edit`}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Modifier
                </Link>
              </div>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <div className="rounded-xl bg-white py-12 text-center shadow-sm">
            <FileText className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600">Aucun article trouvé</p>
            <Link
              href="/admin/blog/new"
              className="mt-4 inline-flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700"
            >
              <Plus size={16} />
              <span>Créer votre premier article</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

async function getPosts() {
  // TODO: Remplacer par requête Prisma réelle
  // const posts = await prisma.post.findMany({
  //   orderBy: { createdAt: 'desc' },
  // });

  // Données de démo
  return [
    {
      id: "1",
      slug: "decouverte-vins-bourgogne",
      title: "À la découverte des vins de Bourgogne",
      excerpt:
        "Plongez dans l'univers fascinant des vins de Bourgogne, entre tradition et excellence.",
      content: "...",
      coverImage: null,
      coverImageAlt: null,
      category: "vins",
      tags: '["bourgogne", "dégustation", "france"]',
      status: "PUBLISHED",
      author: "Cave Marli",
      publishedAt: new Date("2025-10-10T10:00:00"),
      createdAt: new Date("2025-10-09T15:00:00"),
    },
    {
      id: "2",
      slug: "guide-choisir-champagne",
      title: "Guide pratique pour choisir son champagne",
      excerpt: "Tous nos conseils pour sélectionner le champagne idéal selon l'occasion.",
      content: "...",
      coverImage: null,
      coverImageAlt: null,
      category: "conseils",
      tags: '["champagne", "guide", "fêtes"]',
      status: "PUBLISHED",
      author: "Cave Marli",
      publishedAt: new Date("2025-10-05T14:00:00"),
      createdAt: new Date("2025-10-04T10:00:00"),
    },
    {
      id: "3",
      slug: "nouveautes-automne-2025",
      title: "Les nouveautés de l'automne 2025",
      excerpt: "Découvrez notre sélection exclusive de vins pour la saison automnale.",
      content: "...",
      coverImage: null,
      coverImageAlt: null,
      category: "actualites",
      tags: '["nouveautés", "automne", "sélection"]',
      status: "DRAFT",
      author: "Cave Marli",
      publishedAt: null,
      createdAt: new Date("2025-10-12T09:00:00"),
    },
  ];
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    DRAFT: "Brouillon",
    PUBLISHED: "Publié",
    ARCHIVED: "Archivé",
  };
  return labels[status] || status;
}

function getStatusColors(status: string): string {
  const colors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-800",
    PUBLISHED: "bg-green-100 text-green-800",
    ARCHIVED: "bg-orange-100 text-orange-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}
