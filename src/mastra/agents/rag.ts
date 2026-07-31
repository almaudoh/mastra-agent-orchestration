import { Agent } from '@mastra/core/agent';
import { ragQueryTool } from '../tools/ragQuery';


export const ragAgent = new Agent({
    id: 'rag-agent',
    name: 'RAG Agent',
    model: 'openrouter/nvidia/nemotron-3-nano-30b-a3b:free',
    description: 'An agent that queries internal data sources for information',
    instructions: `
        You are an agent that has access to internal organization information
        Use the rag tool to search based on user's query.
    `,
    tools: { ragQueryTool },
});
