import { Sparkles, Mail, KeyRound, Users, IdCard, ImageIcon } from "lucide-react";
import type { Product } from "@/lib/data";

const map = { sparkles: Sparkles, mail: Mail, key: KeyRound, users: Users, id: IdCard, image: ImageIcon };

export function ProductIcon({ icon, className }: { icon: Product["icon"]; className?: string }) {
  const Icon = map[icon];
  return <Icon aria-hidden className={className} />;
}
