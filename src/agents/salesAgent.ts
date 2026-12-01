import { listDinos, dinoInfo } from '../tools/dinoTools.ts';
import { Agent, run, tool } from '@openai/agents';
import { z } from 'zod';
import { dinoGuardrails } from './dinoGuardrails';
import { model } from '../llm.ts';


export const salesAgent = new Agent({
  name: 'sales Agent',
  instructions: 'We sell pillows. Answer questions about orders, such as who ordered, is it in stock or how long does it take for deliviring',
  model,
  outputType: z.object({
    isAboutPillows: z.boolean(),
    reasoning: z.string()
  })
});

// macht refund bis 5000€ 