import { Agent, run, tool } from '@openai/agents';
import { z } from 'zod';
// import { model } from '../llm.ts';
import { Client, isFullPage, type PageObjectResponse } from '@notionhq/client';


export const listDinos = tool({
    name: 'dino_ino_list',
    description: 'Get a list of dino'
};







export const dinoInfo = tool ({
    name: 'dinoInfo';
    description; 'Get more Info about the dino except the information who ordered one.'
    
})


import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { run, InputGuardrailTripwireTriggered, type AgentInputItem } from '@openai/agents';
import { triageAgent } from './agents/triageAgent.ts';

const rl = readline.createInterface({ input, output });
let history: AgentInputItem[] = [];

console.log('🦖 Dino Shop Support – tippe "exit" zum Beenden\n');

while (true) {
  const message = (await rl.question('Du: ')).trim();
  if (message === 'exit') break;
  if (!message) continue;

  try {
    let result = await run(triageAgent, [...history, { role: 'user', content: message }]);

    // Solange ein Tool auf Freigabe wartet: im Terminal nachfragen
    while (result.interruptions.length > 0) {
      for (const item of result.interruptions) {
        console.log(`\n⚠️  ${item.agent.name} möchte "${item.rawItem.name}" ausführen:`);
        console.log(`   ${item.rawItem.arguments}`);
        const answer = (await rl.question('   Freigeben? (j/n): ')).trim().toLowerCase();
        if (answer === 'j') result.state.approve(item);
        else result.state.reject(item);
      }
      result = await run(triageAgent, result.state);
    }

    console.log(`\n[${result.lastAgent?.name}]: ${result.finalOutput}\n`);
    history = result.history; // Gespräch für die nächste Frage merken
  } catch (err) {
    if (err instanceof InputGuardrailTripwireTriggered) {
      console.log('\n🚫 Sorry, dazu kann ich nichts sagen – ich helfe nur bei Fragen zu unseren Dinos.\n');
    } else {
      console.error('\n💥 Fehler:', err, '\n');
    }
  }
}

rl.close();