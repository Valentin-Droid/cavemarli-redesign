/**
 * Page d'édition d'un article de blog existant
 */

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import { use } from "react";
import { ImageUpload } from "@/components/admin/image-upload";

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [post, setPost] = useState<Record<string, unknown> | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    imageUrl: "",
    category: "",
    published: false,
    featured: false,
  });

  useEffect(() => {
    async function fetchPost() {
      try {
        const response = await fetch(`/api/admin/posts/${id}`);
        if (response.ok) {
          const data = await response.json();
          setPost(data);
          setFormData({
            title: data.title || "",
            excerpt: data.excerpt || "",
            content: data.content || "",
            imageUrl: data.imageUrl || "",
            category: data.category || "",
            published: data.published ?? false,
            featured: data.featured ?? false,
          });
        }
      } catch (error) {
        console.error("Erreur lors du chargement de l'article:", error);
      }
    }

    fetchPost();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`/api/admin/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push("/admin/blog");
        router.refresh();
      } else {
        alert("Erreur lors de la mise à jour de l'article");
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour de l'article:", error);
      alert("Erreur lors de la mise à jour de l'article");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) {
      return;
    }

    setIsDeleting(true);

    try {
      const response = await fetch(`/api/admin/posts/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        router.push("/admin/blog");
        router.refresh();
      } else {
        alert("Erreur lors de la suppression de l'article");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression de l'article:", error);
      alert("Erreur lors de la suppression de l'article");
    } finally {
      setIsDeleting(false);
    }
  }

  if (!post) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/admin/blog"
            className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={16} />
            <span>Retour aux articles</span>
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-gray-900">Modifier l&apos;article</h1>
        </div>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="flex items-center space-x-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
        >
          <Trash2 size={18} />
          <span>{isDeleting ? "Suppression..." : "Supprimer"}</span>
        </button>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contenu principal */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">Contenu</h2>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Titre *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Ex: À la découverte des vins de Bourgogne"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Résumé (excerpt)
              </label>
              <textarea
                rows={2}
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Un court résumé de l'article (affiché dans les listes)"
              />
            </div>

            <div>
              <ImageUpload
                value={formData.imageUrl}
                onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                folder="blog"
                label="Image de couverture"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Contenu *</label>
              <textarea
                rows={16}
                required
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 font-mono text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Rédigez le contenu de votre article..."
              />
              <p className="mt-1 text-xs text-gray-500">
                Vous pouvez utiliser la syntaxe Markdown pour formater votre contenu
              </p>
            </div>
          </div>
        </div>

        {/* Métadonnées */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">Métadonnées</h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">Catégorie</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Ex: Actualités, Vins, Conseils, etc."
              />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Article publié</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <span className="text-sm font-medium text-gray-700">Article mis en avant</span>
                <p className="text-xs text-gray-500">
                  L&apos;article apparaîtra en priorité sur la page d&apos;accueil
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              href="/admin/blog"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Annuler
            </Link>
            {formData.published && post && "slug" in post && (
              <Link
                href={`/blog/${post.slug}`}
                target="_blank"
                className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900"
              >
                <Eye size={16} />
                <span>Voir l&apos;article</span>
              </Link>
            )}
          </div>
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
