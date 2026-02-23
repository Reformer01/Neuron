'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing deep contextual understanding of codebase modules or files.
 * It allows developers to query specific modules or files and receive AI-generated summaries of their purpose, dependencies, and data flow.
 *
 * - aiCodeUnderstanding - A function that handles the AI code understanding process.
 * - AiCodeUnderstandingInput - The input type for the aiCodeUnderstanding function.
 * - AiCodeUnderstandingOutput - The return type for the aiCodeUnderstanding function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiCodeUnderstandingInputSchema = z.object({
  filePath: z.string().describe('The path of the code file or module being analyzed.'),
  codeContent: z.string().describe('The full content of the code file or module.'),
});
export type AiCodeUnderstandingInput = z.infer<typeof AiCodeUnderstandingInputSchema>;

const AiCodeUnderstandingOutputSchema = z.object({
  purpose: z.string().describe('A summary of the overall purpose of the code file or module.'),
  dependencies: z.array(z.string()).describe('A list of external modules, libraries, or internal components this code depends on.'),
  dataFlow: z.string().describe('A description of how data enters, is processed, and exits this code file or module.'),
});
export type AiCodeUnderstandingOutput = z.infer<typeof AiCodeUnderstandingOutputSchema>;

export async function aiCodeUnderstanding(input: AiCodeUnderstandingInput): Promise<AiCodeUnderstandingOutput> {
  return aiCodeUnderstandingFlow(input);
}

const aiCodeUnderstandingPrompt = ai.definePrompt({
  name: 'aiCodeUnderstandingPrompt',
  input: { schema: AiCodeUnderstandingInputSchema },
  output: { schema: AiCodeUnderstandingOutputSchema },
  prompt: `You are an expert software engineer and code analyst. Your task is to provide a deep contextual understanding of the provided code module or file.

Analyze the following code from the file located at '{{{filePath}}}' and provide a concise summary of its purpose, identify its key dependencies, and describe its data flow.

Code Content:
```
{{{codeContent}}}
```

Provide the output in a structured JSON format as described by the output schema.`,
});

const aiCodeUnderstandingFlow = ai.defineFlow(
  {
    name: 'aiCodeUnderstandingFlow',
    inputSchema: AiCodeUnderstandingInputSchema,
    outputSchema: AiCodeUnderstandingOutputSchema,
  },
  async (input) => {
    const { output } = await aiCodeUnderstandingPrompt(input);
    return output!;
  }
);
