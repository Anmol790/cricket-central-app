
'use client';
import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Match, Team, Innings, BatsmanScore, BowlerScore } from '@/lib/types';
import Image from 'next/image';
import { Separator } from './ui/separator';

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
                    <TableCell className="text-right">{(batsman.balls > 0 ? (batsman.runs / batsman.balls * 100) : 0).toFixed(2)}</TableCell>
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
                    <TableCell className="text-right">{(bowler.overs > 0 ? (bowler.runs / bowler.overs) : 0).toFixed(2)}</TableCell>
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


const OnPitchDisplay: FC<{ onPitch: { batsmen: [BatsmanScore, BatsmanScore], bowler: BowlerScore } }> = ({ onPitch }) => {
  const [batsman1, batsman2] = onPitch.batsmen;
  const { bowler } = onPitch;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>On The Pitch</CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
            <h3 className="font-semibold text-muted-foreground">Current Batsmen</h3>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="font-bold text-lg">{batsman1.name}</p>
                    <p className="text-lg">{batsman1.runs} <span className="text-sm text-muted-foreground">({batsman1.balls})</span></p>
                </div>
                 <div>
                    <p className="font-bold text-lg">{batsman2.name}</p>
                    <p className="text-lg">{batsman2.runs} <span className="text-sm text-muted-foreground">({batsman2.balls})</span></p>
                </div>
            </div>
        </div>
        <div className="space-y-2">
            <h3 className="font-semibold text-muted-foreground">Current Bowler</h3>
            <p className="font-bold text-lg">{bowler.name}</p>
            <p>{bowler.wickets}/{bowler.runs} <span className="text-sm text-muted-foreground">({bowler.overs})</span></p>
        </div>
      </CardContent>
    </Card>
  )

}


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

  return (
    <div className="space-y-6">
      {match.result && (
         <p className="text-center mb-4 font-semibold text-primary text-lg">
            {match.result}
          </p>
      )}

      {match.status === 'live' && match.onPitch && (
          <OnPitchDisplay onPitch={match.onPitch} />
      )}
      
      {match.innings1 && <InningsCard innings={match.innings1} team={team1} isLive={match.status === 'live'} />}
      
      {match.innings2 && <InningsCard innings={match.innings2} team={team2} isLive={match.status === 'live'} />}
    </div>
  );
};
