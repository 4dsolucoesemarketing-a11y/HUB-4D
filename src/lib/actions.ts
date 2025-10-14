"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { suggestToolDetails } from "@/ai/flows/suggest-tool-details";
import { addTool as dbAddTool, deleteTool as dbDeleteTool, getToolIcon } from "./data";
import { ToolCategory } from "./types";
import { CATEGORIES } from "./categories";

const addToolSchema = z.object({
  url: z.string().url(),
  name: z.string().min(2),
  category: z.enum(Object.keys(CATEGORIES) as [ToolCategory, ...ToolCategory[]]),
  description: z.string().optional(),
});

export async function suggestDetailsAction(url: string) {
  if (!url) return null;

  try {
    const details = await suggestToolDetails({ url });
    return details;
  } catch (error) {
    console.error("AI suggestion failed:", error);
    // Return a generic suggestion on failure
    return {
        type: 'Link Genérico',
        category: 'Outros',
        icon: 'link.svg',
        color: '#808080',
        description: 'Um link para uma ferramenta web.'
    }
  }
}

export async function addToolAction(values: z.infer<typeof addToolSchema>) {
  const validatedFields = addToolSchema.safeParse(values);

  if (!validatedFields.success) {
    throw new Error("Invalid tool data");
  }

  const { url, name, category, description } = validatedFields.data;

  // Use AI to get type, icon, color if not provided by description
  const details = await suggestToolDetails({ url }).catch(() => ({
    type: name, // fallback to provided name
    category: category,
    icon: 'link.svg',
    color: '#808080',
    description: description || ''
  }));
  
  await dbAddTool({
    name: name,
    url,
    category,
    description: description || details.description,
    type: details.type,
    icon: details.icon,
    color: details.color,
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
