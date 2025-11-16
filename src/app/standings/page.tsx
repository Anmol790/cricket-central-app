import { PageHeader } from '@/components/PageHeader';
import { getStandings, getTeams, getPlayers } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Image from 'next/image';
import type { Team } from '@/lib/types';
import { Crown, Star, ShieldCheck } from 'lucide-react';

export default function StandingsPage() {
  const standings = getStandings();
  const teams = getTeams();
  const players = getPlayers();

  const topRunScorers = [...players].sort((a, b) => b.stats.runs - a.stats.runs).slice(0, 10);
  const topWicketTakers = [...players].sort((a, b) => b.stats.wickets - a.stats.wickets).slice(0, 10);
  const bestFielders = [...players].sort((a, b) => b.stats.catches - a.stats.catches).slice(0, 10);

  const getTeam = (teamId: string): Team | undefined => teams.find(t => t.id === teamId);
  
  const poolAStandings = standings.filter(s => getTeam(s.teamId)?.pool === 'A');
  const poolBStandings = standings.filter(s => getTeam(s.teamId)?.pool === 'B');

  const renderStandingsTable = (standingsData: typeof standings) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[50px]">Pos</TableHead>
          <TableHead>Team</TableHead>
          <TableHead className="text-center">Played</TableHead>
          <TableHead className="text-center">Won</TableHead>
          <TableHead className="text-center">Lost</TableHead>
          <TableHead className="text-center">Points</TableHead>
          <TableHead className="text-right">NRR</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {standingsData.map((standing, index) => {
          const team = getTeam(standing.teamId);
          if (!team) return null;
          return (
            <TableRow key={standing.teamId}>
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image src={team.logoUrl} alt={team.name} width={24} height={24} className="rounded-full" data-ai-hint="team logo" />
                  <span className="font-medium">{team.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-center">{standing.matchesPlayed}</TableCell>
              <TableCell className="text-center">{standing.wins}</TableCell>
              <TableCell className="text-center">{standing.losses}</TableCell>
              <TableCell className="font-bold text-center">{standing.points}</TableCell>
              <TableCell className="text-right">{standing.netRunRate.toFixed(3)}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  );

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Standings & Leaderboards"
        description="Track team and player performance across the league."
      />
      <Tabs defaultValue="teams">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="teams">Team Standings</TabsTrigger>
          <TabsTrigger value="players">Player Leaderboards</TabsTrigger>
        </TabsList>
        <TabsContent value="teams" className="mt-4 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pool A</CardTitle>
              </CardHeader>
              <CardContent>
                {renderStandingsTable(poolAStandings)}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Pool B</CardTitle>
              </CardHeader>
              <CardContent>
                {renderStandingsTable(poolBStandings)}
              </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="players" className="mt-4">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Crown className="text-amber-500" /> Top Run Scorers</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Player</TableHead>
                      <TableHead className="text-right">Runs</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topRunScorers.map((player) => (
                      <TableRow key={player.id}>
                        <TableCell>
                          <div className="font-medium">{player.name}</div>
                          <div className="text-sm text-muted-foreground">{getTeam(player.teamId)?.name}</div>
                        </TableCell>
                        <TableCell className="font-bold text-right">{player.stats.runs}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Star className="text-blue-500" /> Top Wicket Takers</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Player</TableHead>
                      <TableHead className="text-right">Wickets</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topWicketTakers.map((player) => (
                      <TableRow key={player.id}>
                        <TableCell>
                           <div className="font-medium">{player.name}</div>
                           <div className="text-sm text-muted-foreground">{getTeam(player.teamId)?.name}</div>
                        </TableCell>
                        <TableCell className="font-bold text-right">{player.stats.wickets}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShieldCheck className="text-green-500" /> Best Fielders</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Player</TableHead>
                      <TableHead className="text-right">Catches</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bestFielders.map((player) => (
                      <TableRow key={player.id}>
                        <TableCell>
                           <div className="font-medium">{player.name}</div>
                           <div className="text-sm text-muted-foreground">{getTeam(player.teamId)?.name}</div>
                        </TableCell>
                        <TableCell className="font-bold text-right">{player.stats.catches}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
