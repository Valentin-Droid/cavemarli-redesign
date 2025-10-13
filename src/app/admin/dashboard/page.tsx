/**
 * Dashboard Admin - Vue d'ensemble
 * Affiche les statistiques et actions rapides
 */

import Link from "next/link";
import { Wine, Calendar, MessageSquare, Users, Clock, Plus, ArrowRight } from "lucide-react";

export default async function AdminDashboardPage() {
  // TODO: Récupérer les stats depuis Prisma
  const stats = await getStats();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="mt-2 text-gray-600">Vue d&apos;ensemble de votre activité</p>
        </div>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString("fr-FR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Produits"
          value={stats.products}
          icon={<Wine className="text-blue-600" size={24} />}
          trend="+12"
          trendLabel="ce mois"
          href="/admin/products"
        />
        <StatCard
          title="Événements"
          value={stats.events}
          icon={<Calendar className="text-green-600" size={24} />}
          trend={`${stats.upcomingEvents} à venir`}
          href="/admin/events"
        />
        <StatCard
          title="Messages"
          value={stats.messages}
          icon={<MessageSquare className="text-orange-600" size={24} />}
          trend={`${stats.unreadMessages} non lus`}
          href="/admin/messages"
          highlight={stats.unreadMessages > 0}
        />
        <StatCard
          title="Abonnés"
          value={stats.subscribers}
          icon={<Users className="text-purple-600" size={24} />}
          trend="+8"
          trendLabel="cette semaine"
          href="/admin/subscribers"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Actions rapides */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Actions rapides</h2>
          <div className="space-y-3">
            <QuickAction
              href="/admin/products/new"
              icon={<Wine size={20} />}
              title="Ajouter un produit"
              description="Nouveau vin, champagne ou spiritueux"
            />
            <QuickAction
              href="/admin/events/new"
              icon={<Calendar size={20} />}
              title="Créer un événement"
              description="Dégustation, masterclass..."
            />
            <QuickAction
              href="/admin/blog/new"
              icon={<Plus size={20} />}
              title="Nouvel article"
              description="Publier une actualité"
            />
          </div>
        </div>

        {/* Prochains événements */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Événements à venir</h2>
            <Link href="/admin/events" className="text-sm text-blue-600 hover:text-blue-700">
              Voir tout
            </Link>
          </div>
          <div className="space-y-3">
            {stats.upcomingEventsList.map((event) => (
              <EventItem
                key={event.id}
                title={event.title}
                date={event.date}
                attendees={event.attendees}
                maxAttendees={event.maxAttendees}
              />
            ))}
            {stats.upcomingEventsList.length === 0 && (
              <p className="py-4 text-center text-sm text-gray-500">Aucun événement planifié</p>
            )}
          </div>
        </div>
      </div>

      {/* Derniers messages */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Derniers messages</h2>
          <Link href="/admin/messages" className="text-sm text-blue-600 hover:text-blue-700">
            Voir tout
          </Link>
        </div>
        <div className="space-y-3">
          {stats.recentMessages.map((message) => (
            <MessageItem
              key={message.id}
              name={message.name}
              email={message.email}
              subject={message.subject}
              date={message.date}
              isRead={message.isRead}
            />
          ))}
          {stats.recentMessages.length === 0 && (
            <p className="py-4 text-center text-sm text-gray-500">Aucun message récent</p>
          )}
        </div>
      </div>
    </div>
  );
}

async function getStats() {
  const { db } = await import("@/lib/db");

  const [
    productsCount,
    eventsCount,
    upcomingEventsCount,
    messagesCount,
    unreadMessagesCount,
    subscribersCount,
    upcomingEventsList,
    recentMessages,
  ] = await Promise.all([
    db.product.count(),
    db.event.count(),
    db.event.count({
      where: {
        startDate: { gte: new Date() },
        status: "PUBLISHED",
      },
    }),
    db.contactMessage.count(),
    db.contactMessage.count({ where: { isRead: false } }),
    db.subscriber.count({ where: { isActive: true } }),
    db.event.findMany({
      where: {
        startDate: { gte: new Date() },
        status: "PUBLISHED",
      },
      orderBy: { startDate: "asc" },
      take: 3,
      select: {
        id: true,
        title: true,
        startDate: true,
        currentAttendees: true,
        maxAttendees: true,
      },
    }),
    db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        subject: true,
        createdAt: true,
        isRead: true,
      },
    }),
  ]);

  return {
    products: productsCount,
    events: eventsCount,
    upcomingEvents: upcomingEventsCount,
    messages: messagesCount,
    unreadMessages: unreadMessagesCount,
    subscribers: subscribersCount,
    upcomingEventsList: upcomingEventsList.map((event) => ({
      id: event.id,
      title: event.title,
      date: event.startDate,
      attendees: event.currentAttendees,
      maxAttendees: event.maxAttendees || 0,
    })),
    recentMessages: recentMessages.map((message) => ({
      id: message.id,
      name: `${message.firstName} ${message.lastName}`,
      email: message.email,
      subject: message.subject,
      date: message.createdAt,
      isRead: message.isRead,
    })),
  };
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: string;
  trendLabel?: string;
  href: string;
  highlight?: boolean;
}

function StatCard({ title, value, icon, trend, trendLabel, href, highlight }: StatCardProps) {
  return (
    <Link
      href={href}
      className={`group rounded-xl p-6 shadow-sm transition-all hover:shadow-md ${
        highlight ? "bg-orange-50 ring-2 ring-orange-200" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className="mt-2 text-sm text-gray-600">
              <span className="font-semibold text-green-600">{trend}</span>
              {trendLabel && <span className="ml-1">{trendLabel}</span>}
            </p>
          )}
        </div>
        <div className="rounded-full bg-gray-50 p-3 group-hover:bg-gray-100">{icon}</div>
      </div>
    </Link>
  );
}

interface QuickActionProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

function QuickAction({ href, icon, title, description }: QuickActionProps) {
  return (
    <Link
      href={href}
      className="flex items-start space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-50"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-xs text-gray-600">{description}</p>
      </div>
      <ArrowRight className="text-gray-400" size={18} />
    </Link>
  );
}

interface EventItemProps {
  title: string;
  date: Date;
  attendees: number;
  maxAttendees: number;
}

function EventItem({ title, date, attendees, maxAttendees }: EventItemProps) {
  const percentage = (attendees / maxAttendees) * 100;

  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-xs text-gray-600">
          <Clock className="mr-1 inline" size={12} />
          {date.toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">
          {attendees}/{maxAttendees}
        </p>
        <div className="mt-1 h-1.5 w-20 rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-green-500" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    </div>
  );
}

interface MessageItemProps {
  name: string;
  email: string;
  subject: string;
  date: Date;
  isRead: boolean;
}

function MessageItem({ name, email, subject, date, isRead }: MessageItemProps) {
  return (
    <div
      className={`flex items-start justify-between rounded-lg border p-3 ${
        isRead ? "border-gray-100 bg-white" : "border-blue-100 bg-blue-50"
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center space-x-2">
          <p
            className={`text-sm ${isRead ? "font-medium text-gray-900" : "font-semibold text-gray-900"}`}
          >
            {name}
          </p>
          {!isRead && <span className="h-2 w-2 rounded-full bg-blue-600" />}
        </div>
        <p className="text-xs text-gray-600">{email}</p>
        <p className="mt-1 text-sm text-gray-700">{subject}</p>
      </div>
      <p className="ml-4 text-xs whitespace-nowrap text-gray-500">
        {date.toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "short",
        })}
      </p>
    </div>
  );
}
