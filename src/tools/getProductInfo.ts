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