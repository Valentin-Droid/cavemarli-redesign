"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, ArrowRight, Loader2 } from "lucide-react";

interface Event {
  id: string;
  slug: string;
  title: string;
  description: string;
  startDate: string;
  location: string;
  price: number | null;
  isFree: boolean;
  maxAttendees: number | null;
  currentAttendees: number;
  spotsLeft: number | null;
  isFull: boolean;
}

export function UpcomingEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch("/api/events");
        if (!response.ok) throw new Error("Failed to fetch events");

        const data = await response.json();
        // Prendre les 2 prochains événements
        setEvents(data.slice(0, 2));
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (isLoading) {
    return (
      <section className="to-gold-light/20 bg-gradient-to-br from-gray-50 py-16 md:py-24">
        <div className="container flex justify-center">
          <Loader2 className="text-bordeaux-primary h-8 w-8 animate-spin" />
        </div>
      </section>
    );
  }

  if (events.length === 0) {
    return null;
  }

  return (
    <section className="to-gold-light/20 bg-gradient-to-br from-gray-50 py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <Badge className="mb-4" variant="secondary">
            Événements
          </Badge>
          <h2 className="text-charcoal mb-4 text-3xl font-bold md:text-4xl">
            Prochaines dégustations
          </h2>
          <p className="text-slate mx-auto max-w-2xl text-lg">
            Rejoignez-nous pour des soirées découverte animées par Fabrice, caviste passionné
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {events.map((event) => {
            const eventDate = new Date(event.startDate);
            const formattedDate = eventDate.toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });
            const formattedTime = eventDate.toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
            });

            return (
              <Card
                key={event.id}
                className="hover:border-bordeaux-primary overflow-hidden border-2 transition-all hover:shadow-xl"
              >
                <CardHeader className="from-bordeaux-primary/5 to-gold/5 bg-gradient-to-br">
                  <div className="mb-2 flex items-start justify-between">
                    {!event.isFull && event.spotsLeft !== null && (
                      <Badge variant={event.spotsLeft < 5 ? "destructive" : "secondary"}>
                        {event.spotsLeft}{" "}
                        {event.spotsLeft === 1 ? "place restante" : "places restantes"}
                      </Badge>
                    )}
                    {event.isFull && <Badge variant="destructive">Complet</Badge>}
                    <span className="text-bordeaux-primary text-xl font-bold">
                      {event.isFree ? "Gratuit" : `${event.price}€`}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <CardDescription className="text-base">{event.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-muted-foreground mb-6 space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="text-bordeaux-primary h-4 w-4" />
                      <span>
                        {formattedDate} à {formattedTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="text-bordeaux-primary h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    {event.maxAttendees && (
                      <div className="flex items-center gap-2">
                        <Users className="text-bordeaux-primary h-4 w-4" />
                        <span>
                          {event.currentAttendees} / {event.maxAttendees} participants
                        </span>
                      </div>
                    )}
                  </div>
                  <Button asChild className="w-full" disabled={event.isFull}>
                    <Link href={`/degustations/${event.slug}/reserver`}>
                      {event.isFull ? "Complet" : "Réserver ma place"}
                      {!event.isFull && <ArrowRight className="ml-2 h-4 w-4" />}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/degustations">
              Voir tous les événements
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
