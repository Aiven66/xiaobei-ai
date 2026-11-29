import { Compass, MessageSquareText, Layers, Palette, Workflow, Rocket } from "lucide-react";

const map = {
  compass: Compass,
  message: MessageSquareText,
  layers: Layers,
  palette: Palette,
  workflow: Workflow,
  rocket: Rocket,
} as const;

export function StageGlyph({ name, size = 20 }: { name: string; size?: number }) {
  const Icon = map[name as keyof typeof map] ?? Compass;
  return <Icon size={size} strokeWidth={1.7} />;
}
