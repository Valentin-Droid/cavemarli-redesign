"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, XCircle } from "lucide-react";

interface BookingsClientProps {
  bookingId: string;
  currentStatus: string;
}

export function BookingsClient({ bookingId, currentStatus }: BookingsClientProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus: string) => {
    if (loading) return;

    try {
      setLoading(true);
      const response = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour");
      }

      router.refresh();
    } catch (error) {
      console.error("Error updating booking:", error);
      alert("Erreur lors de la mise à jour de la réservation");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = () => updateStatus("CONFIRMED");
  const handleCancel = () => updateStatus("CANCELLED");

  return (
    <div className="flex items-center justify-end space-x-2">
      {currentStatus === "PENDING" && (
        <>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="inline-flex items-center space-x-1 text-sm font-medium text-green-600 hover:text-green-700 disabled:opacity-50"
          >
            <CheckCircle size={16} />
            <span>Confirmer</span>
          </button>
          <span className="text-gray-300">•</span>
          <button
            onClick={handleCancel}
            disabled={loading}
            className="inline-flex items-center space-x-1 text-sm font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
          >
            <XCircle size={16} />
            <span>Annuler</span>
          </button>
        </>
      )}
      {currentStatus === "CONFIRMED" && (
        <button
          onClick={handleCancel}
          disabled={loading}
          className="inline-flex items-center space-x-1 text-sm font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
        >
          <XCircle size={16} />
          <span>Annuler</span>
        </button>
      )}
      {currentStatus === "CANCELLED" && (
        <button
          onClick={handleConfirm}
          disabled={loading}
          className="inline-flex items-center space-x-1 text-sm font-medium text-green-600 hover:text-green-700 disabled:opacity-50"
        >
          <CheckCircle size={16} />
          <span>Réactiver</span>
        </button>
      )}
    </div>
  );
}
