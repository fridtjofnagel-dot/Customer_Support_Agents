import { Agent, InputGuardrailTripwireTriggered, run, type InputGuardrail } from '@openai/agents';
import { z } from 'zod';
import { model } from '../llm.ts';








const topicCheck = new Agent({
  name: 'Topic Check',
  instructions: 'We sell dinosaurs. Decide whether the message is about dinosaurs or an order of dinosaurs.',
  model,
  outputType: z.object({
    isAboutPillows: z.boolean(),
    reasoning: z.string()
  })
});

const pillowGuardrail: InputGuardrail = {
  name: 'dinosaurs topic',
  runInParallel: false,
  execute: async ({ input, context }) => {
    const result = await run(topicCheck, input, { context });
    return {
      outputInfo: result.finalOutput,
      tripwireTriggered: !result.finalOutput?.isAboutPillows
    };
  }
};

const supportAgent = new Agent({
  name: 'Customer Support Agent',
  instructions: 'You support a company that sells very cool dinosaurs. Be friendly and concise.',
  model,
  inputGuardrails: [pillowGuardrail]
});

try {
  const result = await run(supportAgent, 'What is the meaning of life?');
  console.log(result.finalOutput);
} catch (error) {
  if (error instanceof InputGuardrailTripwireTriggered) {
    console.log('Blocked: this request is not about dinosaurs.');
  } else {
    throw error;
  }
}