import {
  Users,
  Wand2,
  Search,
  MapPin,
  Sparkles,
  ScanFace,
  Boxes,
  Camera,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Users,
  Wand2,
  Search,
  MapPin,
  Sparkles,
  ScanFace,
  Boxes,
  Camera,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Sparkles;
}
