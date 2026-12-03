import { Agent, run } from '@openai/agents';
import { model } from '../llm.ts';
import { orderLookupAgent } from './orderLookupAgent.ts',
import { refundAgent } from './refundAgent.ts'


export const managerAgent = new Agent({
  name: 'Manager',
  instructions: 'You answer customers. Use orderLookupAgent for details to orders and refundAgent if you want a decision wether a refund is recommended. You always write the final reply yourself.',
  model,
  tools: [
    orderLookupAgent,
    refundAgent
  ]
});