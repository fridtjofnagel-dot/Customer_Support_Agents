import { listDinos, dinoInfo } from '../tools/getProductInfo.ts';
import { Agent } from '@openai/agents';
import { model } from '../llm.ts';


export const salesAgent = new Agent({
  name: 'salesAgent',
  instructions: 'We sell dinosaurs. Answer questions about orders, such as who ordered, is it in stock or how long does it take for deliviring. Refunds are handled by the managerAgent',
  handoffDescription: 'Answers questions about orders or if it is in stock. Or how long is the deliviring time. But do not answer rund queries.',
  model,
  tools: [listDinos, dinoInfo]
});


