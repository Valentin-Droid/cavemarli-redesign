/**
 * Layout Admin - Interface de gestion Cave Marli
 * Accessible uniquement aux utilisateurs authentifiés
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
  LogOut,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  // TODO: Récupérer la session utilisateur avec NextAuth
  // const session = await getServerSession(authConfig);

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

          {/* User info & Logout */}
          <div className="border-t p-4">
            <div className="mb-3 flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 font-semibold text-white">
                GM
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900">Gérant Cave Marli</p>
                <p className="truncate text-xs text-gray-500">admin@cavemarli.eu</p>
              </div>
            </div>
            <button className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">
              <LogOut size={18} />
              <span>Se déconnecter</span>
            </button>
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

interface NavLinkProps {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

function NavLink({ href, icon, children }: NavLinkProps) {
  // TODO: Utiliser usePathname() pour activer le lien actif
  const isActive = false;

  return (
    <Link
      href={href}
      className={`flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        isActive ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <span className={isActive ? "text-blue-600" : "text-gray-500"}>{icon}</span>
      <span>{children}</span>
    </Link>
  );
}
