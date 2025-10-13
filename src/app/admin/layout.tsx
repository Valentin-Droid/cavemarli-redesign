/**
 * Layout Admin - Interface de gestion Cave Marli
 * Accessible uniquement aux utilisateurs authentifiés (protégé par Clerk middleware)
 */

import Link from "next/link";
import {
  LayoutDashboard,
  Wine,
  Calendar,
  MessageSquare,
  Users,
  Image as ImageIcon,
  FileText,
  Settings,
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { NavLink } from "./nav-link";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  // Récupérer l'utilisateur authentifié via Clerk
  const user = await currentUser();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-center border-b px-4">
            <Link href="/admin/dashboard" className="text-xl font-bold text-gray-800">
              Cave Marli Admin
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            <NavLink href="/admin/dashboard" icon={<LayoutDashboard size={20} />}>
              Tableau de bord
            </NavLink>

            <div className="pt-4">
              <p className="mb-2 px-3 text-xs font-semibold text-gray-500 uppercase">Contenu</p>
              <NavLink href="/admin/products" icon={<Wine size={20} />}>
                Produits
              </NavLink>
              <NavLink href="/admin/events" icon={<Calendar size={20} />}>
                Événements
              </NavLink>
              <NavLink href="/admin/blog" icon={<FileText size={20} />}>
                Blog
              </NavLink>
              <NavLink href="/admin/gallery" icon={<ImageIcon size={20} />}>
                Galerie
              </NavLink>
            </div>

            <div className="pt-4">
              <p className="mb-2 px-3 text-xs font-semibold text-gray-500 uppercase">
                Communication
              </p>
              <NavLink href="/admin/messages" icon={<MessageSquare size={20} />}>
                Messages
              </NavLink>
              <NavLink href="/admin/subscribers" icon={<Users size={20} />}>
                Newsletter
              </NavLink>
            </div>

            <div className="pt-4">
              <p className="mb-2 px-3 text-xs font-semibold text-gray-500 uppercase">Paramètres</p>
              <NavLink href="/admin/settings" icon={<Settings size={20} />}>
                Paramètres
              </NavLink>
            </div>
          </nav>

          {/* User info avec Clerk UserButton */}
          <div className="border-t p-4">
            <div className="mb-3 flex items-center space-x-3">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "h-10 w-10",
                  },
                }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900">
                  {user?.firstName || user?.emailAddresses[0].emailAddress}
                </p>
                <p className="truncate text-xs text-gray-500">
                  {user?.emailAddresses[0].emailAddress}
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
