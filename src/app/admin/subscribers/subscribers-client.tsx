"use client";

import { useState } from "react";
import { Users, Mail, Calendar } from "lucide-react";

type Subscriber = {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  preferences: string;
  isActive: boolean;
  confirmedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  unsubscribedAt: Date | null;
};

interface SubscribersClientProps {
  initialSubscribers: Subscriber[];
}

export function SubscribersClient({ initialSubscribers }: SubscribersClientProps) {
  const [subscribers, setSubscribers] = useState(initialSubscribers);
  const [selectedFilter, setSelectedFilter] = useState<"all" | "active" | "inactive">("all");

  function handleToggleStatus(id: string) {
    setSubscribers(
      subscribers.map((sub) => (sub.id === id ? { ...sub, isActive: !sub.isActive } : sub))
    );
  }

  const filteredSubscribers = subscribers.filter((sub) => {
    if (selectedFilter === "active") return sub.isActive;
    if (selectedFilter === "inactive") return !sub.isActive;
    return true;
  });

  return (
    <>
      {/* Filtres */}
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
    </>
  );
}
