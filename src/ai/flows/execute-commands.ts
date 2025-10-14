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

const ExecuteCommandInputSchema = z.object({
  command: z.string().describe('The command to execute.'),
});
export type ExecuteCommandInput = z.infer<typeof ExecuteCommandInputSchema>;

const ExecuteCommandOutputSchema = z.object({
  result: z.string().describe('The result of the command execution.'),
});
export type ExecuteCommandOutput = z.infer<typeof ExecuteCommandOutputSchema>;

export async function executeCommand(input: ExecuteCommandInput): Promise<ExecuteCommandOutput> {
  return executeCommandFlow(input);
}

const prompt = ai.definePrompt({
  name: 'executeCommandPrompt',
  input: {schema: ExecuteCommandInputSchema},
  output: {schema: ExecuteCommandOutputSchema},
  prompt: `You are an intelligent agent capable of executing commands.

You will receive a command from the user, and you will execute it.

Command: {{{command}}}

Respond with the result of the command execution.
`,
});

const executeCommandFlow = ai.defineFlow(
  {
    name: 'executeCommandFlow',
    inputSchema: ExecuteCommandInputSchema,
    outputSchema: ExecuteCommandOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
