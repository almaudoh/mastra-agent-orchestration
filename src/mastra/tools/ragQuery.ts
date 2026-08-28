// import { LibSQLVector } from '@mastra/libsql';
// import { createVectorQueryTool } from '@mastra/rag';
// import { getDbPath } from '../utils.ts';
// import { ModelRouterEmbeddingModel } from '@mastra/core/llm';

// const vectorStore = new LibSQLVector({
//   id: 'local-vectors',
//   url: `file:${getDbPath()}/vectors.db`,
// });

// export const ragQueryTool = createVectorQueryTool({
//   vectorStoreName: 'local',
//   indexName: 'summaries',
//   model: new ModelRouterEmbeddingModel('openrouter/nemotron-3-embed-1b:free'),
//   description: 'Search previously ingested summaries for relevant context',
//   vectorStore,
// });
