"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { addTool as dbAddTool, deleteTool as dbDeleteTool } from "./data";
import { ToolCategory } from "./types";
import { CATEGORIES } from "./categories";

// Schema for manually adding a tool
const addToolSchema = z.object({
  url: z.string().url(),
  name: z.string().min(2),
  category: z.enum(Object.keys(CATEGORIES) as [ToolCategory, ...ToolCategory[]]),
  description: z.string().optional(),
  // Hardcoded defaults, since AI suggestion is removed
  type: z.string().default("Link"),
  icon: z.string().default("link.svg"),
  color: z.string().default("#808080"),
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
    type,
    icon,
    color,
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
