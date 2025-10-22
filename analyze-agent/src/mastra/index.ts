
import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { weatherWorkflow } from './workflows/weather-workflow';
import { weatherAgent } from './agents/weather-agent';
import { ecommerceWorkflow } from './workflows/analyze-workflow';
import { finalAgent } from './agents/final-agent';
import { overviewAgent, summaryAgent, uiAgent } from './agents/ecomerce-agent';
import { markdownAgent } from './agents/markdown-agent';
import { templateWorkflow } from './workflows/template-workflow';

export const mastra = new Mastra({
  workflows: { weatherWorkflow, ecommerceWorkflow , templateWorkflow},
  agents: { weatherAgent, overviewAgent, uiAgent , finalAgent, summaryAgent, markdownAgent},
  storage: new LibSQLStore({
    // stores observability, scores, ... into memory storage, if it needs to persist, change to file:../mastra.db
    url: ":memory:",
  }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
  telemetry: {
    // Telemetry is deprecated and will be removed in the Nov 4th release
    enabled: false, 
  },
  observability: {
    // Enables DefaultExporter and CloudExporter for AI tracing
    default: { enabled: true }, 
  },
});
