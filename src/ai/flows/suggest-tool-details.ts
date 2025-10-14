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

  Given the following URL, identify the tool type, suggest a category, an icon, and a color. Return your response as a JSON object.

  URL: {{{url}}}

  Consider these examples:
  {"url": "https://sheets.google.com/spreadsheets/d/", "type": "Google Sheets", "category": "Financeiro", "icon": "sheets.svg", "color": "#34A853"}
  {"url": "https://docs.google.com/document/d/", "type": "Google Docs", "category": "Outros", "icon": "docs.svg", "color": "#4285F4"}
  {"url": "https://www.notion.so/", "type": "Notion", "category": "Outros", "icon": "notion.svg", "color": "#000000"}
  {"url": "https://www.figma.com/file/", "type": "Figma", "category": "Design", "icon": "figma.svg", "color": "#F24E1E"}
  {"url": "https://github.com/", "type": "GitHub", "category": "Dev", "icon": "github.svg", "color": "#181717"}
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
