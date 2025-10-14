import { getTools } from "@/lib/data";
import { ToolCard } from "./tool-card";
import { ToolCategory } from "@/lib/types";
import { FileQuestion } from "lucide-react";

type ToolGridProps = {
  query?: string;
  category?: string;
};

export default async function ToolGrid({ query, category }: ToolGridProps) {
  let tools = await getTools();

  if (query) {
    const lowercasedQuery = query.toLowerCase();
    tools = tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(lowercasedQuery) ||
        tool.type.toLowerCase().includes(lowercasedQuery) ||
        tool.category.toLowerCase().includes(lowercasedQuery) ||
        tool.description?.toLowerCase().includes(lowercasedQuery)
    );
  }

  if (category) {
    tools = tools.filter((tool) => tool.category === category);
  }
  
  if (tools.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg bg-card border-2 border-dashed border-white/10">
        <FileQuestion className="w-16 h-16 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">Nenhuma Ferramenta Encontrada</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Tente ajustar sua busca ou filtros. Ou adicione uma nova ferramenta!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
      {tools.map((tool) => (
        <ToolCard key={tool.id} tool={tool} />
      ))}
    </div>
  );
}
