import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-tool-details.ts';
// The execute-commands flow is not a genkit flow anymore
// import '@/ai/flows/execute-commands.ts';
