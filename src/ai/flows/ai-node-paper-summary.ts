'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating a one-sentence summary
 * and a bulleted list of key findings for a given text content (node or paper).
 *
 * - aiNodePaperSummary - A function that handles the summarization process.
 * - AISummaryInput - The input type for the aiNodePaperSummary function.
 * - AISummaryOutput - The return type for the aiNodePaperSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISummaryInputSchema = z.object({
  content: z.string().describe('The text content of the node or paper to summarize.'),
});
export type AISummaryInput = z.infer<typeof AISummaryInputSchema>;

const AISummaryOutputSchema = z.object({
  oneSentenceSummary: z.string().describe('A concise one-sentence summary of the content.'),
  keyFindings: z.array(z.string()).describe('A bulleted list of key findings from the content.'),
});
export type AISummaryOutput = z.infer<typeof AISummaryOutputSchema>;

const summarizePrompt = ai.definePrompt({
  name: 'summarizeNodePaperPrompt',
  input: {schema: AISummaryInputSchema},
  output: {schema: AISummaryOutputSchema},
  prompt: `You are an expert summarizer for scientific and research content.
Your task is to provide a concise one-sentence summary and a bulleted list of key findings for the provided text content.

Content to summarize:
{{{content}}}`,
});

const aiNodePaperSummaryFlow = ai.defineFlow(
  {
    name: 'aiNodePaperSummaryFlow',
    inputSchema: AISummaryInputSchema,
    outputSchema: AISummaryOutputSchema,
  },
  async input => {
    const {output} = await summarizePrompt(input);
    return output!;
  }
);

export async function aiNodePaperSummary(input: AISummaryInput): Promise<AISummaryOutput> {
  return aiNodePaperSummaryFlow(input);
}
