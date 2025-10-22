import { MDocument } from "@mastra/rag";

const jsonContent = `
# User Guide
## Installation
To install the package:
\`\`\`bash
npm install @mastra/core
\`\`\`

## Basic Usage
Here's how to use the main features:

### Configuration
First, configure your settings...

### API Reference
Key functions and methods...
`;

const codeDoc = new MDocument({
  docs: [{ text: jsonContent }],
  type: "markdown",
});

const chunks = await codeDoc.chunk({
  strategy: "markdown",
  headers: [
    ["#", "Header 1"],
    ["##", "Header 2"],
    ["###", "Header 3"],
  ]
});


console.log("Character Chunks:", chunks);

console.log(
  "Chunk Text:",
  chunks.map((chunk:any) => chunk.text)
);