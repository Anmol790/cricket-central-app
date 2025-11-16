// This component is no longer used and can be removed.
// It has been replaced by the more detailed FullScorecard.tsx component.
// Keeping it here for reference, but it's safe to delete.
'use client';
import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Match, Team } from '@/lib/types';
import Image from 'next/image';

type ScorecardProps = {
  match: Match;
  team1: Team;
  team2: Team;
};

export const Scorecard: FC<ScorecardProps> = ({ match, team1, team2 }) => {
  if (match.status === 'upcoming' || !match.score) {
    return (
      <Card className="text-center">
        <CardHeader>
          <CardTitle>Match Starts Soon</CardTitle>
          <CardDescription>Scores will appear here once the match begins.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-around items-center p-4">
            <div className="flex flex-col items-center gap-2">
              <Image src={team1.logoUrl} alt={team1.name} width={64} height={64} className="rounded-full border" />
              <span className="font-semibold">{team1.name}</span>
            </div>
            <span className="text-2xl font-light text-muted-foreground">vs</span>
            <div className="flex flex-col items-center gap-2">
              <Image src={team2.logoUrl} alt={team2.name} width={64} height={64} className="rounded-full border" />
              <span className="font-semibold">{team2.name}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Image src={team1.logoUrl} alt={team1.name} width={40} height={40} className="rounded-full border" />
              <span className="text-lg font-medium">{team1.name}</span>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{match.score.team1.runs}/{match.score.team1.wickets}</p>
              <p className="text-sm text-muted-foreground">({match.score.team1.overs} Overs)</p>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Image src={team2.logoUrl} alt={team2.name} width={40} height={40} className="rounded-full border" />
              <span className="text-lg font-medium">{team2.name}</span>
            </div>
            <div className="text-right">
            <p className="text-2xl font-bold">{match.score.team2.runs}/{match.score.team2.wickets}</p>
              <p className="text-sm text-muted-foreground">({match.score.team2.overs} Overs)</p>
            </div>
          </div>
        </div>
        {match.result && (
          <p className="text-center mt-4 pt-4 border-t font-semibold text-primary text-lg">
            {match.result}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
