/**
 * Page de gestion des messages de contact
 * Affiche et permet de gérer les messages reçus via le formulaire de contact
 */

import { Search, Mail } from "lucide-react";
import { db } from "@/lib/db";
import { MessagesClient } from "./messages-client";

export const dynamic = "force-dynamic";
export default async function MessagesAdminPage() {
  const messages = await getMessages();
  const unreadCount = messages.filter((msg) => !msg.isRead && !msg.isArchived).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="mt-2 text-gray-600">
            Gérez les messages reçus via le formulaire de contact
          </p>
        </div>
        {unreadCount > 0 && (
          <div className="rounded-lg bg-orange-100 px-4 py-2">
            <p className="text-sm font-semibold text-orange-800">
              {unreadCount} message{unreadCount > 1 ? "s" : ""} non lu
              {unreadCount > 1 ? "s" : ""}
            </p>
          </div>
        )}
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col space-y-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="search"
              placeholder="Rechercher un message..."
              className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Liste des messages */}
      <MessagesClient initialMessages={messages} />

      {messages.length === 0 && (
        <div className="rounded-xl bg-white py-12 text-center shadow-sm">
          <Mail className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-600">Aucun message</p>
        </div>
      )}
    </div>
  );
}

async function getMessages() {
  return await db.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
}
