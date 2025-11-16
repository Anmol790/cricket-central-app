
'use client';
import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Match, Team, Innings } from '@/lib/types';
import Image from 'next/image';

type FullScorecardProps = {
  match: Match;
  team1: Team;
  team2: Team;
};

const InningsCard: FC<{ innings: Innings; team: Team; isLive: boolean }> = ({ innings, team, isLive }) => {
  if (!innings) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src={team.logoUrl} alt={team.name} width={32} height={32} className="rounded-full border" />
            <span>{team.name} Innings</span>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{innings.totalRuns}/{innings.totalWickets}</p>
            <p className="text-sm text-muted-foreground">({innings.overs} Overs)</p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold mb-2">Batting</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Batsman</TableHead>
                  <TableHead>Dismissal</TableHead>
                  <TableHead className="text-right">R</TableHead>
                  <TableHead className="text-right">B</TableHead>
                  <TableHead className="text-right">4s</TableHead>
                  <TableHead className="text-right">6s</TableHead>
                  <TableHead className="text-right">SR</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {innings.batting.map(batsman => (
                  <TableRow key={batsman.playerId}>
                    <TableCell className="font-medium">{batsman.name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{batsman.dismissal}</TableCell>
                    <TableCell className="text-right font-bold">{batsman.runs}</TableCell>
                    <TableCell className="text-right">{batsman.balls}</TableCell>
                    <TableCell className="text-right">{batsman.fours}</TableCell>
                    <TableCell className="text-right">{batsman.sixes}</TableCell>
                    <TableCell className="text-right">{(batsman.runs / batsman.balls * 100).toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
             <div className="text-sm text-muted-foreground mt-2 px-4">
                Extras: {innings.extras.total} (w {innings.extras.wides}, nb {innings.extras.noBalls})
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Bowling</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Bowler</TableHead>
                  <TableHead className="text-right">O</TableHead>
                  <TableHead className="text-right">M</TableHead>
                  <TableHead className="text-right">R</TableHead>
                  <TableHead className="text-right">W</TableHead>
                  <TableHead className="text-right">Econ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {innings.bowling.map(bowler => (
                  <TableRow key={bowler.playerId}>
                    <TableCell className="font-medium">{bowler.name}</TableCell>
                    <TableCell className="text-right">{bowler.overs}</TableCell>
                    <TableCell className="text-right">{bowler.maidens}</TableCell>
                    <TableCell className="text-right">{bowler.runs}</TableCell>
                    <TableCell className="text-right font-bold">{bowler.wickets}</TableCell>
                    <TableCell className="text-right">{(bowler.runs / bowler.overs).toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


export const FullScorecard: FC<FullScorecardProps> = ({ match, team1, team2 }) => {
  if (match.status === 'upcoming') {
    return (
      <Card className="text-center">
        <CardHeader>
          <CardTitle>Match Starts Soon</CardTitle>
          <CardDescription>The scorecard will appear here once the match begins.</CardDescription>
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

  const defaultTab = match.innings2 ? `innings-2` : 'innings-1';

  return (
    <>
      {match.result && (
         <p className="text-center mb-4 font-semibold text-primary text-lg">
            {match.result}
          </p>
      )}
      <Tabs defaultValue={defaultTab}>
        <TabsList className="grid w-full grid-cols-2">
            {match.innings1 && <TabsTrigger value="innings-1">{team1.name}'s Innings</TabsTrigger>}
            {match.innings2 && <TabsTrigger value="innings-2">{team2.name}'s Innings</TabsTrigger>}
        </TabsList>
        {match.innings1 && (
            <TabsContent value="innings-1" className="mt-4">
                <InningsCard innings={match.innings1} team={team1} isLive={match.status === 'live'} />
            </TabsContent>
        )}
         {match.innings2 && (
            <TabsContent value="innings-2" className="mt-4">
                 <InningsCard innings={match.innings2} team={team2} isLive={match.status === 'live'} />
            </TabsContent>
        )}
      </Tabs>
    </>
  );
};
