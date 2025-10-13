/**
 * Page de paramètres de l'administration
 * Configuration générale du site et de l'interface admin
 */

"use client";

import { useState } from "react";
import { Save, Settings as SettingsIcon, Globe, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function SettingsAdminPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    // Informations générales
    siteName: "Cave Marli",
    siteDescription: "Caviste à La Rochelle - Vins, Champagnes et Spiritueux",
    email: "contact@cavemarli.fr",
    phone: "05 46 XX XX XX",
    address: "108 Avenue Jean GUITON",
    city: "La Rochelle",
    postalCode: "17000",
    country: "France",

    // Horaires
    horairesLundi: "Fermé",
    horairesMardi: "10h-12h30 / 15h-19h",
    horairesMercredi: "10h-12h30 / 15h-19h",
    horairesJeudi: "10h-12h30 / 15h-19h",
    horairesVendredi: "10h-12h30 / 15h-19h30",
    horairesSamedi: "10h-12h30 / 15h-19h30",
    horairesDimanche: "Fermé",

    // Réseaux sociaux
    facebook: "https://facebook.com/cavemarli",
    instagram: "https://instagram.com/cavemarli",
    twitter: "",

    // Email notifications
    emailNotifications: true,
    emailNewMessage: true,
    emailNewSubscriber: true,
    emailNewBooking: true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      // TODO: Implémenter l'API pour sauvegarder les paramètres
      /*
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (response.ok) {
        alert("Paramètres sauvegardés avec succès");
      }
      */

      // Simulation temporaire
      await new Promise((resolve) => setTimeout(resolve, 1000));
      alert("Paramètres sauvegardés avec succès");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde des paramètres:", error);
      alert("Erreur lors de la sauvegarde");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Paramètres</h1>
        <p className="mt-2 text-gray-600">Configurez les informations générales de votre site</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informations générales */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center space-x-2">
            <Globe className="text-blue-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Informations générales</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Nom du site *</label>
              <input
                type="text"
                required
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Email *</label>
              <input
                type="email"
                required
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">Description</label>
              <textarea
                rows={2}
                value={settings.siteDescription}
                onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Téléphone *</label>
              <input
                type="tel"
                required
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Adresse */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center space-x-2">
            <MapPin className="text-blue-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Adresse</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">Rue *</label>
              <input
                type="text"
                required
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Ville *</label>
              <input
                type="text"
                required
                value={settings.city}
                onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Code postal *</label>
              <input
                type="text"
                required
                value={settings.postalCode}
                onChange={(e) => setSettings({ ...settings, postalCode: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">Pays *</label>
              <input
                type="text"
                required
                value={settings.country}
                onChange={(e) => setSettings({ ...settings, country: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Horaires d'ouverture */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center space-x-2">
            <Clock className="text-blue-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Horaires d&apos;ouverture</h2>
          </div>

          <div className="space-y-4">
            {[
              { key: "horairesLundi", label: "Lundi" },
              { key: "horairesMardi", label: "Mardi" },
              { key: "horairesMercredi", label: "Mercredi" },
              { key: "horairesJeudi", label: "Jeudi" },
              { key: "horairesVendredi", label: "Vendredi" },
              { key: "horairesSamedi", label: "Samedi" },
              { key: "horairesDimanche", label: "Dimanche" },
            ].map(({ key, label }) => (
              <div key={key} className="grid grid-cols-3 gap-4">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  {label}
                </label>
                <input
                  type="text"
                  value={settings[key as keyof typeof settings] as string}
                  onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  className="col-span-2 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Ex: 10h-12h30 / 15h-19h ou Fermé"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Réseaux sociaux */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center space-x-2">
            <SettingsIcon className="text-blue-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Réseaux sociaux</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Facebook</label>
              <input
                type="url"
                value={settings.facebook}
                onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="https://facebook.com/votreprofil"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Instagram</label>
              <input
                type="url"
                value={settings.instagram}
                onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="https://instagram.com/votreprofil"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Twitter / X (optionnel)
              </label>
              <input
                type="url"
                value={settings.twitter}
                onChange={(e) => setSettings({ ...settings, twitter: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="https://twitter.com/votreprofil"
              />
            </div>
          </div>
        </div>

        {/* Notifications par email */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center space-x-2">
            <Mail className="text-blue-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Notifications par email</h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Activer les notifications par email
                </span>
                <p className="text-xs text-gray-500">
                  Recevez des emails pour les événements importants
                </p>
              </div>
            </label>

            {settings.emailNotifications && (
              <div className="ml-7 space-y-3 border-l-2 border-gray-200 pl-4">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={settings.emailNewMessage}
                    onChange={(e) =>
                      setSettings({ ...settings, emailNewMessage: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Nouveaux messages de contact</span>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={settings.emailNewSubscriber}
                    onChange={(e) =>
                      setSettings({ ...settings, emailNewSubscriber: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Nouveaux abonnés newsletter</span>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={settings.emailNewBooking}
                    onChange={(e) =>
                      setSettings({ ...settings, emailNewBooking: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Nouvelles réservations</span>
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            <Save size={18} />
            <span>{isLoading ? "Enregistrement..." : "Enregistrer les paramètres"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
