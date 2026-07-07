import {
  Monitor, Gauge, Type, Image as ImageIcon, Calculator, Shuffle, Code2, Timer,
  Sun, Moon, Circle, Palette, ScanLine, Ruler, Keyboard, Mouse, Mic, Camera,
  Volume2, Activity, AlignLeft, Hash, CaseSensitive, ListX, WrapText,
  FlipHorizontal2, Scaling, FileArchive, Pipette, Percent, Proportions,
  KeyRound, Dices, Fingerprint, Users, Braces, Binary, Link2, Clock,
  TimerReset, AlarmClock, Wrench,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Monitor, Gauge, Type, Image: ImageIcon, Calculator, Shuffle, Code2, Timer,
  Sun, Moon, Circle, Palette, ScanLine, Ruler, Keyboard, Mouse, Mic, Camera,
  Volume2, Activity, AlignLeft, Hash, CaseSensitive, ListX, WrapText,
  FlipHorizontal2, Scaling, FileArchive, Pipette, Percent, Proportions,
  KeyRound, Dices, Fingerprint, Users, Braces, Binary, Link2, Clock,
  TimerReset, AlarmClock,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Wrench;
  return <C className={className} aria-hidden="true" />;
}
