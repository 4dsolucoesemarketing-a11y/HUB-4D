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
  { icon: React.ElementType; colorClass: string; }
> = {
  Design: { icon: Palette, colorClass: "text-chart-1" },
  Dev: { icon: Code, colorClass: "text-chart-2" },
  Gestão: { icon: Briefcase, colorClass: "text-chart-5" }, // Using chart-5 as a placeholder
  Financeiro: { icon: Landmark, colorClass: "text-chart-3" },
  Marketing: { icon: Megaphone, colorClass: "text-chart-5" }, // Using chart-5 as a placeholder
  IA: { icon: BrainCircuit, colorClass: "text-chart-4" },
  Outros: { icon: Archive, colorClass: "text-muted-foreground" },
};
