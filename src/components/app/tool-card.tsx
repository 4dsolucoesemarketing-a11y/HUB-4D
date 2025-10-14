
import { Tool } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ToolIcon } from "./icons/tool-icon";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { DeleteToolAlert } from "./delete-tool-alert";
import { Badge } from "../ui/badge";

type ToolCardProps = {
  tool: Tool;
};

export function ToolCard({ tool }: ToolCardProps) {
  const categoryInfo = CATEGORIES[tool.category as keyof typeof CATEGORIES] || CATEGORIES.Outros;
  const CategoryIcon = categoryInfo.icon;

  return (
    <Card className="flex flex-col group/card transition-all duration-250 ease-in-out bg-card shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(122,51,255,0.25)]">
      <CardHeader className="flex-row items-start gap-4 space-y-0 p-4">
        <ToolIcon icon={tool.icon || tool.type} style={{ color: tool.color }} />
        <div className="flex-1">
          <CardTitle className="text-base leading-tight text-foreground">
            <a href={tool.url} target="_blank" rel="noopener noreferrer" className="hover:underline focus:outline-none focus:ring-2 focus:ring-ring rounded-sm">
              {tool.name}
            </a>
          </CardTitle>
          <div className="flex items-center gap-2 mt-1">
            <CategoryIcon className={cn("h-3.5 w-3.5", categoryInfo.colorClass)} />
            <p className="text-xs text-muted-foreground">{tool.category}</p>
          </div>
        </div>
        <div className="opacity-0 group-hover/card:opacity-100 transition-opacity">
          <DeleteToolAlert toolId={tool.id} toolName={tool.name} />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 pt-0">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {tool.description || "Nenhuma descrição fornecida."}
        </p>
      </CardContent>
    </Card>
  );
}
