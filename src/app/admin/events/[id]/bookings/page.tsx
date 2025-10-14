/**
 * Page de gestion des réservations d'un événement
 * Affiche toutes les réservations avec statistiques et actions
 */

import Link from "next/link";
import { ArrowLeft, Calendar, Users, CheckCircle, Clock } from "lucide-react";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { BookingsClient } from "./bookings-client";

export const dynamic = "force-dynamic";
interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EventBookingsPage({ params }: PageProps) {
  const { id } = await params;
  const event = await getEventWithBookings(id);

  if (!event) {
    notFound();
  }

  const stats = calculateStats(event.bookings);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/admin/events"
          className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          <span>Retour aux événements</span>
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Réservations</h1>
        <div className="mt-2 flex items-center space-x-4 text-gray-600">
          <div className="flex items-center space-x-2">
            <Calendar size={18} />
            <span className="font-medium">{event.title}</span>
          </div>
          <span>•</span>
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
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total réservations</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="rounded-full bg-blue-100 p-3">
              <Users className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Confirmées</p>
              <p className="mt-2 text-3xl font-bold text-green-600">{stats.confirmed}</p>
            </div>
            <div className="rounded-full bg-green-100 p-3">
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">En attente</p>
              <p className="mt-2 text-3xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="rounded-full bg-yellow-100 p-3">
              <Clock className="text-yellow-600" size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total invités</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalGuests}</p>
            </div>
            <div className="rounded-full bg-purple-100 p-3">
              <Users className="text-purple-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Tableau des réservations */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Participant
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Contact</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Invités</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Statut</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {event.bookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">
                      {booking.firstName} {booking.lastName}
                    </p>
                    {booking.notes && (
                      <p className="mt-1 line-clamp-1 text-sm text-gray-600">{booking.notes}</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm">
                    <p className="text-gray-900">{booking.email}</p>
                    {booking.phone && <p className="text-gray-600">{booking.phone}</p>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-900">{booking.numberOfGuests}</span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusColors(booking.status)}`}
                  >
                    {getStatusLabel(booking.status)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(booking.createdAt).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </td>
                <td className="px-6 py-4 text-right">
                  <BookingsClient bookingId={booking.id} currentStatus={booking.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {event.bookings.length === 0 && (
          <div className="py-12 text-center">
            <Users className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600">Aucune réservation pour cet événement</p>
          </div>
        )}
      </div>
    </div>
  );
}

async function getEventWithBookings(id: string) {
  return await db.event.findUnique({
    where: { id },
    include: {
      bookings: {
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

function calculateStats(bookings: Array<{ status: string; numberOfGuests: number }>) {
  const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
  const pending = bookings.filter((b) => b.status === "PENDING").length;
  const totalGuests = bookings
    .filter((b) => b.status === "CONFIRMED")
    .reduce((sum, b) => sum + b.numberOfGuests, 0);

  return {
    total: bookings.length,
    confirmed,
    pending,
    totalGuests,
  };
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    PENDING: "En attente",
    CONFIRMED: "Confirmée",
    CANCELLED: "Annulée",
    COMPLETED: "Terminée",
  };
  return labels[status] || status;
}

function getStatusColors(status: string): string {
  const colors: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-800",
    CONFIRMED: "bg-green-100 text-green-800",
    CANCELLED: "bg-red-100 text-red-800",
    COMPLETED: "bg-blue-100 text-blue-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}
