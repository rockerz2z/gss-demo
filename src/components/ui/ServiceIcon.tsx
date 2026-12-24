import React from 'react';
import {
  ShieldCheck,
  Building2,
  Home,
  Wrench,
  Radio,
  Trees,
  Sparkles,
  Factory,
  Warehouse,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Hotel,
} from 'lucide-react';

const ICON_MAP = {
  ShieldCheck,
  Building2,
  Home,
  Wrench,
  Radio,
  Trees,
  Sparkles,
  Factory,
  Warehouse,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Hotel,
};

export type IconName = keyof typeof ICON_MAP;

export function ServiceIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: IconName;
  className?: string;
}): React.ReactElement {
  const Icon = ICON_MAP[name] ?? ShieldCheck;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
