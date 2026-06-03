"use client";

import type { LucideProps } from "lucide-react";
import {
  Atom,
  Code2,
  Network,
  Palette,
  BookOpen,
  Layers,
  Cpu,
  Globe,
  Database,
  Terminal,
  Zap,
  BarChart2,
  BrainCircuit,
  Rocket,
  HelpCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

const iconMap: Record<string, LucideIcon> = {
  Atom,
  Code2,
  Network,
  Palette,
  BookOpen,
  Layers,
  Cpu,
  Globe,
  Database,
  Terminal,
  Zap,
  BarChart2,
  BrainCircuit,
  Rocket,
};

export default function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconMap[name] ?? HelpCircle;
  return <IconComponent {...props} />;
}
