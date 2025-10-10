import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookOpen, Calendar, Tag } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog & Actualités | Cave Marli',
  description: 'Conseils, accords mets-vins, actualités et découvertes autour du vin, whisky et spiritueux.',
};

const blogPosts = [
  {
    id: 1,
    title: 'Comment choisir un vin pour les fêtes',
    excerpt: 'Découvrez nos conseils pour sélectionner les meilleurs vins qui sublimeront vos repas festifs et raviront vos invités.',
    category: 'Conseils',
    categoryColor: 'bg-blue-100 text-blue-800',
    date: '2025-10-05',
    readTime: '5 min',
    image: '/placeholder-wine.jpg',
  },
  {
    id: 2,
    title: 'Accords whisky et chocolat',
    excerpt: 'Une alliance surprenante qui révèle des saveurs insoupçonnées. Nos recommandations pour des mariages parfaits.',
    category: 'Accords mets-vins',
    categoryColor: 'bg-amber-100 text-amber-800',
    date: '2025-10-01',
    readTime: '7 min',
    image: '/placeholder-whisky.jpg',
  },
  {
    id: 3,
    title: 'Les nouveaux millésimes 2024',
    excerpt: 'Découvrez les millésimes exceptionnels de 2024 qui rejoignent notre cave. Qualité et caractère au rendez-vous.',
    category: 'Actualités',
    categoryColor: 'bg-green-100 text-green-800',
    date: '2025-09-28',
    readTime: '6 min',
    image: '/placeholder-cellar.jpg',
  },
  {
    id: 4,
    title: 'Guide des champagnes pour amateurs',
    excerpt: 'Du brut au millésimé, apprenez à reconnaître et apprécier les différents styles de champagne selon vos goûts.',
    category: 'Découvertes',
    categoryColor: 'bg-purple-100 text-purple-800',
    date: '2025-09-22',
    readTime: '8 min',
    image: '/placeholder-champagne.jpg',
  },
  {
    id: 5,
    title: 'Découverte des rhums agricoles',
    excerpt: 'Plongez dans l\'univers fascinant des rhums agricoles antillais. Histoire, fabrication et dégustation.',
    category: 'Découvertes',
    categoryColor: 'bg-purple-100 text-purple-800',
    date: '2025-09-18',
    readTime: '6 min',
    image: '/placeholder-rum.jpg',
  },
  {
    id: 6,
    title: 'Vins bio et biodynamiques',
    excerpt: 'Comprendre les différences entre vins conventionnels, biologiques et biodynamiques. Notre sélection coup de coeur.',
    category: 'Conseils',
    categoryColor: 'bg-blue-100 text-blue-800',
    date: '2025-09-12',
    readTime: '5 min',
    image: '/placeholder-bio.jpg',
  },
  {
    id: 7,
    title: 'Les vins de Bourgogne à (re)découvrir',
    excerpt: 'Terroirs d\'exception et domaines confidentiels : notre sélection de pépites bourguignonnes pour tous les budgets.',
    category: 'Découvertes',
    categoryColor: 'bg-purple-100 text-purple-800',
    date: '2025-09-05',
    readTime: '7 min',
    image: '/placeholder-burgundy.jpg',
  },
  {
    id: 8,
    title: 'Accords fromages et vins régionaux',
    excerpt: 'Les mariages terroir qui fonctionnent toujours. Nos suggestions pour sublimer votre plateau de fromages.',
    category: 'Accords mets-vins',
    categoryColor: 'bg-amber-100 text-amber-800',
    date: '2025-08-30',
    readTime: '6 min',
    image: '/placeholder-cheese.jpg',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <BookOpen className="h-4 w-4" />
            Blog & Actualités
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Conseils, Découvertes & Actualités
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Plongez dans l'univers passionnant du vin, des spiritueux et de la gastronomie.
            Nos experts partagent leurs conseils, coups de coeur et actualités pour enrichir vos dégustations.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.id} href="#" className="group">
                <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-48 bg-neutral-200 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${post.categoryColor}`}>
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-neutral-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </time>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-3 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-neutral-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                      Lire la suite
                      <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 md:py-24 bg-neutral-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Tag className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Restez informé de nos actualités
            </h2>
            <p className="text-lg text-neutral-300 mb-8">
              Recevez nos conseils d'experts, découvertes et offres exclusives directement dans votre boîte mail.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-3 rounded-lg bg-white text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <Button size="lg" className="sm:w-auto">
                S'inscrire
              </Button>
            </form>
            <p className="text-sm text-neutral-400 mt-4">
              Pas de spam, désabonnement possible à tout moment.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
