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
  { icon: React.ElementType; colorClass: string; shadowClass: string }
> = {
  Design: { icon: Palette, colorClass: "text-chart-1", shadowClass: "shadow-chart-1/30" },
  Dev: { icon: Code, colorClass: "text-chart-2", shadowClass: "shadow-chart-2/30" },
  Gestão: { icon: Briefcase, colorClass: "text-chart-3", shadowClass: "shadow-chart-3/30" },
  Financeiro: { icon: Landmark, colorClass: "text-chart-4", shadowClass: "shadow-chart-4/30" },
  Marketing: { icon: Megaphone, colorClass: "text-chart-5", shadowClass: "shadow-chart-5/30" },
  IA: { icon: BrainCircuit, colorClass: "text-primary", shadowClass: "shadow-primary/30" },
  Outros: { icon: Archive, colorClass: "text-muted-foreground", shadowClass: "shadow-muted-foreground/30" },
};
