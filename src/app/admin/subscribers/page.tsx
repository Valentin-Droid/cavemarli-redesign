/**
 * Page de gestion des abonnés à la newsletter
 * Permet de visualiser, rechercher et gérer les abonnés
 */

"use client";

import { useState } from "react";
import {
  Search,
  Users,
  Download,
  UserCheck,
  UserX,
  Mail,
  Calendar,
  TrendingUp,
} from "lucide-react";

export default function SubscribersAdminPage() {
  const [subscribers, setSubscribers] = useState(getDemoSubscribers());
  const [selectedFilter, setSelectedFilter] = useState<"all" | "active" | "inactive">("all");

  function handleToggleStatus(id: string) {
    setSubscribers(
      subscribers.map((sub) => (sub.id === id ? { ...sub, isActive: !sub.isActive } : sub))
    );
  }

  function handleExport() {
    // TODO: Implémenter l'export CSV
    alert("Export CSV à implémenter");
  }

  const filteredSubscribers = subscribers.filter((sub) => {
    if (selectedFilter === "active") return sub.isActive;
    if (selectedFilter === "inactive") return !sub.isActive;
    return true;
  });

  const stats = {
    total: subscribers.length,
    active: subscribers.filter((s) => s.isActive).length,
    inactive: subscribers.filter((s) => !s.isActive).length,
    thisWeek: subscribers.filter(
      (s) => new Date(s.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    ).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Abonnés Newsletter</h1>
          <p className="mt-2 text-gray-600">Gérez vos abonnés et leur préférences</p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Download size={18} />
          <span>Exporter (CSV)</span>
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total abonnés"
          value={stats.total}
          icon={<Users className="text-blue-600" size={24} />}
        />
        <StatCard
          title="Actifs"
          value={stats.active}
          icon={<UserCheck className="text-green-600" size={24} />}
        />
        <StatCard
          title="Inactifs"
          value={stats.inactive}
          icon={<UserX className="text-gray-600" size={24} />}
        />
        <StatCard
          title="Cette semaine"
          value={stats.thisWeek}
          icon={<TrendingUp className="text-purple-600" size={24} />}
          trend="+8"
        />
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col space-y-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="search"
              placeholder="Rechercher par email ou nom..."
              className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedFilter("all")}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selectedFilter === "all"
                ? "border-blue-600 bg-blue-50 text-blue-600"
                : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            Tous
          </button>
          <button
            onClick={() => setSelectedFilter("active")}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selectedFilter === "active"
                ? "border-blue-600 bg-blue-50 text-blue-600"
                : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            Actifs
          </button>
          <button
            onClick={() => setSelectedFilter("inactive")}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selectedFilter === "inactive"
                ? "border-blue-600 bg-blue-50 text-blue-600"
                : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            Inactifs
          </button>
        </div>
      </div>

      {/* Tableau des abonnés */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Abonné</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Préférences
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Statut</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Inscription
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredSubscribers.map((subscriber) => (
              <tr key={subscriber.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">
                      {subscriber.firstName && subscriber.lastName
                        ? `${subscriber.firstName} ${subscriber.lastName}`
                        : "Anonyme"}
                    </p>
                    {subscriber.confirmedAt && (
                      <p className="text-xs text-green-600">✓ Email confirmé</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <a
                    href={`mailto:${subscriber.email}`}
                    className="flex items-center space-x-2 text-sm text-gray-900 hover:text-blue-600"
                  >
                    <Mail size={14} />
                    <span>{subscriber.email}</span>
                  </a>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {JSON.parse(subscriber.preferences).map((pref: string) => (
                      <span
                        key={pref}
                        className="inline-flex rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800"
                      >
                        {pref}
                      </span>
                    ))}
                    {JSON.parse(subscriber.preferences).length === 0 && (
                      <span className="text-xs text-gray-500">Aucune</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {subscriber.isActive ? (
                    <span className="inline-flex items-center text-sm text-green-600">
                      <span className="mr-1.5 h-2 w-2 rounded-full bg-green-600" />
                      Actif
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-sm text-gray-600">
                      <span className="mr-1.5 h-2 w-2 rounded-full bg-gray-400" />
                      Inactif
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Calendar size={14} />
                    <span>
                      {new Date(subscriber.createdAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleToggleStatus(subscriber.id)}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    {subscriber.isActive ? "Désactiver" : "Activer"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredSubscribers.length === 0 && (
          <div className="py-12 text-center">
            <Users className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600">Aucun abonné trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: string;
}

function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className="mt-2 text-sm text-gray-600">
              <span className="font-semibold text-green-600">{trend}</span>
              <span className="ml-1">cette semaine</span>
            </p>
          )}
        </div>
        <div className="rounded-full bg-gray-50 p-3">{icon}</div>
      </div>
    </div>
  );
}

function getDemoSubscribers() {
  return [
    {
      id: "1",
      email: "marie.dupont@example.com",
      firstName: "Marie",
      lastName: "Dupont",
      preferences: '["vins", "événements"]',
      isActive: true,
      confirmedAt: new Date("2025-10-01T10:00:00"),
      createdAt: new Date("2025-10-01T10:00:00"),
      unsubscribedAt: null,
    },
    {
      id: "2",
      email: "jean.martin@example.com",
      firstName: "Jean",
      lastName: "Martin",
      preferences: '["vins", "spiritueux", "événements"]',
      isActive: true,
      confirmedAt: new Date("2025-09-15T14:30:00"),
      createdAt: new Date("2025-09-15T14:30:00"),
      unsubscribedAt: null,
    },
    {
      id: "3",
      email: "sophie.leroy@example.com",
      firstName: "Sophie",
      lastName: "Leroy",
      preferences: '["spiritueux"]',
      isActive: true,
      confirmedAt: new Date("2025-10-10T09:20:00"),
      createdAt: new Date("2025-10-10T09:20:00"),
      unsubscribedAt: null,
    },
    {
      id: "4",
      email: "pierre.dubois@example.com",
      firstName: null,
      lastName: null,
      preferences: "[]",
      isActive: false,
      confirmedAt: null,
      createdAt: new Date("2025-08-20T16:45:00"),
      unsubscribedAt: new Date("2025-09-01T10:00:00"),
    },
    {
      id: "5",
      email: "claire.bernard@example.com",
      firstName: "Claire",
      lastName: "Bernard",
      preferences: '["vins", "événements"]',
      isActive: true,
      confirmedAt: new Date("2025-10-11T11:15:00"),
      createdAt: new Date("2025-10-11T11:15:00"),
      unsubscribedAt: null,
    },
  ];
}
