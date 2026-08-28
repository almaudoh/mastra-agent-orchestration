import { Mastra } from '@mastra/core';
import { Observability, MastraStorageExporter, MastraPlatformExporter } from '@mastra/observability';
import { LangfuseExporter } from '@mastra/langfuse';
import { config } from 'dotenv';

// import { summarizerAgent } from './agents/summarizer';
// import { ragAgent } from './agents/rag';
import { generalAgent } from './agents/general';
// import { createRouterAgent } from './agents/router';


config();


export const mastra = new Mastra({
    agents: {
        // routerAgent: createRouterAgent(),
        generalAgent,
        // ragAgent,
        // summarizerAgent,
    },
    observability: new Observability({
        configs: {
            default: {
                serviceName: 'mastra-agent-service',
                exporters: [
                    new MastraStorageExporter(),
                    // new MastraPlatformExporter(),
                    new LangfuseExporter({
                        publicKey: process.env.LANGFUSE_PUBLIC_KEY,
                        secretKey: process.env.LANGFUSE_SECRET_KEY,
                        baseUrl: process.env.LANGFUSE_BASE_URL || 'http://localhost:3000',
                        realtime: true,  // process.env.NODE_ENV == 'development'
                    }),
                ],
            },
        },
    }),
});
