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

export type Task = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  createdAt: string;
};
