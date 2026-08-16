import {
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarX,
  Database,
  Globe,
  Laptop,
  LayoutDashboard,
  Lightbulb,
  Lock,
  MessageCircle,
  MessageSquareX,
  RotateCcw,
  Scissors,
  Shuffle,
  Smartphone,
  Sparkles,
  Star,
  Stethoscope,
  UserCheck,
  UserCog,
  UtensilsCrossed,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const MAPA: Record<string, LucideIcon> = {
  MessageCircle,
  Workflow,
  Globe,
  LayoutDashboard,
  Video,
  Lightbulb,
  MessageX: MessageSquareX,
  CalendarX,
  RotateCcw,
  Shuffle,
  CalendarCheck,
  UserCheck,
  Scissors,
  Sparkles,
  Stethoscope,
  Star,
  Briefcase,
  UtensilsCrossed,
  Building2,
  Laptop,
  Database,
  Smartphone,
  Lock,
  UserCog,
};

export default function Icono({
  nombre,
  size = 22,
  className = "",
  strokeWidth = 2,
}: {
  nombre: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const Glifo = MAPA[nombre] ?? Sparkles;
  return (
    <Glifo
      size={size}
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  );
}
