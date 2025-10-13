/**
 * Page de gestion des événements
 * Liste tous les événements avec filtres et statuts
 */

import Link from "next/link";
import { Plus, Search, Calendar, Users, MapPin } from "lucide-react";

export default async function EventsAdminPage() {
  // TODO: Récupérer les événements depuis Prisma
  const events = await getEvents();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Événements</h1>
          <p className="mt-2 text-gray-600">
            Gérez vos dégustations, masterclass et événements privés
          </p>
        </div>
        <Link
          href="/admin/events/new"
          className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Plus size={18} />
          <span>Créer un événement</span>
        </Link>
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col space-y-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:space-y-0 sm:space-x-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="search"
              placeholder="Rechercher un événement..."
              className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex space-x-2">
          <select className="rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option value="">Tous les types</option>
            <option value="TASTING">Dégustations</option>
            <option value="MASTERCLASS">Masterclass</option>
            <option value="PRIVATE_EVENT">Événements privés</option>
            <option value="SEASONAL">Événements saisonniers</option>
          </select>
          <select className="rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option value="">Tous les statuts</option>
            <option value="DRAFT">Brouillon</option>
            <option value="PUBLISHED">Publié</option>
            <option value="CANCELLED">Annulé</option>
            <option value="COMPLETED">Terminé</option>
          </select>
        </div>
      </div>

      {/* Liste des événements */}
      <div className="space-y-4">
        {events.map((event) => (
          <div
            key={event.id}
            className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusColors(event.status)}`}
                  >
                    {getStatusLabel(event.status)}
                  </span>
                  {event.featured && (
                    <span className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800">
                      ⭐ En vedette
                    </span>
                  )}
                </div>

                <p className="mt-2 line-clamp-2 text-sm text-gray-600">{event.description}</p>

                <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} />
                    <span>
                      {new Date(event.startDate).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  {event.maxAttendees && (
                    <div className="flex items-center space-x-2">
                      <Users size={16} />
                      <span>
                        {event.currentAttendees}/{event.maxAttendees} participants
                      </span>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <MapPin size={16} />
                    <span className="truncate">{event.location}</span>
                  </div>
                </div>
              </div>

              <div className="ml-6 flex flex-col items-end space-y-2">
                {event.price ? (
                  <p className="text-xl font-bold text-gray-900">{event.price.toFixed(2)} €</p>
                ) : (
                  <p className="text-lg font-semibold text-green-600">Gratuit</p>
                )}
                <Link
                  href={`/admin/events/${event.id}/edit`}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Modifier
                </Link>
              </div>
            </div>
          </div>
        ))}

        {events.length === 0 && (
          <div className="rounded-xl bg-white py-12 text-center shadow-sm">
            <Calendar className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600">Aucun événement trouvé</p>
            <Link
              href="/admin/events/new"
              className="mt-4 inline-flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700"
            >
              <Plus size={16} />
              <span>Créer votre premier événement</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

async function getEvents() {
  // TODO: Remplacer par requête Prisma réelle
  // const events = await prisma.event.findMany({
  //   orderBy: { startDate: 'desc' },
  //   include: { bookings: true },
  // });

  // Données de démo
  return [
    {
      id: "1",
      title: "Dégustation vins de Bourgogne",
      description:
        "Découvrez les grands crus de Bourgogne lors d'une dégustation commentée par notre sommelier.",
      type: "TASTING",
      status: "PUBLISHED",
      startDate: new Date("2025-10-20T19:00:00"),
      endDate: null,
      maxAttendees: 15,
      currentAttendees: 12,
      price: 45.0,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: true,
    },
    {
      id: "2",
      title: "Masterclass champagnes",
      description: "Une session exclusive pour tout savoir sur les champagnes et leur élaboration.",
      type: "MASTERCLASS",
      status: "PUBLISHED",
      startDate: new Date("2025-10-25T18:30:00"),
      endDate: null,
      maxAttendees: 10,
      currentAttendees: 8,
      price: 75.0,
      isFree: false,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: false,
    },
    {
      id: "3",
      title: "Soirée dégustation été",
      description: "Événement saisonnier spécial pour découvrir nos nouveautés estivales.",
      type: "SEASONAL",
      status: "DRAFT",
      startDate: new Date("2025-11-15T19:00:00"),
      endDate: null,
      maxAttendees: 20,
      currentAttendees: 0,
      price: null,
      isFree: true,
      location: "Cave Marli, 108 Avenue Jean GUITON, 17000 La Rochelle",
      featured: false,
    },
  ];
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    DRAFT: "Brouillon",
    PUBLISHED: "Publié",
    CANCELLED: "Annulé",
    COMPLETED: "Terminé",
  };
  return labels[status] || status;
}

function getStatusColors(status: string): string {
  const colors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-800",
    PUBLISHED: "bg-green-100 text-green-800",
    CANCELLED: "bg-red-100 text-red-800",
    COMPLETED: "bg-blue-100 text-blue-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}
