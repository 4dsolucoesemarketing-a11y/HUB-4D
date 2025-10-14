import "server-only";
import { Tool } from "./types";

let tools: Tool[] = [
    {
        id: "1",
        name: "Painel Financeiro",
        url: "https://docs.google.com/spreadsheets/d/example1",
        type: "Google Sheets",
        category: "Financeiro",
        icon: "sheets.svg",
        color: "#34A853",
        description: "Dashboard de lucros e gastos da empresa, atualizado em tempo real.",
        createdAt: "2025-10-14T08:00:00Z",
    },
    {
        id: "2",
        name: "Design System v2",
        url: "https://www.figma.com/file/example2",
        type: "Figma",
        category: "Design",
        icon: "figma.svg",
        color: "#F24E1E",
        description: "Biblioteca de componentes e guia de estilo para todos os produtos Hub4D.",
        createdAt: "2025-10-12T11:30:00Z",
    },
    {
        id: "3",
        name: "Repositório Principal",
        url: "https://github.com/example/hub4d",
        type: "GitHub",
        category: "Dev",
        icon: "github.svg",
        color: "#181717",
        description: "Código-fonte do projeto Hub 4D, incluindo frontend e backend.",
        createdAt: "2025-10-10T15:00:00Z",
    },
    {
        id: "4",
        name: "Documento de Requisitos",
        url: "https://www.notion.so/example/prd",
        type: "Notion",
        category: "Gestão",
        icon: "notion.svg",
        color: "#000000",
        description: "PRD detalhado para o desenvolvimento do Agente Central de Gestão.",
        createdAt: "2025-10-09T09:45:00Z",
    },
    {
        id: "5",
        name: "Campanha de Lançamento",
        url: "https://docs.google.com/document/d/example3",
        type: "Google Docs",
        category: "Marketing",
        icon: "docs.svg",
        color: "#4285F4",
        description: "Planejamento e estratégia para a campanha de marketing de lançamento.",
        createdAt: "2025-10-13T14:20:00Z",
    },
    {
        id: "6",
        name: "Modelo de IA para Análise",
        url: "https://colab.research.google.com/drive/example4",
        type: "Colab",
        category: "IA",
        icon: "brain-circuit.svg",
        color: "#f9ab00",
        description: "Notebook para análise de sentimentos dos feedbacks de usuários.",
        createdAt: "2025-10-11T18:00:00Z",
    }
];

// Simulate a database call
export async function getTools(): Promise<Tool[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(tools), 500);
  });
}

type NewTool = Omit<Tool, "id" | "createdAt">;

export async function addTool(newTool: NewTool): Promise<Tool> {
  return new Promise((resolve) => {
    const tool: Tool = {
      ...newTool,
      id: (Math.random() * 10000).toFixed(0).toString(),
      createdAt: new Date().toISOString(),
    };
    tools.unshift(tool);
    setTimeout(() => resolve(tool), 300);
  });
}

export async function deleteTool(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const initialLength = tools.length;
    tools = tools.filter((tool) => tool.id !== id);
    if (tools.length < initialLength) {
        setTimeout(() => resolve(), 300);
    } else {
        setTimeout(() => reject(new Error("Tool not found")), 300);
    }
  });
}

export async function getToolIcon(type: string) {
    // In a real app, this might do a lookup
    return `${type.toLowerCase().replace(' ', '-')}.svg`;
}
