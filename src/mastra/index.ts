import { Mastra } from '@mastra/core';
import { createRouterAgent } from './agents/router';
import { config } from 'dotenv';

config();


export const mastra = new Mastra({
    agents: {
        routerAgent: createRouterAgent(),
    }
});
