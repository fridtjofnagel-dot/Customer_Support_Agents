import { listDinos, dinoInfo } from '../tools/getProductInfo.ts';
import { Agent, run, tool } from '@openai/agents';
import { z } from 'zod';
import { model } from '../llm.ts';

export const productAgent = new Agent({
  name: 'productAgent',
  instructions: 'Answer questions about Products. Use dinoTools for facts. Answer anything else briefly without tools. But do not make up facts. If you dont know, say so. Do not answer questions related to orders (price, in stock?, delivery time, ordered by).',
  handoffDescription: 'Answers questions about products. Do not answers price, stock or ordered by or refund. ',
  model,
  tools: [listDinos, dinoInfo]
});
