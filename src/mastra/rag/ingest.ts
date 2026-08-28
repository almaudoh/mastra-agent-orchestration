// import { embedMany } from 'ai';
// import { openai } from '@ai-sdk/openai';
// import { LibSQLVector } from '@mastra/libsql';
// import { MDocument } from '@mastra/rag';
// import { getDbPath } from '../utils.ts';
// import { meta } from 'zod/v4/core';
// import { ModelRouterEmbeddingModel } from '@mastra/core/llm';

// const vectorStore = new LibSQLVector({
//   id: 'local-vectors',
//   url: `file:${getDbPath()}/vectors.db`,
// });

// export async function ingestDocument(text: string, type: 'text' | 'html' | 'markdown' | 'json', metadata: Record<string, string>) {
//   let doc;
//   if (type == 'text') {
//     doc = MDocument.fromText(text, metadata);
//   }
//   else if (type == 'html') {
//     doc = MDocument.fromHTML(text, metadata);
//   }
//   else if (type == 'markdown') {
//     doc = MDocument.fromMarkdown(text, metadata);
//   }
//   else if (type == 'json') {
//     doc = MDocument.fromJSON(text, metadata);
//   }
//   else {
//     throw Error(`Document type ${type} is not supported`)
//   }

//   const chunks = await doc.chunk({
//     strategy: 'recursive',
//     maxSize: 512,
//     overlap: 50,
//   });

//   const { embeddings } = await embedMany({
//     model: new ModelRouterEmbeddingModel('openrouter/nemotron-3-embed-1b:free'),
//     values: chunks.map((chunk) => chunk.text),
//     maxRetries: 3,
//   });

//   await vectorStore.upsert({
//     indexName: 'summaries',
//     vectors: embeddings,
//     metadata: chunks.map((chunk) => ({ text: chunk.text, ...metadata })),
//   });

//   console.log(`Ingested ${chunks.length} chunks from "${metadata.title}"`);
// }
