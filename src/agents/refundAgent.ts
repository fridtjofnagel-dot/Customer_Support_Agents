import { Agent, run, tool } from '@openai/agents';
import { z } from 'zod';
import { model } from '../llm.ts';

const refundAgent = new Agent({
  name: 'Refund Agent',
  handoffDescription: 'Questions about pillows, delivery and returns',
  instructions: 'You work for a company that sells dinosaurs. Be friendly and concise Decide wether a refund above 5000$ is ok. Approve if the reason sounds reasonable. For example the dinosaurs was dead in the box. Or it was the wrong dinosaur.',
  model
});



// Auch hier ein Agent as a service