import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";

// Mock data - will be replaced with real database data
const upcomingEvents = [
  {
    id: "1",
    title: "Dégustation Whisky Écossais",
    description: "Voyage à travers les Highlands",
    date: "15 mars 2025",
    time: "19:00",
    location: "Cave Marli",
    availableSpots: 8,
    totalSpots: 20,
    price: 35,
    featured: true,
  },
  {
    id: "2",
    title: "Dégustation Rhums des Caraïbes",
    description: "Découverte des rhums agricoles",
    date: "12 avril 2025",
    time: "19:30",
    location: "Cave Marli",
    availableSpots: 10,
    totalSpots: 18,
    price: 30,
    featured: true,
  },
];

export function UpcomingEvents() {
  if (upcomingEvents.length === 0) {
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
          {upcomingEvents.map((event) => (
            <Card
              key={event.id}
              className="hover:border-bordeaux-primary overflow-hidden border-2 transition-all hover:shadow-xl"
            >
              <CardHeader className="from-bordeaux-primary/5 to-gold/5 bg-gradient-to-br">
                <div className="mb-2 flex items-start justify-between">
                  <Badge variant={event.availableSpots < 5 ? "destructive" : "secondary"}>
                    {event.availableSpots} places restantes
                  </Badge>
                  <span className="text-bordeaux-primary text-xl font-bold">{event.price}€</span>
                </div>
                <CardTitle className="text-xl">{event.title}</CardTitle>
                <CardDescription className="text-base">{event.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-muted-foreground mb-6 space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="text-bordeaux-primary h-4 w-4" />
                    <span>
                      {event.date} à {event.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="text-bordeaux-primary h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="text-bordeaux-primary h-4 w-4" />
                    <span>
                      {event.totalSpots - event.availableSpots} / {event.totalSpots} participants
                    </span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href={`/degustations/${event.id}`}>
                    Réserver ma place
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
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
