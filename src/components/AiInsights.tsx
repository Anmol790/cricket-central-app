'use client';
import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2 } from 'lucide-react';
import type { Match } from '@/lib/types';
import { provideAiPoweredInsights } from '@/ai/flows/provide-ai-powered-insights';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

const HISTORICAL_DATA_EXAMPLE = "AI Avengers have won 3 of their last 5 matches batting first. Insight Strikers' lead bowler, 'Sparky' Socket, has a good record at this venue.";

export function AiInsights({ match }: { match: Match }) {
  const [isPending, startTransition] = useTransition();
  const [insights, setInsights] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const { toast } = useToast();

  const handleGenerateInsights = () => {
    if (!match.score) {
      toast({
        title: 'Cannot Generate Insights',
        description: 'Live match data is not available yet.',
        variant: 'destructive'
      });
      return;
    }

    startTransition(async () => {
      setInsights(null);
      const matchDataString = `Current Score: Team 1 (${match.score?.team1.runs}/${match.score?.team1.wickets} in ${match.score?.team1.overs} overs), Team 2 (${match.score?.team2.runs}/${match.score?.team2.wickets} in ${match.score?.team2.overs} overs).`;

      const result = await provideAiPoweredInsights({
        matchData: matchDataString,
        historicalStatistics: HISTORICAL_DATA_EXAMPLE,
        userQuery: query,
      });
      
      if (result.insights) {
        setInsights(result.insights);
      } else {
        toast({
          title: 'Error Generating Insights',
          description: 'Could not generate AI insights for this match.',
          variant: 'destructive'
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Insights</CardTitle>
        <CardDescription>
          Ask a question or get general analysis on the state of the match.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Optional: Ask a specific question, e.g., 'What is a good score on this pitch?'"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex justify-end">
          <Button onClick={handleGenerateInsights} disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Get Insights
          </Button>
        </div>
        {isPending && (
            <div className="p-4 rounded-md border border-dashed text-center flex items-center justify-center min-h-[100px]">
                <p className="text-muted-foreground">The AI is analyzing the match...</p>
            </div>
        )}
        {insights && (
          <div className="p-4 bg-muted/50 rounded-md border">
            <h4 className="font-semibold mb-2">Analysis:</h4>
            <p className="whitespace-pre-wrap">{insights}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
