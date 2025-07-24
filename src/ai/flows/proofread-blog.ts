'use server';

/**
 * @fileOverview An AI-powered proofreading tool for blog posts.
 *
 * - proofreadBlog - A function that handles the proofreading process.
 * - ProofreadBlogInput - The input type for the proofreadBlog function.
 * - ProofreadBlogOutput - The return type for the proofreadBlog function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProofreadBlogInputSchema = z.object({
  text: z.string().describe('The blog post text to proofread.'),
});
export type ProofreadBlogInput = z.infer<typeof ProofreadBlogInputSchema>;

const ProofreadBlogOutputSchema = z.object({
  correctedText: z.string().describe('The proofread and corrected blog post text.'),
  suggestions: z.array(z.string()).describe('A list of suggestions for improving the blog post.'),
});
export type ProofreadBlogOutput = z.infer<typeof ProofreadBlogOutputSchema>;

export async function proofreadBlog(input: ProofreadBlogInput): Promise<ProofreadBlogOutput> {
  return proofreadBlogFlow(input);
}

const prompt = ai.definePrompt({
  name: 'proofreadBlogPrompt',
  input: {schema: ProofreadBlogInputSchema},
  output: {schema: ProofreadBlogOutputSchema},
  prompt: `You are an AI proofreading tool designed to improve the quality and readability of blog posts.

You will receive a blog post and should:
1. Correct any grammatical errors, spelling mistakes, and punctuation issues.
2. Suggest improvements to sentence structure and word choice for clarity and flow.
3. Provide a list of specific suggestions for further improvement.

Blog Post:
{{{text}}}

Corrected Blog Post:
`, // No Handlebars for correctedText since the LLM generates it directly
});

const proofreadBlogFlow = ai.defineFlow(
  {
    name: 'proofreadBlogFlow',
    inputSchema: ProofreadBlogInputSchema,
    outputSchema: ProofreadBlogOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
