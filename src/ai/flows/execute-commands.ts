/**
 * Hub4D – Integração com GPT-4o-mini
 * Substitui o Gemini pelo modelo da OpenAI
 */

import 'dotenv/config';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

if (!OPENAI_API_KEY) {
  console.error('❌ OPENAI_API_KEY não encontrada. Adicione no arquivo .env');
}

export async function runAgent(input: string) {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'Você é o Agente Técnico do Hub4D. Responda de forma clara, útil e objetiva sobre tecnologia, negócios e organização do sistema.',
          },
          { role: 'user', content: input },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Error from OpenAI: ${response.status} ${response.statusText}`, errorBody);
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "Não foi possível obter uma resposta.";
  } catch (error) {
    console.error('Erro ao executar o agente:', error);
    throw new Error("Falha na comunicação com o agente de IA.");
  }
}
