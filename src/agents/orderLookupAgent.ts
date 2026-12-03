import { Agent, run, tool } from '@openai/agents';
import { z } from 'zod';
import { model } from '../llm.ts';


const orderLookupAgent = new Agent({
  name: 'CorderLookupAgent',
  handoffDescription: 'Questions about orders',
  instructions: 'You work for a company that sells dinosaurs. Be friendly and concise. Answer questions about the status of an order.',
  handoffDescription: '',
  model
});

// das ist der Agent as a Service!

