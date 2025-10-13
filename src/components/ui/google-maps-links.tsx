import { MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const GOOGLE_MAPS_ADDRESS_URL =
  "https://www.google.com/maps/search/?api=1&query=Cave+Marli+108+Avenue+Jean+GUITON+17000+La+Rochelle";
const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/search/?api=1&query=Cave+Marli+La+Rochelle";

interface AddressLinkProps {
  className?: string;
  showIcon?: boolean;
  iconClassName?: string;
  full?: boolean;
}

export function AddressLink({
  className,
  showIcon = true,
  iconClassName,
  full = true,
}: AddressLinkProps) {
  return (
    <a
      href={GOOGLE_MAPS_ADDRESS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("flex items-center gap-2 transition-colors hover:underline", className)}
    >
      {showIcon && <MapPin className={cn("h-4 w-4 flex-shrink-0", iconClassName)} />}
      {full ? (
        <span>108 Avenue Jean GUITON, 17000 La Rochelle</span>
      ) : (
        <span>108 Avenue Jean GUITON, La Rochelle</span>
      )}
    </a>
  );
}

interface HoursLinkProps {
  className?: string;
  showIcon?: boolean;
  iconClassName?: string;
  compact?: boolean;
}

export function HoursLink({
  className,
  showIcon = true,
  iconClassName,
  compact = false,
}: HoursLinkProps) {
  return (
    <a
      href={GOOGLE_MAPS_PLACE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("flex items-center gap-2 transition-colors hover:underline", className)}
      title="Voir les horaires sur Google Maps"
    >
      {showIcon && <Clock className={cn("h-4 w-4 flex-shrink-0", iconClassName)} />}
      {compact ? (
        <span>Mar-Ven 9h30-12h30 & 15h30-20h • Sam 9h30-13h & 15h30-20h</span>
      ) : (
        <div className="flex flex-col">
          <span>Mar-Ven: 9h30-12h30 & 15h30-20h</span>
          <span>Sam: 9h30-13h & 15h30-20h</span>
          <span>Dim-Lun: Fermé</span>
        </div>
      )}
    </a>
  );
}
