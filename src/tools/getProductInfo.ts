import { tool } from '@openai/agents';
import { z } from 'zod';
import { getDinos } from '../lib/notion.ts';


export const listDinos = tool({
    name: 'dino_list',
    description: 'Get a list of dino. Show Names and color.',
    parameters: z.object({}),
    execute: async () => {
        const dinos = await getDinos();
        if (dinos.length === 0) return `No dinos in our catalogue`;

        return JSON.stringify(
            dinos.map((dino) => ({ name: dino.name, color: dino.color }))
        );
    }
});



export const dinoInfo = tool({
    name: 'dinoInfo',
    description: 'Get more Info about the dino except the information who ordered one.',
    parameters: z.object({
        name: z.string().describe('The name of the dinosaur to look up')
    }),
    execute: async ({ name }) => {
        const dinos = await getDinos();
        const dino = dinos.find((d) => d.name.toLowerCase().includes(name.toLowerCase())); // "t-rex" finds "T-Rex whatever (...)"
        if (!dino) return `No dino called ${name} was found.`;

        const { orderedBy, ...info } = dino; // orderedBy bleibt geheim
        return JSON.stringify(info);
    }
});
