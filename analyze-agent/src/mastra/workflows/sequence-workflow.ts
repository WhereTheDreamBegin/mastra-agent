import { createStep, createWorkflow } from "@mastra/core";
import z from "zod";
import { overviewAgent, mermaidAgent, summaryAgent, uiAgent } from "../agents/ecomerce-agent";
import { text } from "stream/consumers";


const generateMarkdownStep = createStep({
  id: "generate-markdown",
  description: "Phân tích tổng quan chức năng e-commerce và trả về file markdown",
  retries: 3,
  inputSchema: z.object({
    input: z.string()
  }),
  outputSchema: z.object({
    input: z.string(),
    overview: z.string()
  }),
 
  execute: async ({ inputData }) => {

    //Map input field of inputData into input variable
    const { input } = inputData;

    const prompt = `Phân tích tổng quan chức năng: ${input} trong website e-commerce`;

    //Lấy thuộc tính text từ kết quả trả về của overviewAgent
    const {text} = await overviewAgent.generate([
      { role: "user", content: prompt }
    ]);
    const overview = text;

    return { input, overview };
  }
});

const generateMermaidStep = createStep({
  id: "generate-mermaid",
  description: "Generate a mermaid diagram and return it as output",
  retries: 3,
  inputSchema: z.object({
    input: z.string(),
    overview: z.string()
  }),
  outputSchema: z.object({
    input: z.string(),
    overview: z.string(),
    mermaid: z.string()
  }),
 
  execute: async ({ inputData }) => {

    //Map input field of inputData into input variable
    const { input, overview } = inputData;

    const prompt = `Phân tích và vẽ diagram cho luồng nghiệp vụ của chức năng ${input} dưới dạng mermaid`;

    const { text } = await mermaidAgent.generate([
      { role: "user", content: prompt }
    ]);
    const mermaid = text;

    return { input, overview, mermaid};
  }
});


const uiStep = createStep({
  id: "ui-results",
  description: "Phân tích UI/UX và trả về file markdown",
  retries: 3,
  inputSchema: z.object({
    input: z.string(),
    overview: z.string(),
    mermaid: z.string()
  }),
  outputSchema: z.object({
    input: z.string(),
    overview: z.string(),
    mermaid: z.string(),
    ui: z.string()
  }),
  execute: async ({ inputData }) => {
    const { input, overview, mermaid } = inputData;

    const prompt = `
        Phân tích UI/UX của chức năng e-commerce: ${input} trong website e-commerce. Kết quả trả về dưới dạng file markdown.
    `;

    const { text } = await uiAgent.generate([
      { role: "user", content: prompt }
    ]);
    const ui = text;

    return {input, overview, mermaid, ui};
  }
});




const summarizeStep = createStep({
  id: "summarize-results",
  description: "Summarize markdown and mermaid output",
  retries: 3,
  inputSchema: z.object({
    input: z.string(),
    overview: z.string(),
    mermaid: z.string(),
    ui: z.string()
  }),
  outputSchema: z.object({
    text: z.string()
  }),
  execute: async ({ inputData }) => {
    const { input, overview, mermaid, ui } = inputData;

    const prompt = `
      Kết hợp các phần sau thành một báo cáo markdown thống nhất cho chức năng e-commerce: ${input}:
      ---
      Overview content:
      ${overview}

      Mermaid diagrams:
      ${mermaid}

      UI/UX Analysis:
      ${ui}
      ---
      Yêu cầu khi phản hồi: (Tuân thủ 100%)
      Viết 1 báo cáo rõ rang, dễ đọc, có tiêu đề rõ ràng cho từng phần.
      LUÔN LUÔN trả về file markdown hoàn chỉnh.
    `;

    const { text } = await summaryAgent.generate([
      { role: "user", content: prompt }
    ]);

    return { text };
  }
});



const sequenceWorkflow = createWorkflow({
  id: 'ecommerce-workflow',
  inputSchema: z.object({
    input: z.string().describe('The topic need to analyze for e-commerce website'),
  }),
  outputSchema: z.object({
    text: z.string()
  }),
})
  .then(generateMarkdownStep)
  .then(generateMermaidStep)
  .then(uiStep)
  .then(summarizeStep);

sequenceWorkflow.commit();

export { sequenceWorkflow };