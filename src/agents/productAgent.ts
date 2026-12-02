import { listDinos, dinoInfo } from '../tools/dinoTools.ts';
import { Agent, run, tool } from '@openai/agents';
import { z } from 'zod';
import { dinoGuardrails } from './dinoGuardrails';
import { model } from '../llm.ts';

export const productAgent = new Agent({
  name: 'productAgent',
  instructions: 'Answer questions about Products. Use dinoTools for facts. Answer anything else briefly without tools. But do not make up facts. If you dont know, say so. Do not answer questions related to orders (price, in stock?, delivery time, ordered by).',
  model,
  outputType: z.object({
    isAboutDinos: z.boolean(),
    reasoning: z.string()})
  tools: [listDinos, dinoInfo]
});
