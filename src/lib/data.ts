import "server-only";
import { Tool } from "./types";
import fs from "fs/promises";
import path from "path";

const toolsFilePath = path.join(process.cwd(), "src", "lib", "tools.json");

async function readTools(): Promise<Tool[]> {
  try {
    const data = await fs.readFile(toolsFilePath, "utf-8");
    const tools = JSON.parse(data);
    // Sort tools by creation date, newest first
    return tools.sort((a: Tool, b: Tool) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    // If the file doesn't exist, return an empty array
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    console.error("Error reading tools file:", error);
    throw error;
  }
}

async function writeTools(tools: Tool[]): Promise<void> {
  try {
    await fs.writeFile(toolsFilePath, JSON.stringify(tools, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing tools file:", error);
    throw error;
  }
}

export async function getTools(): Promise<Tool[]> {
  return readTools();
}

type NewTool = Omit<Tool, "id" | "createdAt">;

export async function addTool(newTool: NewTool): Promise<Tool> {
  const tools = await readTools();
  const tool: Tool = {
    ...newTool,
    id: (Math.random() * 10000).toFixed(0).toString(),
    createdAt: new Date().toISOString(),
  };
  const newTools = [tool, ...tools];
  await writeTools(newTools);
  return tool;
}

export async function deleteTool(id: string): Promise<void> {
  let tools = await readTools();
  const initialLength = tools.length;
  tools = tools.filter((tool) => tool.id !== id);
  if (tools.length < initialLength) {
    await writeTools(tools);
  } else {
    throw new Error("Tool not found");
  }
}

export async function getToolIcon(type: string) {
    // In a real app, this might do a lookup
    return `${type.toLowerCase().replace(' ', '-')}.svg`;
}
