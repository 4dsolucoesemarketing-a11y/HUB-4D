import {
  Palette,
  Code,
  Briefcase,
  Landmark,
  Megaphone,
  BrainCircuit,
  Archive,
} from "lucide-react";
import { ToolCategory } from "./types";

export const CATEGORIES: Record<
  ToolCategory,
  { icon: React.ElementType; colorClass: string }
> = {
  Design: { icon: Palette, colorClass: "text-chart-1" },
  Dev: { icon: Code, colorClass: "text-chart-2" },
  Gestão: { icon: Briefcase, colorClass: "text-chart-3" },
  Financeiro: { icon: Landmark, colorClass: "text-chart-4" },
  Marketing: { icon: Megaphone, colorClass: "text-chart-5" },
  IA: { icon: BrainCircuit, colorClass: "text-primary" },
  Outros: { icon: Archive, colorClass: "text-muted-foreground" },
};
