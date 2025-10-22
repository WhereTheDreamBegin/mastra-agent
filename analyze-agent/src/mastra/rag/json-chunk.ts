import { MDocument } from "@mastra/rag";

const jsonContent = `
{
  "config": {
    "api": {
      "endpoint": "https://api.example.com",
      "version": "v1",
      "timeout": 5000
    },
    "features": [
      "authentication",
      "logging",
      "caching"
    ]
  }
}
`;

const codeDoc = new MDocument({
  docs: [{ text: jsonContent }],
  type: "json",
});

const chunks = await codeDoc.chunk({
  strategy: "json",
  maxSize: 100,
  overlap: 0,
});


console.log("Character Chunks:", chunks);

console.log(
  "Chunk Text:",
  chunks.map((chunk:any) => chunk.text)
);