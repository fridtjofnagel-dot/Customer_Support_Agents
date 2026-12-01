import { Agent, handoff, run, type RunContext } from '@openai/agents';
import { z } from 'zod';
import { model } from '../llm.ts';
import { salesAgent } from './salesAgent'; 
import { productAgent } from './productAgent';
import { managerAgent } from './managerAgent.ts';

export const triageAgent = Agent.create({
  name: 'Triage Agent',
  instructions: 'Route the customer to the right agent. Never answer yourself.',
  model,
  handoffs: [
    salesAgent,
    productAgent,
    handoff(managerAgent, { inputFilter: removeAllTools })
  ]
});