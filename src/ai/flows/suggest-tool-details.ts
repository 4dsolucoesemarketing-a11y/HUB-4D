'use server';

/**
 * @fileOverview A tool detail suggestion AI agent.
 *
 * - suggestToolDetails - A function that suggests tool details based on a given URL.
 * - SuggestToolDetailsInput - The input type for the suggestToolDetails function.
 * - SuggestToolDetailsOutput - The return type for the suggestToolDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestToolDetailsInputSchema = z.object({
  url: z.string().describe('The URL of the tool to identify.'),
});
export type SuggestToolDetailsInput = z.infer<typeof SuggestToolDetailsInputSchema>;

const SuggestToolDetailsOutputSchema = z.object({
  type: z.string().describe('The type of the tool (e.g., Google Sheets, Google Docs, Notion, Figma, GitHub).'),
  category: z.string().describe('The suggested category for the tool (e.g., Design, Dev, Finance, Marketing, IA, Outros).'),
  icon: z.string().describe('The suggested icon for the tool (e.g., sheets.svg, docs.svg, notion.svg, figma.svg, github.svg).'),
  color: z.string().describe('The suggested color for the tool (e.g., #34A853, #4285F4, #000000, #F24E1E, #181717).'),
  description: z.string().describe('A brief, one-sentence description of what the tool is used for.'),
});
export type SuggestToolDetailsOutput = z.infer<typeof SuggestToolDetailsOutputSchema>;

export async function suggestToolDetails(input: SuggestToolDetailsInput): Promise<SuggestToolDetailsOutput> {
  return suggestToolDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestToolDetailsPrompt',
  input: {schema: SuggestToolDetailsInputSchema},
  output: {schema: SuggestToolDetailsOutputSchema},
  prompt: `You are an expert at identifying web-based tools based on their URL and suggesting appropriate metadata.

  Given the following URL, identify the tool type, suggest a category, an icon, a color, and a brief one-sentence description. Return your response as a JSON object.

  URL: {{{url}}}

  Consider these examples:
  {"url": "https://sheets.google.com/spreadsheets/d/", "type": "Google Sheets", "category": "Financeiro", "icon": "sheets.svg", "color": "#34A853", "description": "A powerful spreadsheet application for data analysis and organization."}
  {"url": "https://docs.google.com/document/d/", "type": "Google Docs", "category": "Outros", "icon": "docs.svg", "color": "#4285F4", "description": "A collaborative word processor for creating and editing documents online."}
  {"url": "https://www.notion.so/", "type": "Notion", "category": "Outros", "icon": "notion.svg", "color": "#000000", "description": "An all-in-one workspace for notes, tasks, wikis, and databases."}
  {"url": "https://www.figma.com/file/", "type": "Figma", "category": "Design", "icon": "figma.svg", "color": "#F24E1E", "description": "A collaborative interface design tool for creating websites, apps, and more."}
  {"url": "https://github.com/", "type": "GitHub", "category": "Dev", "icon": "github.svg", "color": "#181717", "description": "A platform for version control and collaboration, letting you and others work together on projects from anywhere."}
  `,
});

const suggestToolDetailsFlow = ai.defineFlow(
  {
    name: 'suggestToolDetailsFlow',
    inputSchema: SuggestToolDetailsInputSchema,
    outputSchema: SuggestToolDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
