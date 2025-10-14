"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { suggestToolDetails } from "@/ai/flows/suggest-tool-details";
import { addTool as dbAddTool, deleteTool as dbDeleteTool } from "./data";
import { ToolCategory } from "./types";
import { CATEGORIES } from "./categories";

// Schema now includes all details from the AI suggestion
const addToolSchema = z.object({
  url: z.string().url(),
  name: z.string().min(2),
  category: z.enum(Object.keys(CATEGORIES) as [ToolCategory, ...ToolCategory[]]),
  description: z.string().optional(),
  type: z.string().optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
});

export async function suggestDetailsAction(url: string) {
  if (!url) return null;

  try {
    const details = await suggestToolDetails({ url });
    return details;
  } catch (error) {
    console.error("AI suggestion failed:", error);
    // Re-throw the error to be caught by the client
    throw error;
  }
}

export async function addToolAction(values: z.infer<typeof addToolSchema>) {
  // The schema now includes all fields, so we don't need a separate AI call here.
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
