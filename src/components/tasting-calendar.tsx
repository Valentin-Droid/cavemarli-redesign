"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wine, CalendarDays, Users } from "lucide-react";
import Link from "next/link";
import { fr } from "date-fns/locale";

// Définir les dates des dégustations
const tastingEvents = [
  {
    date: new Date(2025, 8, 19), // 19 septembre 2025
    type: "whisky",
    title: "Tour du Monde Whiskies",
    places: 2,
    price: "49,50€",
  },
  {
    date: new Date(2025, 9, 3), // 3 octobre 2025
    type: "whisky",
    title: "Tour du Monde Whiskies",
    places: 5,
    price: "49,50€",
  },
  {
    date: new Date(2025, 9, 17), // 17 octobre 2025
    type: "rhum",
    title: "Tour du Monde Rhums",
    places: 8,
    price: "49,50€",
  },
  {
    date: new Date(2025, 10, 7), // 7 novembre 2025 (mois 10 = novembre)
    type: "whisky",
    title: "Tour du Monde Whiskies",
    places: 10,
    price: "49,50€",
  },
  {
    date: new Date(2025, 10, 21), // 21 novembre 2025
    type: "rhum",
    title: "Tour du Monde Rhums",
    places: 9,
    price: "49,50€",
  },
];

export function TastingCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  // Trouver l'événement pour la date sélectionnée
  const selectedEvent = tastingEvents.find(
    (event) =>
      selectedDate &&
      event.date.getDate() === selectedDate.getDate() &&
      event.date.getMonth() === selectedDate.getMonth() &&
      event.date.getFullYear() === selectedDate.getFullYear()
  );

  // Fonction pour vérifier si une date a un événement
  const hasEvent = (date: Date) => {
    return tastingEvents.some(
      (event) =>
        event.date.getDate() === date.getDate() &&
        event.date.getMonth() === date.getMonth() &&
        event.date.getFullYear() === date.getFullYear()
    );
  };

  // Fonction pour obtenir le type d'événement
  const getEventType = (date: Date) => {
    const event = tastingEvents.find(
      (e) =>
        e.date.getDate() === date.getDate() &&
        e.date.getMonth() === date.getMonth() &&
        e.date.getFullYear() === date.getFullYear()
    );
    return event?.type;
  };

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
            locale={fr}
            className="rounded-md border-0"
            modifiers={{
              booked: (date) => hasEvent(date),
              whisky: (date) => getEventType(date) === "whisky",
              rhum: (date) => getEventType(date) === "rhum",
            }}
            modifiersClassNames={{
              booked: "font-bold",
              whisky: "bg-bordeaux-primary/20 text-bordeaux-primary hover:bg-bordeaux-primary/30",
              rhum: "bg-gold/20 text-gold-dark hover:bg-gold/30",
            }}
            disabled={(date) => !hasEvent(date)}
          />
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="bg-bordeaux-primary/20 border-bordeaux-primary h-4 w-4 rounded border" />
              <span className="text-muted-foreground">Tour Whiskies</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-gold/20 border-gold-dark h-4 w-4 rounded border" />
              <span className="text-muted-foreground">Tour Rhums</span>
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
                <Badge
                  variant={selectedEvent.type === "whisky" ? "default" : "secondary"}
                  className="text-sm"
                >
                  {selectedEvent.type === "whisky" ? "Tour Whiskies" : "Tour Rhums"}
                </Badge>
                <Badge
                  variant={selectedEvent.places < 5 ? "destructive" : "secondary"}
                  className="text-sm"
                >
                  {selectedEvent.places} {selectedEvent.places === 1 ? "place" : "places"}
                </Badge>
              </div>

              {/* Icône et titre */}
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${
                    selectedEvent.type === "whisky"
                      ? "from-bordeaux-primary to-bordeaux-dark"
                      : "from-gold to-gold-dark"
                  }`}
                >
                  <Wine className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-charcoal mb-2 text-xl font-bold">{selectedEvent.title}</h3>
                  <p className="text-slate text-sm">
                    {selectedDate?.toLocaleDateString("fr-FR", {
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
                  <span className="text-charcoal font-semibold">20h00 - 22h00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Lieu</span>
                  <span className="text-charcoal font-semibold">Cave Marli</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Tarif</span>
                  <span className="text-gold text-xl font-bold">{selectedEvent.price}</span>
                </div>
              </div>

              {/* Inclus */}
              <div>
                <h4 className="text-charcoal mb-3 font-semibold">Ce qui est inclus :</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-bordeaux-primary mt-0.5">✓</span>
                    <span>5 {selectedEvent.type === "whisky" ? "whiskies" : "rhums"} dégustés</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-bordeaux-primary mt-0.5">✓</span>
                    <span>Assiette charcuterie & fromage</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-bordeaux-primary mt-0.5">✓</span>
                    <span>Livret de production</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-bordeaux-primary mt-0.5">✓</span>
                    <span>Remise de 10% le soir même</span>
                  </li>
                </ul>
              </div>

              {/* Avertissement si peu de places */}
              {selectedEvent.places < 5 && (
                <div className="bg-destructive/10 text-destructive rounded-lg p-4 text-sm">
                  <strong>Dernières places !</strong> Il ne reste que {selectedEvent.places}{" "}
                  {selectedEvent.places === 1 ? "place disponible" : "places disponibles"}.
                </div>
              )}

              {/* Bouton de réservation */}
              <Button asChild className="w-full" size="lg">
                <Link href="/paiement">Réserver cette dégustation</Link>
              </Button>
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
