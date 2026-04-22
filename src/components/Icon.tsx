import {
  Stethoscope,
  ArrowLeftRight,
  BarChart2,
  Cloud,
  Smartphone,
  Flame,
  Cpu,
  Calendar,
  LayoutDashboard,
  Server,
  CreditCard,
  RefreshCw,
  ShieldCheck,
  Bug,
  GitMerge,
  BookOpen,
  TrendingUp,
  Layers,
  Smile,
  User,
  Globe,
  Navigation,
  Clock,
  PlayCircle,
  CloudDownload,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

type IconComp = React.FC<LucideProps>;

const iconMap: Record<string, IconComp> = {
  stethoscope: Stethoscope,
  "arrow-left-right": ArrowLeftRight,
  "bar-chart-2": BarChart2,
  cloud: Cloud,
  smartphone: Smartphone,
  flame: Flame,
  cpu: Cpu,
  calendar: Calendar,
  "layout-dashboard": LayoutDashboard,
  server: Server,
  "credit-card": CreditCard,
  "refresh-cw": RefreshCw,
  "shield-check": ShieldCheck,
  bug: Bug,
  "git-merge": GitMerge,
  "book-open": BookOpen,
  "trending-up": TrendingUp,
  layers: Layers,
  smile: Smile,
  user: User,
  globe: Globe,
  navigation: Navigation,
  clock: Clock,
  "play-circle": PlayCircle,
  "cloud-download": CloudDownload,
};

interface Props {
  name: string;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 18, className }: Props) {
  const Comp = iconMap[name];
  if (!Comp) return null;
  return <Comp size={size} className={className} />;
}
