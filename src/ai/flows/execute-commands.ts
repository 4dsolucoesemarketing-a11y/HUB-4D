'use server';

/**
 * @fileOverview An intelligent agent that can answer questions about the tools.
 *
 * - executeCommand - A function that runs the agent.
 * - ExecuteCommandInput - The input type for the executeCommand function.
 * - ExecuteCommandOutput - The return type for the executeCommand function.
 */

import {ai} from '@/ai/genkit';
import {getTools} from '@/lib/data';
import {z} from 'genkit';

const ExecuteCommandInputSchema = z.object({
  command: z.string().describe('The user\'s command or question.'),
});
export type ExecuteCommandInput = z.infer<typeof ExecuteCommandInputSchema>;

export type ExecuteCommandOutput = string;

export async function runAgent(input: string): Promise<ExecuteCommandOutput> {
  return executeCommandFlow({command: input});
}

const prompt = ai.definePrompt({
  name: 'executeCommandPrompt',
  input: {
    schema: z.object({
      command: z.string(),
      tools: z.any(),
    }),
  },
  output: {
    format: 'text',
  },
  prompt: `Você é o Agente Técnico do Hub4D. Sua tarefa é responder aos comandos do usuário com base nas ferramentas disponíveis. Responda de forma clara, útil e objetiva sobre tecnologia, negócios e organização do sistema.

  Ferramentas disponíveis:
  {{{json tools}}}

  Comando do usuário: {{{command}}}

  Se o usuário pedir para listar ferramentas, liste-as com seus nomes e categorias. Se pedir detalhes de uma ferramenta, forneça a descrição, se disponível.
  `,
});

const executeCommandFlow = ai.defineFlow(
  {
    name: 'executeCommandFlow',
    inputSchema: ExecuteCommandInputSchema,
    outputSchema: z.string(),
  },
  async ({command}) => {
    const tools = await getTools();
    const {output} = await prompt({
      command,
      tools,
    });
    return output || 'Não foi possível obter uma resposta.';
  }
);