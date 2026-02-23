'use server';
/**
 * @fileOverview A Genkit flow for AI-powered automated code refactoring.
 *
 * - aiAutomatedRefactoring - A function that analyzes code for optimization opportunities and proposes/applies refactoring suggestions.
 * - AiAutomatedRefactoringInput - The input type for the aiAutomatedRefactoring function.
 * - AiAutomatedRefactoringOutput - The return type for the aiAutomatedRefactoring function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AiAutomatedRefactoringInputSchema = z.object({
  code: z.string().describe('The source code string to be analyzed and refactored.'),
  refactoringGoal: z.string().optional().describe('An optional specific goal for refactoring, e.g., "improve type safety", "cleanup unused code".'),
});
export type AiAutomatedRefactoringInput = z.infer<typeof AiAutomatedRefactoringInputSchema>;

// Output Schema
const AiAutomatedRefactoringOutputSchema = z.object({
  refactoredCode: z.string().describe('The full refactored code string.'),
  summary: z.string().describe('A summary explaining the changes made and why.'),
  refactoringApplied: z.boolean().describe('A boolean indicating if any refactoring was actually applied.'),
  potentialIssues: z.array(z.string()).optional().describe('An array of strings detailing any potential issues or warnings with the refactoring.'),
});
export type AiAutomatedRefactoringOutput = z.infer<typeof AiAutomatedRefactoringOutputSchema>;

export async function aiAutomatedRefactoring(input: AiAutomatedRefactoringInput): Promise<AiAutomatedRefactoringOutput> {
  return aiAutomatedRefactoringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAutomatedRefactoringPrompt',
  input: {schema: AiAutomatedRefactoringInputSchema},
  output: {schema: AiAutomatedRefactoringOutputSchema},
  prompt: `You are an expert code refactoring assistant. Your task is to analyze the provided code, identify opportunities for improvement (such as strictly typed interfaces, code cleanup, performance optimizations, or architectural improvements), and then refactor the code according to best practices.

Prioritize refactoring for improved type safety and overall code clarity. If a specific refactoring goal is provided, focus on that.

You MUST provide the full refactored code, a concise summary of the changes made, indicate whether any refactoring was applied, and list any potential issues or warnings. If no refactoring is applied, return the original code in 'refactoredCode'.

Original Code:
\
```
{{{code}}}
\
```

{{#if refactoringGoal}}
Specific Refactoring Goal: {{{refactoringGoal}}}
{{/if}}

Please provide your response in JSON format according to the output schema.
`,
});

const aiAutomatedRefactoringFlow = ai.defineFlow(
  {
    name: 'aiAutomatedRefactoringFlow',
    inputSchema: AiAutomatedRefactoringInputSchema,
    outputSchema: AiAutomatedRefactoringOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
