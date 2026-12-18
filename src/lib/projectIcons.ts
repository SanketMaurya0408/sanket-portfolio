import { Bot, Cpu, Film, Layers, type LucideIcon } from "lucide-react";

const PROJECT_ICONS: Record<string, LucideIcon> = {
  "mr-friday-ai": Bot,
  cinematch: Film,
  "unknown-ai": Cpu,
};

export function getProjectIcon(projectId: string): LucideIcon {
  return PROJECT_ICONS[projectId] ?? Layers;
}
