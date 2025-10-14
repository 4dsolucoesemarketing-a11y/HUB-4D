export type ToolCategory =
  | "Design"
  | "Dev"
  | "Gestão"
  | "Financeiro"
  | "Marketing"
  | "IA"
  | "Outros";

export type Tool = {
  id: string;
  name: string;
  url: string;
  type: string;
  category: ToolCategory;
  icon: string;
  color: string;
  description?: string;
  createdAt: string;
  lastAccess?: string;
  owner?: string;
};
