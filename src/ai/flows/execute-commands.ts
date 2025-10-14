'use server';

/**
 * @fileOverview An AI agent that executes commands based on user input.
 *
 * - executeCommand - A function that handles the execution of commands.
 * - ExecuteCommandInput - The input type for the executeCommand function.
 * - ExecuteCommandOutput - The return type for the executeCommand function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getTools } from '@/lib/data';
import { Tool } from '@/lib/types';

const ExecuteCommandInputSchema = z.object({
  command: z.string().describe('The command to execute.'),
});
export type ExecuteCommandInput = z.infer<typeof ExecuteCommandInputSchema>;

const ExecuteCommandOutputSchema = z.object({
  result: z.string().describe('The result of the command execution.'),
});
export type ExecuteCommandOutput = z.infer<typeof ExecuteCommandOutputSchema>;

// Define a new input schema that includes the tools
const ExecuteCommandWithContextInputSchema = ExecuteCommandInputSchema.extend({
  tools: z.array(z.any()).describe("List of available tools."),
});

export async function executeCommand(input: ExecuteCommandInput): Promise<ExecuteCommandOutput> {
  const tools = await getTools();
  return executeCommandFlow({ ...input, tools });
}

const prompt = ai.definePrompt({
  name: 'executeCommandPrompt',
  input: {schema: ExecuteCommandWithContextInputSchema},
  output: {schema: ExecuteCommandOutputSchema},
  prompt: `You are an intelligent agent capable of understanding and responding to commands about a set of tools.

You will receive a command from the user and a list of available tools in JSON format.
Your task is to analyze the user's command and provide a concise and helpful response based on the provided tool data.

User's command: {{{command}}}

Available tools:
{{{json tools}}}

Based on the command and the tools, generate a helpful response. For example, if the user asks to list tools in a category, list their names. If they ask for a description, provide it.
`,
});

const executeCommandFlow = ai.defineFlow(
  {
    name: 'executeCommandFlow',
    inputSchema: ExecuteCommandWithContextInputSchema,
    outputSchema: ExecuteCommandOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
