/**
 * Page de gestion des abonnés à la newsletter
 * Permet de visualiser, rechercher et gérer les abonnés
 */

import { Search, Users, Download, UserCheck, UserX, TrendingUp } from "lucide-react";
import { db } from "@/lib/db";
import { SubscribersClient } from "./subscribers-client";

export const dynamic = "force-dynamic";
export default async function SubscribersAdminPage() {
  const subscribers = await getSubscribers();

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
        <button className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700">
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
      </div>

      {/* Liste des abonnés */}
      <SubscribersClient initialSubscribers={subscribers} />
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

async function getSubscribers() {
  return await db.subscriber.findMany({
    orderBy: { createdAt: "desc" },
  });
}
