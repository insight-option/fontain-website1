import {
  Camera,
  Clapperboard,
  Database,
  Gamepad2,
  Globe,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  Mic,
  Newspaper,
  Palette,
  ScrollText,
  Shapes,
  Share2,
  Smartphone,
  Tent,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
  Video,
  type LucideProps,
} from "lucide-react";
import type { ServiceIconName } from "@/lib/services";

const map: Record<ServiceIconName, React.ComponentType<LucideProps>> = {
  strategy: TrendingUp,
  ads: Megaphone,
  social: Share2,
  video: Clapperboard,
  design: Palette,
  whatsapp: MessageCircle,
  email: Mail,
  web: Globe,
  mobile: Smartphone,
  software: Database,
  campaign: Lightbulb,
  influencer: Users,
  press: Newspaper,
  motion: Shapes,
  camera: Camera,
  film: Video,
  mic: Mic,
  script: ScrollText,
  booth: Tent,
  vehicle: Truck,
  staff: UserCheck,
  activation: Gamepad2,
};

export default function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = map[name];
  return <Icon strokeWidth={1.8} aria-hidden="true" {...props} />;
}
