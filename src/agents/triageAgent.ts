import { Agent, handoff } from '@openai/agents';
import { model } from '../llm.ts';
import { salesAgent } from './salesAgent.ts'; 
import { productAgent } from './productAgent.ts';
import { managerAgent } from './managerAgent.ts';
import { dinoGuardrail } from '../guardrails/dinoGuardrail.ts';
import { removeAllTools } from '@openai/agents-core/extensions';

export const triageAgent = Agent.create({
  name: 'Triage Agent',
  instructions: 'Route the customer to the right agent. Never answer yourself.',
  model,
  inputGuardrails: [dinoGuardrail],
  handoffs: [
    salesAgent,
    productAgent,
    handoff(managerAgent, { inputFilter: removeAllTools })
  ]
});



