import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { generalAgent } from './general';
// import { ragAgent } from './rag';
import { summarizerAgent } from './summarizer';
// import { LibSQLStore } from '@mastra/libsql';
import { getDbPath } from '../utils';

export const createRouterAgent = () => {
    const agentList = [
        generalAgent,
        // ragAgent,
        summarizerAgent,
    ];
    return new Agent({
        id: 'router-agent',
        name: 'Router Agent',
        model: 'openrouter/nvidia/nemotron-3-nano-30b-a3b:free',
        instructions: `
            You are an orchestrating agent that decides which sub-agent to send specific tasks to
            depending on the user's prompt or request. Here are the agents you currently have:\n\n
            ${ agentList.map((agent: Agent) => `${agent.id}: ${agent.getDescription()}\n`)}\n
            Call the correct one to carry out the task as appropriate.
        `,
        agents: { generalAgent, summarizerAgent },
        // memory: new Memory({
        //     storage: new LibSQLStore({ id: 'storage', url: `file:${getDbPath()}/vectors.db` })
        // })
    });
}
