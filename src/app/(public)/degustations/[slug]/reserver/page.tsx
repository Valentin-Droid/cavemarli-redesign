/**
 * Page de réservation d'un événement
 * Public page for booking an event
 */

import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Calendar, MapPin, Users, Euro } from "lucide-react";
import { BookingForm } from "./booking-form";

export const dynamic = "force-dynamic";
export default async function ReserverPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const event = await db.event.findUnique({
    where: { slug },
  });

  if (!event || event.status !== "PUBLISHED") {
    notFound();
  }

  const isFull = event.maxAttendees ? event.currentAttendees >= event.maxAttendees : false;
  const spotsLeft = event.maxAttendees ? event.maxAttendees - event.currentAttendees : null;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto max-w-4xl px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">{event.title}</h1>
          <p className="mt-2 text-lg text-gray-600">Réservez votre place</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Event Info */}
          <div className="space-y-6 lg:col-span-1">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Détails de l&apos;événement
              </h2>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Calendar className="mt-0.5 flex-shrink-0 text-orange-600" size={20} />
                  <div>
                    <p className="font-medium text-gray-900">
                      {new Date(event.startDate).toLocaleDateString("fr-FR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(event.startDate).toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {event.endDate &&
                        ` - ${new Date(event.endDate).toLocaleTimeString("fr-FR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}`}
                    </p>
                  </div>
                </div>

                {event.location && (
                  <div className="flex items-start space-x-3">
                    <MapPin className="mt-0.5 flex-shrink-0 text-orange-600" size={20} />
                    <p className="text-gray-700">{event.location}</p>
                  </div>
                )}

                {event.maxAttendees && (
                  <div className="flex items-start space-x-3">
                    <Users className="mt-0.5 flex-shrink-0 text-orange-600" size={20} />
                    <div>
                      <p className="text-gray-700">
                        {event.currentAttendees} / {event.maxAttendees} places
                      </p>
                      {spotsLeft !== null && spotsLeft > 0 && (
                        <p className="text-sm text-gray-600">{spotsLeft} places restantes</p>
                      )}
                      {isFull && <p className="text-sm font-medium text-red-600">Complet</p>}
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-3">
                  <Euro className="mt-0.5 flex-shrink-0 text-orange-600" size={20} />
                  <p className="text-lg font-semibold text-gray-900">
                    {event.isFree ? "Gratuit" : `${event.price?.toFixed(2)} €`}
                  </p>
                </div>
              </div>

              {event.description && (
                <div className="mt-6 border-t border-gray-200 pt-6">
                  <h3 className="mb-2 font-medium text-gray-900">Description</h3>
                  <p className="text-sm text-gray-600">{event.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold text-gray-900">
                Formulaire de réservation
              </h2>

              {isFull ? (
                <div className="rounded-lg bg-red-50 p-4 text-center">
                  <p className="font-medium text-red-800">Désolé, cet événement est complet.</p>
                  <p className="mt-1 text-sm text-red-600">
                    Contactez-nous pour être mis sur liste d&apos;attente.
                  </p>
                </div>
              ) : (
                <BookingForm
                  eventId={event.id}
                  eventTitle={event.title}
                  eventPrice={event.price || undefined}
                  isFree={event.isFree}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
