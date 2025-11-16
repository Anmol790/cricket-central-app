'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating match summaries.
 *
 * - generateMatchSummary - A function to generate a match summary.
 * - GenerateMatchSummaryInput - The input type for the generateMatchSummary function.
 * - GenerateMatchSummaryOutput - The output type for the generateMatchSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMatchSummaryInputSchema = z.object({
  team1: z.string().describe('The name of the first team.'),
  team2: z.string().describe('The name of the second team.'),
  score1: z.number().describe('The score of the first team.'),
  score2: z.number().describe('The score of the second team.'),
  highlights: z.string().describe('Key highlights from the match.'),
});
export type GenerateMatchSummaryInput = z.infer<typeof GenerateMatchSummaryInputSchema>;

const GenerateMatchSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the match.'),
});
export type GenerateMatchSummaryOutput = z.infer<typeof GenerateMatchSummaryOutputSchema>;

export async function generateMatchSummary(input: GenerateMatchSummaryInput): Promise<GenerateMatchSummaryOutput> {
  return generateMatchSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMatchSummaryPrompt',
  input: {schema: GenerateMatchSummaryInputSchema},
  output: {schema: GenerateMatchSummaryOutputSchema},
  prompt: `You are an expert cricket analyst. Generate a concise and informative match summary based on the following information:\n\nTeam 1: {{{team1}}}\nTeam 2: {{{team2}}}\nScore: {{{team1}}} - {{{score1}}}, {{{team2}}} - {{{score2}}}\nHighlights: {{{highlights}}}\n\nWrite a summary highlighting key moments and important stats.`,
});

const generateMatchSummaryFlow = ai.defineFlow(
  {
    name: 'generateMatchSummaryFlow',
    inputSchema: GenerateMatchSummaryInputSchema,
    outputSchema: GenerateMatchSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
