'use client';
import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import type { Match, Team } from '@/lib/types';
import { generateMatchSummary } from '@/ai/flows/generate-match-summary';
import { useToast } from '@/hooks/use-toast';

export function MatchSummary({ match, team1, team2 }: { match: Match; team1: Team; team2: Team }) {
  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerateSummary = () => {
    if (!match.score || !match.highlights) {
      toast({
        title: 'Cannot Generate Summary',
        description: 'Match data is incomplete.',
        variant: 'destructive'
      });
      return;
    }

    startTransition(async () => {
      const result = await generateMatchSummary({
        team1: team1.name,
        team2: team2.name,
        score1: match.score!.team1.runs,
        score2: match.score!.team2.runs,
        highlights: match.highlights!,
      });
      
      if (result.summary) {
        setSummary(result.summary);
      } else {
        toast({
          title: 'Error Generating Summary',
          description: 'Could not generate an AI summary for this match.',
          variant: 'destructive'
        });
      }
    });
  };

  if (match.status !== 'completed') {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Match In Progress</CardTitle>
          <CardDescription>
            A summary will be available once the match is completed.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Match Summary</CardTitle>
        <CardDescription>
          {summary ? 'AI-generated summary of the match.' : 'Key highlights from the match. You can also generate an AI summary.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-md border min-h-[100px]">
            {summary ? (
              <p className="whitespace-pre-wrap">{summary}</p>
            ) : (
              <p className="text-muted-foreground">{match.highlights || 'No highlights available.'}</p>
            )}
          </div>

          <div className="flex justify-end">
            <Button onClick={handleGenerateSummary} disabled={isPending}>
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {summary ? 'Regenerate Summary' : 'Generate AI Summary'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
