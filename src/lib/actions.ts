"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { addTool as dbAddTool, deleteTool as dbDeleteTool } from "./data";
import { addTask as dbAddTask, deleteTask as dbDeleteTask } from "./tasks-data";
import { ToolCategory } from "./types";
import { CATEGORIES } from "./categories";

// Schema for manually adding a tool
const addToolSchema = z.object({
  url: z.string().url(),
  name: z.string().min(2),
  category: z.enum(Object.keys(CATEGORIES) as [ToolCategory, ...ToolCategory[]]),
  description: z.string().optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
  type: z.string().optional(),
});


export async function addToolAction(values: z.infer<typeof addToolSchema>) {
  const validatedFields = addToolSchema.safeParse(values);

  if (!validatedFields.success) {
    console.error("Invalid tool data:", validatedFields.error.flatten().fieldErrors);
    throw new Error("Dados da ferramenta inválidos");
  }
  
  const { name, url, category, description, type, icon, color } = validatedFields.data;

  await dbAddTool({
    name,
    url,
    category,
    description,
    type: type || "Link",
    icon: icon || "link.svg",
    color: color || "#808080",
  });

  revalidatePath("/");
}

export async function deleteToolAction(toolId: string) {
  if (!toolId) {
    throw new Error("Tool ID is required");
  }

  await dbDeleteTool(toolId);
  revalidatePath("/");
}

const addTaskSchema = z.object({
  title: z.string().min(2, "O título deve ter pelo menos 2 caracteres."),
  date: z.string(),
  time: z.string().optional(),
});

export async function addTaskAction(values: z.infer<typeof addTaskSchema>) {
  const validatedFields = addTaskSchema.safeParse(values);

  if (!validatedFields.success) {
    console.error("Invalid task data:", validatedFields.error.flatten().fieldErrors);
    throw new Error("Dados da tarefa inválidos");
  }
  
  await dbAddTask(validatedFields.data);

  revalidatePath("/calendar");
}


export async function deleteTaskAction(taskId: string) {
  if (!taskId) {
    throw new Error("Task ID is required");
  }

  await dbDeleteTask(taskId);
  revalidatePath("/calendar");
}
