"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wine, CalendarDays, Loader2 } from "lucide-react";
import Link from "next/link";
import { fr } from "date-fns/locale";

interface TastingEvent {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  startDate: string;
  endDate: string | null;
  maxAttendees: number | null;
  currentAttendees: number;
  price: number | null;
  isFree: boolean;
  location: string;
  spotsLeft: number | null;
  isFull: boolean;
}

function TastingCalendarContent() {
  const searchParams = useSearchParams();
  const eventFilter = searchParams.get("event");

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [month, setMonth] = useState<Date>(new Date()); // Initialiser avec le mois actuel
  const [events, setEvents] = useState<TastingEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch events from API
  useEffect(() => {
    async function fetchEvents() {
      try {
        setIsLoading(true);
        const response = await fetch("/api/events");

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const data = await response.json();
        setEvents(data);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Impossible de charger les événements");
      } finally {
        setIsLoading(false);
      }
    }

    fetchEvents();
  }, []);

  // Auto-select event based on URL parameter
  useEffect(() => {
    if (eventFilter && events.length > 0 && !selectedDate) {
      // Chercher un événement dont le titre contient le mot-clé
      const matchingEvent = events.find((event) =>
        event.title.toLowerCase().includes(eventFilter.toLowerCase())
      );

      if (matchingEvent) {
        const eventDate = new Date(matchingEvent.startDate);
        setSelectedDate(eventDate);
        setMonth(eventDate); // Naviguer au bon mois
      }
    }
  }, [eventFilter, events, selectedDate]);

  // Trouver l'événement pour la date sélectionnée
  const selectedEvent = events.find((event) => {
    const eventDate = new Date(event.startDate);
    return (
      selectedDate &&
      eventDate.getDate() === selectedDate.getDate() &&
      eventDate.getMonth() === selectedDate.getMonth() &&
      eventDate.getFullYear() === selectedDate.getFullYear()
    );
  });

  // Fonction pour vérifier si une date a un événement
  const hasEvent = (date: Date) => {
    return events.some((event) => {
      const eventDate = new Date(event.startDate);
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      );
    });
  };

  // Fonction pour obtenir le type d'événement
  const getEventType = (date: Date) => {
    const event = events.find((e) => {
      const eventDate = new Date(e.startDate);
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      );
    });
    return event?.type;
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-bordeaux-primary" />
        <span className="ml-2 text-gray-600">Chargement des événements...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-6 text-center">
        <p className="text-red-800">{error}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Calendrier */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="text-bordeaux-primary h-6 w-6" />
            Sélectionnez une date
          </CardTitle>
          <CardDescription>
            Cliquez sur une date en surbrillance pour voir les détails de la dégustation
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            month={month}
            onMonthChange={setMonth}
            locale={fr}
            className="rounded-md border-0"
            modifiers={{
              tasting: (date) => getEventType(date) === "TASTING",
              masterclass: (date) => getEventType(date) === "MASTERCLASS",
              privateEvent: (date) => getEventType(date) === "PRIVATE_EVENT",
              seasonal: (date) => getEventType(date) === "SEASONAL",
            }}
            modifiersClassNames={{
              tasting: "bg-bordeaux-primary/20 text-bordeaux-primary hover:bg-bordeaux-primary/30 font-bold",
              masterclass: "bg-gold/20 text-gold-dark hover:bg-gold/30 font-bold",
              privateEvent: "bg-purple-100 text-purple-700 hover:bg-purple-200 font-bold",
              seasonal: "bg-green-100 text-green-700 hover:bg-green-200 font-bold",
            }}
            disabled={(date) => !hasEvent(date)}
          />
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
            <div className="flex items-center gap-2">
              <div className="bg-bordeaux-primary/20 border-bordeaux-primary h-4 w-4 rounded border" />
              <span className="text-muted-foreground">Dégustation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-gold/20 border-gold-dark h-4 w-4 rounded border" />
              <span className="text-muted-foreground">Masterclass</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded border border-purple-700 bg-purple-100" />
              <span className="text-muted-foreground">Événement privé</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded border border-green-700 bg-green-100" />
              <span className="text-muted-foreground">Saisonnier</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Détails de l'événement */}
      <Card className="border-bordeaux-primary/20 border-2">
        <CardHeader>
          <CardTitle>Détails de la dégustation</CardTitle>
          <CardDescription>
            {selectedEvent
              ? "Informations sur la dégustation sélectionnée"
              : "Sélectionnez une date dans le calendrier"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {selectedEvent ? (
            <div className="space-y-6">
              {/* Badge du type */}
              <div className="flex items-center justify-between">
                <Badge variant="default" className="text-sm">
                  {selectedEvent.type === "TASTING"
                    ? "Dégustation"
                    : selectedEvent.type === "MASTERCLASS"
                      ? "Masterclass"
                      : selectedEvent.type === "PRIVATE_EVENT"
                        ? "Événement privé"
                        : "Événement"}
                </Badge>
                {!selectedEvent.isFull && selectedEvent.spotsLeft !== null && (
                  <Badge
                    variant={selectedEvent.spotsLeft < 5 ? "destructive" : "secondary"}
                    className="text-sm"
                  >
                    {selectedEvent.spotsLeft}{" "}
                    {selectedEvent.spotsLeft === 1 ? "place" : "places"}
                  </Badge>
                )}
                {selectedEvent.isFull && (
                  <Badge variant="destructive" className="text-sm">
                    Complet
                  </Badge>
                )}
              </div>

              {/* Icône et titre */}
              <div className="flex items-start gap-4">
                <div className="from-bordeaux-primary to-bordeaux-dark flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br">
                  <Wine className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-charcoal mb-2 text-xl font-bold">{selectedEvent.title}</h3>
                  <p className="text-slate text-sm">
                    {new Date(selectedEvent.startDate).toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Informations */}
              <div className="bg-muted/50 space-y-3 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Horaire</span>
                  <span className="text-charcoal font-semibold">
                    {new Date(selectedEvent.startDate).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    {selectedEvent.endDate &&
                      ` - ${new Date(selectedEvent.endDate).toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Lieu</span>
                  <span className="text-charcoal max-w-[200px] truncate text-right font-semibold">
                    {selectedEvent.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Tarif</span>
                  <span className="text-gold text-xl font-bold">
                    {selectedEvent.isFree
                      ? "Gratuit"
                      : `${selectedEvent.price?.toFixed(2)} €`}
                  </span>
                </div>
              </div>

              {/* Description */}
              {selectedEvent.description && (
                <div>
                  <h4 className="text-charcoal mb-2 font-semibold">Description :</h4>
                  <p className="text-slate text-sm">{selectedEvent.description}</p>
                </div>
              )}

              {/* Avertissement si peu de places */}
              {!selectedEvent.isFull &&
                selectedEvent.spotsLeft !== null &&
                selectedEvent.spotsLeft < 5 && (
                  <div className="bg-destructive/10 text-destructive rounded-lg p-4 text-sm">
                    <strong>Dernières places !</strong> Il ne reste que {selectedEvent.spotsLeft}{" "}
                    {selectedEvent.spotsLeft === 1 ? "place disponible" : "places disponibles"}.
                  </div>
                )}

              {/* Bouton de réservation */}
              {selectedEvent.isFull ? (
                <div className="rounded-lg bg-red-50 p-4 text-center">
                  <p className="font-medium text-red-800">Cet événement est complet</p>
                </div>
              ) : (
                <Button asChild className="w-full" size="lg">
                  <Link href={`/degustations/${selectedEvent.slug}/reserver`}>
                    Réserver cette dégustation
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
              <div className="from-bordeaux-primary/10 to-gold/10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br">
                <CalendarDays className="text-muted-foreground h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-charcoal text-lg font-semibold">Aucune date sélectionnée</h3>
                <p className="text-slate text-sm">
                  Sélectionnez une date en surbrillance dans le calendrier pour voir les détails de
                  la dégustation disponible.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Wrapper avec Suspense pour useSearchParams
export function TastingCalendar() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[400px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-bordeaux-primary" />
          <span className="ml-2 text-gray-600">Chargement du calendrier...</span>
        </div>
      }
    >
      <TastingCalendarContent />
    </Suspense>
  );
}
