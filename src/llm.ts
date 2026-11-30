import OpenAI from 'openai';
import { setDefaultOpenAIClient, setOpenAIAPI, setTracingDisabled } from '@openai/agents';

setDefaultOpenAIClient(
  new OpenAI({
    apiKey: process.env.ANTHROPIC_API_KEY,
    baseURL: 'https://api.anthropic.com/v1/'
  })
);
setOpenAIAPI('chat_completions');
setTracingDisabled(true);

export const model = process.env.LLM_MODEL ?? 'claude-haiku-5-5';