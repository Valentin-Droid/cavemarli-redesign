/**
 * Page de création d'un nouvel article de blog
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Eye } from "lucide-react";
import Link from "next/link";
import { ImageUpload } from "@/components/admin/image-upload";

export default function NewPostPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    imageUrl: "",
    category: "",
    tags: "",
    status: "DRAFT",
    author: "Cave Marli",
  });

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function handleTitleChange(title: string) {
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title),
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push("/admin/blog");
        router.refresh();
      } else {
        alert("Erreur lors de la création de l'article");
      }
    } catch (error) {
      console.error("Erreur lors de la création de l'article:", error);
      alert("Erreur lors de la création de l'article");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/admin/blog"
          className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          <span>Retour aux articles</span>
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Nouvel article</h1>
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
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Ex: À la découverte des vins de Bourgogne"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Slug (URL) *</label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="a-la-decouverte-des-vins-de-bourgogne"
              />
              <p className="mt-1 text-xs text-gray-500">
                L&apos;URL de l&apos;article : /blog/{formData.slug || "slug-de-l-article"}
              </p>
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
                rows={12}
                required
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 font-mono text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Rédigez le contenu de votre article en Markdown...

# Titre principal

## Sous-titre

Votre texte ici...

- Liste à puces
- Deuxième élément

**Texte en gras** et *texte en italique*"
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
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Catégorie</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="">Sélectionner une catégorie</option>
                <option value="actualites">Actualités</option>
                <option value="vins">Vins</option>
                <option value="conseils">Conseils</option>
                <option value="evenements">Événements</option>
                <option value="degustation">Dégustation</option>
                <option value="accords">Accords mets-vins</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Tags (séparés par des virgules)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="bourgogne, dégustation, france"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Auteur *</label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Cave Marli"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Statut *</label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="DRAFT">Brouillon</option>
                <option value="PUBLISHED">Publié</option>
                <option value="ARCHIVED">Archivé</option>
              </select>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">SEO (optionnel)</h2>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Meta titre
                <span className="ml-2 text-xs font-normal text-gray-500">
                  (Par défaut : titre de l&apos;article)
                </span>
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Titre optimisé pour les moteurs de recherche"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Meta description
                <span className="ml-2 text-xs font-normal text-gray-500">
                  (Par défaut : excerpt)
                </span>
              </label>
              <textarea
                rows={2}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Description optimisée pour les moteurs de recherche (150-160 caractères)"
              />
            </div>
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
            {formData.status === "PUBLISHED" && formData.slug && (
              <Link
                href={`/blog/${formData.slug}`}
                target="_blank"
                className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900"
              >
                <Eye size={16} />
                <span>Prévisualiser</span>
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
