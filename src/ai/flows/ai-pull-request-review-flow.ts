'use server';
/**
 * @fileOverview An AI agent for automated pull request reviews.
 *
 * - aiPullRequestReview - A function that handles the AI-powered pull request review process.
 * - AiPullRequestReviewInput - The input type for the aiPullRequestReview function.
 * - AiPullRequestReviewOutput - The return type for the aiPullRequestReview function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiPullRequestReviewInputSchema = z.object({
  pullRequestCodeDiff: z.string().describe('The code diff of the pull request to be reviewed.'),
  description: z.string().optional().describe('Optional context or specific area to focus the review on.'),
});
export type AiPullRequestReviewInput = z.infer<typeof AiPullRequestReviewInputSchema>;

const AiPullRequestReviewOutputSchema = z.object({
  hasIssue: z.boolean().describe('Whether a significant issue was found in the pull request.'),
  issueType: z.string().optional().describe('The type of issue found, e.g., "Race Condition", "Security Vulnerability", "Performance", "Logic Error", "Code Style".'),
  reviewComment: z.string().describe('A detailed review comment from the AI, explaining the issue and the proposed fix, or a general positive comment if no issues are found.'),
  suggestedFix: z.string().optional().describe('A code snippet representing the AI-generated proposed fix.'),
  fileName: z.string().optional().describe('The name of the file where the suggested fix should be applied.'),
  lineNumber: z.number().optional().describe('The approximate line number in the original file where the suggested fix should start.'),
});
export type AiPullRequestReviewOutput = z.infer<typeof AiPullRequestReviewOutputSchema>;

export async function aiPullRequestReview(input: AiPullRequestReviewInput): Promise<AiPullRequestReviewOutput> {
  return aiPullRequestReviewFlow(input);
}

const aiPullRequestReviewPrompt = ai.definePrompt({
  name: 'aiPullRequestReviewPrompt',
  input: { schema: AiPullRequestReviewInputSchema },
  output: { schema: AiPullRequestReviewOutputSchema },
  prompt: `You are an expert software engineer and code reviewer. Your task is to review the provided pull request code changes to identify any potential issues, such as race conditions, security vulnerabilities, performance bottlenecks, logical errors, or bad coding practices.

Analyze the following code diff:

Pull Request Code Diff:
\`\`\`diff
{{{pullRequestCodeDiff}}}
\`\`\`

{{#if description}}
Pay special attention to the following additional context or area:
Context: {{{description}}}
{{/if}}

If you find a significant issue that needs a fix, provide:
1.  \`hasIssue\`: Set to \`true\`.
2.  \`issueType\`: A brief classification (e.g., "Race Condition", "Security Vulnerability", "Performance", "Logic Error", "Code Style").
3.  \`reviewComment\`: A detailed explanation of the issue, its impact, and why the suggested fix is necessary.
4.  \`suggestedFix\`: A code snippet representing the proposed fix. This should be minimal and directly applicable.
5.  \`fileName\`: The name of the file where the \`suggestedFix\` should be applied.
6.  \`lineNumber\`: The approximate line number in the original file where the \`suggestedFix\` starts (or the closest relevant line).

If no significant issues are found, set \`hasIssue\` to \`false\`, and provide a positive \`reviewComment\` (e.g., "No critical issues found. Good job!"). In this case, \`issueType\`, \`suggestedFix\`, \`fileName\`, and \`lineNumber\` can be omitted or left empty.

Ensure your output is a valid JSON object matching the schema.`,
});

const aiPullRequestReviewFlow = ai.defineFlow(
  {
    name: 'aiPullRequestReviewFlow',
    inputSchema: AiPullRequestReviewInputSchema,
    outputSchema: AiPullRequestReviewOutputSchema,
  },
  async (input) => {
    const { output } = await aiPullRequestReviewPrompt(input);
    return output!;
  }
);
