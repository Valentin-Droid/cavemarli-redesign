/**
 * Page de gestion des messages de contact
 * Affiche et permet de gérer les messages reçus via le formulaire de contact
 */

"use client";

import { useState } from "react";
import { Search, Mail, MailOpen, Archive, Trash2, Phone, Calendar } from "lucide-react";

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState(getDemoMessages());
  const [selectedFilter, setSelectedFilter] = useState<"all" | "unread" | "archived">("all");

  function handleMarkAsRead(id: string) {
    setMessages(
      messages.map((msg) => (msg.id === id ? { ...msg, isRead: true, isArchived: false } : msg))
    );
  }

  function handleMarkAsUnread(id: string) {
    setMessages(messages.map((msg) => (msg.id === id ? { ...msg, isRead: false } : msg)));
  }

  function handleArchive(id: string) {
    setMessages(
      messages.map((msg) => (msg.id === id ? { ...msg, isArchived: true, isRead: true } : msg))
    );
  }

  function handleDelete(id: string) {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce message ?")) {
      setMessages(messages.filter((msg) => msg.id !== id));
    }
  }

  const filteredMessages = messages.filter((msg) => {
    if (selectedFilter === "unread") return !msg.isRead && !msg.isArchived;
    if (selectedFilter === "archived") return msg.isArchived;
    return !msg.isArchived; // "all" montre tout sauf les archivés
  });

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
            onClick={() => setSelectedFilter("unread")}
            className={`flex items-center space-x-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selectedFilter === "unread"
                ? "border-blue-600 bg-blue-50 text-blue-600"
                : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <span>Non lus</span>
            {unreadCount > 0 && (
              <span className="rounded-full bg-orange-600 px-2 py-0.5 text-xs text-white">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setSelectedFilter("archived")}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selectedFilter === "archived"
                ? "border-blue-600 bg-blue-50 text-blue-600"
                : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            Archivés
          </button>
        </div>
      </div>

      {/* Liste des messages */}
      <div className="space-y-3">
        {filteredMessages.map((message) => (
          <div
            key={message.id}
            className={`rounded-xl bg-white p-6 shadow-sm transition-all hover:shadow-md ${
              !message.isRead && !message.isArchived ? "border-l-4 border-blue-600 bg-blue-50" : ""
            } ${message.isArchived ? "opacity-70" : ""}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {/* En-tête du message */}
                <div className="flex items-center space-x-3">
                  {!message.isRead && !message.isArchived ? (
                    <Mail className="flex-shrink-0 text-blue-600" size={20} />
                  ) : (
                    <MailOpen className="flex-shrink-0 text-gray-400" size={20} />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {message.firstName} {message.lastName}
                      </h3>
                      {!message.isRead && !message.isArchived && (
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                      )}
                      {message.isArchived && (
                        <span className="rounded-full bg-gray-200 px-2 py-1 text-xs font-medium text-gray-700">
                          Archivé
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-3 text-sm text-gray-600">
                      <span className="flex items-center space-x-1">
                        <Mail size={14} />
                        <a
                          href={`mailto:${message.email}`}
                          className="hover:text-blue-600 hover:underline"
                        >
                          {message.email}
                        </a>
                      </span>
                      {message.phone && (
                        <span className="flex items-center space-x-1">
                          <Phone size={14} />
                          <a
                            href={`tel:${message.phone}`}
                            className="hover:text-blue-600 hover:underline"
                          >
                            {message.phone}
                          </a>
                        </span>
                      )}
                      <span className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>
                          {new Date(message.createdAt).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sujet et message */}
                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-900">Sujet : {message.subject}</p>
                  <p className="mt-2 text-sm whitespace-pre-wrap text-gray-700">
                    {message.message}
                  </p>
                </div>

                {/* Réponse si existante */}
                {message.repliedAt && (
                  <div className="mt-4 rounded-lg bg-green-50 p-4">
                    <p className="text-xs font-medium text-green-800">
                      Répondu le{" "}
                      {new Date(message.repliedAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="ml-6 flex flex-col space-y-2">
                {!message.isArchived && (
                  <>
                    {!message.isRead ? (
                      <button
                        onClick={() => handleMarkAsRead(message.id)}
                        className="flex items-center space-x-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-700"
                        title="Marquer comme lu"
                      >
                        <MailOpen size={16} />
                        <span>Marquer comme lu</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleMarkAsUnread(message.id)}
                        className="flex items-center space-x-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium whitespace-nowrap text-gray-700 transition-colors hover:bg-gray-50"
                        title="Marquer comme non lu"
                      >
                        <Mail size={16} />
                        <span>Non lu</span>
                      </button>
                    )}
                    <button
                      onClick={() => handleArchive(message.id)}
                      className="flex items-center space-x-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium whitespace-nowrap text-gray-700 transition-colors hover:bg-gray-50"
                      title="Archiver"
                    >
                      <Archive size={16} />
                      <span>Archiver</span>
                    </button>
                  </>
                )}
                <button
                  onClick={() => handleDelete(message.id)}
                  className="flex items-center space-x-2 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium whitespace-nowrap text-red-600 transition-colors hover:bg-red-50"
                  title="Supprimer"
                >
                  <Trash2 size={16} />
                  <span>Supprimer</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredMessages.length === 0 && (
          <div className="rounded-xl bg-white py-12 text-center shadow-sm">
            <Mail className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600">
              {selectedFilter === "unread" && "Aucun message non lu"}
              {selectedFilter === "archived" && "Aucun message archivé"}
              {selectedFilter === "all" && "Aucun message"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function getDemoMessages() {
  return [
    {
      id: "1",
      firstName: "Jean",
      lastName: "Dupont",
      email: "jean.dupont@example.com",
      phone: "06 12 34 56 78",
      subject: "Demande de devis pour événement privé",
      message:
        "Bonjour,\n\nJe souhaiterais organiser une dégustation privée pour environ 20 personnes le 15 novembre. Pourriez-vous me faire parvenir un devis ?\n\nCordialement,\nJean Dupont",
      isRead: false,
      isArchived: false,
      repliedAt: null,
      createdAt: new Date("2025-10-12T14:30:00"),
    },
    {
      id: "2",
      firstName: "Marie",
      lastName: "Martin",
      email: "marie.martin@example.com",
      phone: "06 98 76 54 32",
      subject: "Question sur un produit",
      message:
        "Bonjour,\n\nJ'aimerais savoir si vous avez en stock le Château Margaux 2015 et quel est son prix.\n\nMerci d'avance.",
      isRead: true,
      isArchived: false,
      repliedAt: new Date("2025-10-11T16:00:00"),
      createdAt: new Date("2025-10-11T10:15:00"),
    },
    {
      id: "3",
      firstName: "Pierre",
      lastName: "Dubois",
      email: "p.dubois@example.com",
      phone: null,
      subject: "Réservation dégustation",
      message:
        "Bonjour,\n\nJe souhaite réserver 2 places pour la dégustation de vins de Bourgogne du 20 octobre.\n\nCordialement",
      isRead: false,
      isArchived: false,
      repliedAt: null,
      createdAt: new Date("2025-10-12T09:45:00"),
    },
    {
      id: "4",
      firstName: "Sophie",
      lastName: "Leroy",
      email: "sophie.leroy@example.com",
      phone: "07 11 22 33 44",
      subject: "Horaires d'ouverture",
      message: "Bonjour,\n\nPouvez-vous me confirmer vos horaires d'ouverture le samedi ?\n\nMerci",
      isRead: true,
      isArchived: true,
      repliedAt: new Date("2025-10-10T11:30:00"),
      createdAt: new Date("2025-10-10T09:20:00"),
    },
  ];
}
