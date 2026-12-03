import { listDinos, dinoInfo } from '../tools/dinoTools.ts';
import { Agent, run, tool } from '@openai/agents';
import { z } from 'zod';
import { model } from '../llm.ts';


export const salesAgent = new Agent({
  name: 'sales Agent',
  instructions: 'We sell dinosaurs. Answer questions about orders, such as who ordered, is it in stock or how long does it take for deliviring. Refunds are handled by the managerAgent',
  model,
});
