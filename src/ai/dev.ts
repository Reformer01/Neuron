import { config } from 'dotenv';
config();

import '@/ai/flows/ai-code-understanding-flow.ts';
import '@/ai/flows/ai-vulnerability-detection-flow.ts';
import '@/ai/flows/ai-automated-refactoring-flow.ts';
import '@/ai/flows/ai-pull-request-review-flow.ts';