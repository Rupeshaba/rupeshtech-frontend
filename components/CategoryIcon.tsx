import {
  Briefcase,
  Award,
  Ticket,
  KeyRound,
  GraduationCap,
  BookOpen,
  Wallet,
  Landmark,
  Building2,
  FileText,
  Compass,
  Newspaper,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryIcon } from '@/lib/types';

const map: Record<CategoryIcon, LucideIcon> = {
  briefcase: Briefcase,
  award: Award,
  ticket: Ticket,
  key: KeyRound,
  graduation: GraduationCap,
  book: BookOpen,
  wallet: Wallet,
  landmark: Landmark,
  building: Building2,
  file: FileText,
  compass: Compass,
  newspaper: Newspaper,
};

export function CategoryIcon({
  name,
  className,
  style,
}: {
  name: CategoryIcon;
  className?: string;
  style?: React.CSSProperties;
}) {
  const Icon = map[name] ?? Briefcase;
  return <Icon className={className} style={style} aria-hidden="true" />;
}
