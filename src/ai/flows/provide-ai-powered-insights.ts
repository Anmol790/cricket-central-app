'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered insights based on live match data and historical statistics.
 *
 * - provideAiPoweredInsights - A function that generates AI-powered insights for cricket matches.
 * - AiPoweredInsightsInput - The input type for the provideAiPoweredInsights function.
 * - AiPoweredInsightsOutput - The return type for the provideAiPoweredInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredInsightsInputSchema = z.object({
  matchData: z.string().describe('Live match data, including scores, wickets, and current game state.'),
  historicalStatistics: z.string().describe('Historical statistics for the teams and players involved.'),
  userQuery: z.string().describe('Optional user query for specific insights.'),
});
export type AiPoweredInsightsInput = z.infer<typeof AiPoweredInsightsInputSchema>;

const AiPoweredInsightsOutputSchema = z.object({
  insights: z.string().describe('AI-powered insights based on the match data and historical statistics.'),
});
export type AiPoweredInsightsOutput = z.infer<typeof AiPoweredInsightsOutputSchema>;

export async function provideAiPoweredInsights(input: AiPoweredInsightsInput): Promise<AiPoweredInsightsOutput> {
  return provideAiPoweredInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredInsightsPrompt',
  input: {schema: AiPoweredInsightsInputSchema},
  output: {schema: AiPoweredInsightsOutputSchema},
  prompt: `You are an expert cricket analyst providing insights based on live match data and historical statistics.

  Analyze the provided match data and historical statistics to generate insightful commentary and predictions.
  Consider the current game state, player performances, and any relevant historical trends.
  If a user query is provided, focus your analysis on answering that specific question.

  Match Data: {{{matchData}}}
  Historical Statistics: {{{historicalStatistics}}}
  User Query: {{{userQuery}}}

  Insights:`,
});

const provideAiPoweredInsightsFlow = ai.defineFlow(
  {
    name: 'provideAiPoweredInsightsFlow',
    inputSchema: AiPoweredInsightsInputSchema,
    outputSchema: AiPoweredInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
