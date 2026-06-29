import {
  FolderLock,
  Mic,
  AudioLines,
  FileText,
  CalendarDays,
  FileDown,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  FolderLock,
  Mic,
  AudioLines,
  FileText,
  CalendarDays,
  FileDown,
  ShieldCheck,
};

export function FeatureIcon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = map[name] ?? FileText;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}
