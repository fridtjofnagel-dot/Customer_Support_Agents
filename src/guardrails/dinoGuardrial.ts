import { Agent, run, type InputGuardrail } from '@openai/agents';
import { z } from 'zod';
import { model } from '../llm.ts';


const topicCheck = new Agent({
  name: 'Topic Check',
  instructions: `We sell dinosaurs. Do not answer the customer.
  Only decide whether the message is on topic.
  On topic: buying dinosaurs, existing orders, questions about dinosaurs in our catalogue, refunds.
  Everything else is off topic.`,
  model,
  outputType: z.object({
    isAboutDinos: z.boolean(),
    reasoning: z.string()
  })
});

export const dinoGuardrail: InputGuardrail = {
  name: 'dinosaur topic',
  runInParallel: false,
  execute: async ({ input, context }) => {
    const result = await run(topicCheck, input, { context });
    return {
      outputInfo: result.finalOutput,
      tripwireTriggered: !result.finalOutput?.isAboutDinos
    };
  }
};