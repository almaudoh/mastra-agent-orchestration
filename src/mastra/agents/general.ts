import { Agent } from '@mastra/core/agent';


export const generalAgent = new Agent({
    id: 'general-purpose-agent',
    name: 'General Purpose Agent',
    model: 'openrouter/nvidia/nemotron-3-nano-30b-a3b:free',
    description: 'This agent answers general questions that other agents cannot handle',
    instructions: `
        You are a general purpose agent that can answer question on any area.
        Give your best answer, where you are sure, and where you are not, you can
        ask for additional clarification.
    `
});